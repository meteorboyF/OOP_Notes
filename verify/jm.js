// Java Mastery and CT/final notes: compiles and runs every snippet registered through OOP.JM (run / predict / prob)
// with real Java (--release 21) and checks the site shows exactly what Java printed.
//   node verify/jm.js            check js/data/jm-outputs.js matches real Java (CI)
//   node verify/jm.js --update   rewrite js/data/jm-outputs.js from real Java
//   node verify/jm.js --only id1,id2   limit to some snippets (with or without --update)
// Snippets marked ce must FAIL to compile; their javac error lines are what the page shows.
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { spawn, spawnSync, execSync } = require('child_process');

const root = path.join(__dirname, '..');
const ctx = { console, CSS: { escape: s => s }, requestAnimationFrame() {} };
ctx.window = ctx;
vm.createContext(ctx);
const scripts = Array.from(fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="(js\/[^"]+)"/g), m => m[1])
  .filter(f => /^js\/(core|tracer|widgets|jm)\.js$/.test(f) || /^js\/data\/(jm-|fin-abstract\.js)/.test(f));
for (const f of scripts) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const OOP = ctx.OOP;
const update = process.argv.includes('--update');
const onlyArg = process.argv.indexOf('--only');
const only = onlyArg > 0 ? new Set(process.argv[onlyArg + 1].split(',')) : null;
const outFile = path.join(root, 'js/data/jm-outputs.js');
const old = Object.assign({}, OOP.JM_OUT || {});
const norm = s => (s || '').replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/^\n+/, '').replace(/\s+$/, '');

// javac wording, and even the number of follow-on errors, differs between JDK builds, so
// compile-error snippets are compared by the line of the FIRST error only.
const ceLines = s => ((s || '').match(/^Line (\d+):/m) || [])[1] || '';
function mainClass(src) {
  const m = src.indexOf('static void main');
  if (m < 0) return null;
  const pub = src.match(/^public\s+(?:final\s+)?(?:class|record|enum|interface)\s+(\w+)/m);
  if (pub) return pub[1];
  let cls = null, r;
  const re = /\b(?:class|interface|record|enum)\s+(\w+)/g;
  while ((r = re.exec(src)) && r.index < m) cls = r[1];
  return cls;
}
// The pages say "real Java 21", so use the JDK 21 for everything: CI's JAVA_HOME_21_X64, or the JDK javac belongs to.
const jdk = process.env.JAVA_HOME_21_X64 ||
  path.dirname(path.dirname(fs.realpathSync(execSync('command -v javac', { encoding: 'utf8' }).trim())));
const JAVA = path.join(jdk, 'bin', 'java');
if (!/version "21\./.test(spawnSync(JAVA, ['-version'], { encoding: 'utf8' }).stderr)) {
  console.error('verify/jm.js needs a JDK 21 (found ' + jdk + '); set JAVA_HOME_21_X64 to one.');
  process.exit(1);
}
function sh(cmd, args, opts) {
  return new Promise(res => {
    const p = spawn(cmd, args, opts);
    let out = '';
    p.stdout.on('data', d => { out += d; });
    p.stderr.on('data', d => { out += d; });
    if (opts && opts.input != null) p.stdin.end(opts.input); else p.stdin.end();
    const t = setTimeout(() => p.kill('SIGKILL'), (opts && opts.timeoutMs) || 15000);
    p.on('close', code => { clearTimeout(t); res({ code, out }); });
  });
}

// Writes every snippet to <work>/<id>/ and compiles them all in one JVM.
async function compileAll(list, work) {
  for (const s of list) {
    s.cls = mainClass(s.code);
    if (!s.cls) continue;
    fs.mkdirSync(path.join(work, s.id));
    fs.writeFileSync(path.join(work, s.id, s.cls + '.java'), s.code.replace(/^\n/, ''));
  }
  const r = await sh(JAVA, ['--add-modules', 'jdk.zipfs', path.join(__dirname, 'CompileSnippets.java'), work], { timeoutMs: 180000 });
  if (r.code !== 0) throw new Error('CompileSnippets failed:\n' + r.out);
}

async function runOne(s, work) {
  if (!s.cls) return { err: 'no main method found' };
  const dir = path.join(work, s.id);
  const code = fs.readFileSync(path.join(dir, 'javac.code'), 'utf8');
  const log = fs.readFileSync(path.join(dir, 'javac.txt'), 'utf8');
  if (s.ce) {
    if (code === '0') return { err: 'expected a compile error, but it compiled' };
    const errs = log.split('\n').filter(l => /: error: /.test(l)).map(l => l.replace(/^.*?(\w+\.java):(\d+): error: /, 'Line $2: error: '));
    return { out: errs.join('\n') };
  }
  if (code !== '0') return { err: 'compile error:\n' + log };
  const r = await sh(JAVA, ['-cp', dir, s.cls], { cwd: dir, input: s.stdin ? s.stdin.replace(/^\n/, '') + '\n' : '' });
  // Stack traces: keep "at Main.method(Main.java:N)" lines, drop JDK-internal frames.
  const out = r.out.split('\n').filter(l => !/^\s+at (java|jdk|sun)\./.test(l) && !/^\s+\.\.\. \d+ more/.test(l)).join('\n');
  return { out };
}

(async () => {
  const list = Object.values(OOP.JM.snippets).filter(s => !only || only.has(s.id));
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'jm-'));   // a fresh folder of our own
  process.on('exit', () => fs.rmSync(work, { recursive: true, force: true }));
  await compileAll(list, work);
  const res = {};
  let i = 0, fails = 0;
  async function worker() {
    while (i < list.length) {
      const s = list[i++];
      const r = await runOne(s, work);
      if (r.err) { fails++; console.log('✗ ' + s.id + ': ' + r.err); continue; }
      res[s.id] = norm(r.out);
    }
  }
  await Promise.all(Array.from({ length: Math.max(2, Math.min(8, os.cpus().length)) }, worker));
  if (update) {
    const merged = only ? Object.assign(old, res) : res;
    const keys = Object.keys(merged).filter(k => OOP.JM.snippets[k]).sort();
    const obj = {};
    keys.forEach(k => { obj[k] = merged[k]; });
    fs.writeFileSync(outFile, '// GENERATED by verify/jm.js from real Java 21 runs. Do not edit by hand.\nOOP.JM_OUT = ' + JSON.stringify(obj, null, 1) + ';\n');
    console.log('jm outputs written:', keys.length);
  } else {
    for (const s of list) {
      if (!(s.id in res)) continue;
      if (!(s.id in old)) { fails++; console.log('✗ ' + s.id + ': not in jm-outputs.js (run with --update)'); }
      else if (s.ce ? ceLines(old[s.id]) !== ceLines(res[s.id]) : norm(old[s.id]) !== res[s.id]) { fails++; console.log('✗ ' + s.id + ': differs from real Java\n--- java ---\n' + res[s.id] + '\n--- site ---\n' + old[s.id]); }
    }
  }
  console.log('java mastery snippets: ' + list.length + (fails ? ', ' + fails + ' problem(s)' : ', all good ✓'));
  process.exit(fails ? 1 : 0);
})();

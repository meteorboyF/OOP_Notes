// Replays every trace headlessly and checks:
//  1. every step's line reference resolves to a line in the code,
//  2. the trace's final console output equals the answer's output,
//  3. the answer's output equals what real Java printed (verify/<dir>/expected.txt), when such a dir exists.
// Usage: node verify/check-traces.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const ctx = { window: {}, console, CSS: { escape: s => s }, requestAnimationFrame: () => {} };
ctx.window = ctx;
vm.createContext(ctx);
// Load the same scripts the site loads, in the same order (everything except the router).
const scripts = Array.from(fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="(js\/[^"]+)"/g), m => m[1]).filter(f => f !== 'js/app.js');
for (const f of scripts) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const OOP = ctx.OOP;
let fails = 0, checked = 0, javaChecked = 0;
const norm = s => (s || '').replace(/\r/g, '').replace(/\s+$/, '');

function checkSteps(name, codeText, steps, expected) {
  const lines = codeText.replace(/^\n/, '').replace(/\s+$/, '').split('\n');
  steps.forEach((st, i) => {
    if (st.l != null && OOP.Tracer.resolveLine(lines, st.l) < 0) { fails++; console.log('✗ ' + name + ' step ' + (i + 1) + ': line not found: ' + st.l); }
  });
  let states;
  try { states = OOP.Tracer.buildStates(steps); } catch (e) { fails++; console.log('✗ ' + name + ': ' + e.message); return; }
  const out = states.length ? states[states.length - 1].out : '';
  if (expected != null && norm(out) !== norm(expected)) {
    fails++;
    console.log('✗ ' + name + ': trace output differs\n--- trace ---\n' + out + '--- expected ---\n' + expected);
  }
  checked++;
}


// Turns exam-style code (several files, packages) into one compilable file:
// drops package lines and project imports, and keeps "public" only on the class with main.
function mainClassOf(src) {
  const m = src.indexOf('static void main');
  if (m < 0) return null;
  let cls = null;
  const re = /\b(?:class|interface)\s+(\w+)/g;
  let r;
  while ((r = re.exec(src)) && r.index < m) cls = r[1];
  return cls;
}
function runnable(src) {
  const cls = mainClassOf(src);
  const lines = src.replace(/^\n/, '').split('\n').filter(l => !/^\s*package\s+[\w.]+;/.test(l) && !(/^\s*import\s+/.test(l) && !/^\s*import\s+java\./.test(l)));
  const out = lines.map(l => l.replace(/^(\s*)public\s+((?:abstract\s+|final\s+)?(?:class|interface)\s+(\w+))/, (all, sp, rest, name) => name === cls ? all : sp + rest));
  const imports = out.filter(l => /^\s*import\s+java\./.test(l));
  return { cls, code: imports.join('\n') + (imports.length ? '\n' : '') + out.filter(l => !/^\s*import\s+java\./.test(l)).join('\n') + '\n' };
}
function exportOrCompare(name, dir, src, expected, stdin) {
  const exp = path.join(dir, 'expected.txt');
  if (fs.existsSync(exp) && expected == null) { javaChecked++; return; }   // random output: compiled + ran, nothing to compare
  if (fs.existsSync(exp)) {
    javaChecked++;
    if (norm(fs.readFileSync(exp, 'utf8')) !== norm(expected)) { fails++; console.log('✗ ' + name + ': differs from real Java:\n--- java ---\n' + fs.readFileSync(exp, 'utf8') + '--- site ---\n' + expected); }
  } else if (process.argv.includes('--export')) {
    const r = runnable(src);
    if (!r.cls) { fails++; console.log('✗ ' + name + ': no main found'); return; }
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, r.cls + '.java'), r.code);
    if (stdin) fs.writeFileSync(path.join(dir, 'input.txt'), stdin.replace(/^\n/, '') + '\n');
  } else { fails++; console.log('✗ ' + name + ': no Java verification program (run with --export, then verify/run.sh)'); }
}

const origWarn = console.warn; console.warn = () => {};
for (const q of OOP.questions) {
  const tr = typeof q.trace === 'string' ? OOP.traces[q.trace] : q.trace;
  // A trace with its own program and expected output (e.g. one part of a bigger question) is checked
  // against that output; its program is run through Java via the demo_* folders below.
  const own = tr && tr.code && tr.expect != null;
  if (tr && tr.steps) checkSteps(q.id, tr.code || q.given, tr.steps, own ? tr.expect : q.answer && q.answer.output);
  const dir = path.join(__dirname, 'q' + q.id.replace('-q', '_').replace(/[()]/g, ''));
  const exp = path.join(dir, 'expected.txt');
  if (q.run && q.answer && q.answer.output) {
    exportOrCompare(q.id, path.join(__dirname, 'r' + q.id.replace(/[^\w]/g, '_')), q.run === 'given' ? q.given : q.run, q.answer.output);
  } else if (fs.existsSync(exp) && q.answer && q.answer.output) {
    javaChecked++;
    if (norm(fs.readFileSync(exp, 'utf8')) !== norm(q.answer.output)) { fails++; console.log('✗ ' + q.id + ': answer differs from real Java output in ' + exp); }
  }
}
for (const id of Object.keys(OOP.traces)) {
  const tr = OOP.traces[id];
  if (tr.steps) checkSteps('trace:' + id, tr.code, tr.steps, tr.expect);
  // demo traces on the notes pages: their expected output must also be what real Java prints
  if (tr.expect != null && mainClassOf(tr.code)) exportOrCompare('trace:' + id, path.join(__dirname, 'demo_' + id.replace(/^demo-/, '').replace(/-/g, '_')), tr.code, tr.expect);
}
// practice: run builders with default input, and compare to p.output if given
for (const p of OOP.practice) {
  if (!p.input) { exportOrCompare(p.id, path.join(__dirname, 's_' + p.id.replace(/-/g, '_')), p.code, p.output, p.stdin); continue; }
  const inp = {};
  p.input.fields.forEach(f => { inp[f.key] = f.def; });
  const steps = [];
  try {
    p.input.build(inp, { s(l, n, ...o) { steps.push({ l, n, o }); } });
  } catch (e) { fails++; console.log('✗ practice ' + p.id + ': ' + e.message); continue; }
  checkSteps('practice:' + p.id, p.code, steps, p.output);
  const exp = path.join(__dirname, 'p_' + p.id.replace(/^p-/, '').replace(/-/g, '_'), 'expected.txt');
  if (fs.existsSync(exp)) {
    javaChecked++;
    if (norm(fs.readFileSync(exp, 'utf8')) !== norm(p.output)) { fails++; console.log('✗ ' + p.id + ': output differs from real Java:\n' + fs.readFileSync(exp, 'utf8')); }
  } else if (process.argv.includes('--export')) {
    fs.mkdirSync(path.dirname(exp), { recursive: true });
    fs.writeFileSync(path.join(path.dirname(exp), p.cls + '.java'), p.full + '\n');
  } else { fails++; console.log('✗ ' + p.id + ': no Java verification program (run with --export, then verify/run.sh)'); }
}
console.warn = origWarn;
console.log(`\nquestions: ${OOP.questions.length}, practice: ${OOP.practice.length}, traces checked: ${checked}, answers checked against real Java: ${javaChecked}`);
console.log(fails ? `${fails} problem(s)` : 'all good ✓');
process.exit(fails ? 1 : 0);

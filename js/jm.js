// Java Mastery track: the roadmap, and helpers every module page (js/data/jm-*.js) uses.
// Every snippet passed to run()/predict()/prob() is compiled and run with real Java by
// verify/jm.js, which writes what Java printed into js/data/jm-outputs.js. Pages show that file's
// text, never hand-typed output.
(function () {
  const { esc, codeBlock, outBlock, highlight } = OOP;
  const snippets = {};

  // The roadmap, reorganised (see the "How this roadmap is organised" note on #/mastery).
  // pr = priority, built = module page exists (js/data/jm-NN.js).
  const PHASES = [
    { n: 1, title: 'Java fundamentals', mods: [
      { id: 'jm-01', t: 'How Java runs: JDK, JRE, JVM, bytecode, JIT', pr: 'P0', d: 'History, features, javac → bytecode → JVM, interpreter + JIT, main(), naming conventions.' },
      { id: 'jm-02', t: 'Variables, data types and operators', pr: 'P0', d: 'Primitives, literals, casting, promotion, overflow, wrappers, the Integer cache, every operator and precedence.' },
      { id: 'jm-03', t: 'Control flow and loops', pr: 'P0', d: 'if/else, switch statements and switch expressions, every loop, labeled break/continue, loop bugs.' },
      { id: 'jm-04', t: 'Methods, pass-by-value, recursion, stack and heap', pr: 'P0', d: 'Signatures, overloading resolution (and null), varargs, scope, recursion, the call stack.' }] },
    { n: 2, title: 'Arrays and Strings', mods: [
      { id: 'jm-05', t: 'Arrays', pr: 'P0', d: '1D/2D/jagged, default values, copying (shallow vs deep), Arrays utility, sorting with comparators.' },
      { id: 'jm-06', t: 'Strings, StringBuilder, the String pool', pr: 'P0', d: 'Immutability, pool and intern(), == vs equals, how + compiles, StringBuilder vs StringBuffer, text blocks.' }] },
    { n: 3, title: 'Object-oriented programming', mods: [
      { id: 'jm-07', t: 'Classes, objects, constructors, static and init order', pr: 'P0', d: 'Constructor chaining, this/super, static and instance blocks, full initialisation order, object lifecycle.' },
      { id: 'jm-08', t: 'The four pillars: encapsulation, inheritance, polymorphism, abstraction', pr: 'P0', d: 'Overriding rules, dynamic dispatch, casting, covariant returns, abstract classes vs interfaces, default methods.' },
      { id: 'jm-09', t: 'Access control, packages, final and the Object class', pr: 'P0', d: 'Modifiers across packages, final everything, equals/hashCode contract, toString, clone.' },
      { id: 'jm-10', t: 'Nested classes, enums, annotations, composition and SOLID', pr: 'P1', d: 'Inner/static nested/local/anonymous classes, enums in depth, annotations, association/aggregation/composition, SOLID.' }] },
    { n: 4, title: 'Exception handling', mods: [
      { id: 'jm-11', t: 'Exceptions', pr: 'P0', d: 'Hierarchy, checked vs unchecked, finally vs return, try-with-resources, suppressed exceptions, chaining, custom exceptions.' }] },
    { n: 5, title: 'Generics and the Collections Framework', mods: [
      { id: 'jm-12', t: 'Generics', pr: 'P0', d: 'Generic classes/methods, bounds, wildcards, PECS, type erasure and why it forbids generic arrays and primitives.' },
      { id: 'jm-13', t: 'Collections fundamentals and iteration', pr: 'P0', d: 'The hierarchy, Collection vs Collections, Iterator/ListIterator, fail-fast vs fail-safe, ConcurrentModificationException.' },
      { id: 'jm-14', t: 'Lists: ArrayList, LinkedList, Vector, Stack', pr: 'P0', d: 'Internal array growth, capacity vs size, node structure, Big-O, when to use which.' },
      { id: 'jm-15', t: 'Sets, hashing, Comparable and Comparator', pr: 'P0', d: 'HashSet on top of HashMap, LinkedHashSet, TreeSet, NavigableSet, sorting custom objects.' },
      { id: 'jm-16', t: 'Maps and HashMap internals', pr: 'P0', d: 'Buckets, hash spreading, collisions, load factor, resize, treeification, mutable keys, LinkedHashMap, TreeMap, ConcurrentHashMap, special maps.' }] },
    { n: 6, title: 'Functional programming and modern Java', mods: [
      { id: 'jm-17', t: 'Lambdas, functional interfaces and the Stream API', pr: 'P1', d: 'Built-in functional interfaces, method/constructor references, Optional, streams, collectors, laziness, parallel streams.' },
      { id: 'jm-18', t: 'Modern Java (9–21+)', pr: 'P1', d: 'var, records, sealed classes, pattern matching for instanceof and switch, text blocks, sequenced collections, modules, virtual threads.' }] },
    { n: 7, title: 'Multithreading and concurrency', mods: [
      { id: 'jm-19', t: 'Thread fundamentals', pr: 'P1', d: 'Thread vs Runnable vs Callable, lifecycle and states, sleep/join/interrupt, daemon threads, race conditions.' },
      { id: 'jm-20', t: 'Advanced concurrency', pr: 'P1', d: 'synchronized, volatile, atomics, locks, wait/notify, executors, CompletableFuture, latches/barriers/semaphores, JMM and happens-before.' }] },
    { n: 8, title: 'JVM internals and memory', mods: [
      { id: 'jm-21', t: 'JVM architecture and class loading', pr: 'P0', d: 'Class loaders and parent delegation, loading/linking/initialisation, runtime data areas, execution engine.' },
      { id: 'jm-22', t: 'Memory management and garbage collection', pr: 'P0', d: 'Reachability, reference types, generational GC, G1/ZGC, memory leaks, OOM vs StackOverflowError, dumps.' }] },
    { n: 9, title: 'I/O and files', mods: [
      { id: 'jm-23', t: 'Java I/O and serialization', pr: 'P2', d: 'Byte vs character streams, buffering, Scanner vs BufferedReader, serialization, serialVersionUID, transient.' },
      { id: 'jm-24', t: 'NIO and modern file operations', pr: 'P2', d: 'Path, Files, channels and buffers, directory walking, large files, WatchService.' }] },
    { n: 10, title: 'Date/time, reflection and networking', mods: [
      { id: 'jm-25', t: 'Date and time, reflection, networking', pr: 'P2', d: 'java.time, time zones, formatting; reflection and its limits; URL/URI, sockets, TCP vs UDP, HTTP client.' }] },
    { n: 11, title: 'Practical development skills', mods: [
      { id: 'jm-26', t: 'Design patterns', pr: 'P1', d: 'Singleton (every variant), Factory, Builder, Strategy, Observer, Adapter, Decorator, in Java.' },
      { id: 'jm-27', t: 'Tooling: JUnit 5, Mockito, Maven/Gradle, JDBC, logging, debugging', pr: 'P1', d: 'What an interviewer expects you to have used, with minimal working examples.' }] },
    { n: 12, title: 'Interview problem bank', mods: [
      { id: 'jm-28', t: 'Coding problem bank', pr: 'P0', d: 'Core Java, Collections/Streams, OOP design and concurrency problems from the roadmap, solved and verified.' }] }
  ];

  // The 30-trap tracker from the roadmap. m = the module that answers it.
  const TRAPS = [
    ['Language fundamentals', [
      ['Java is always pass-by-value. Explain with object references.', 'jm-04'],
      ['Can a boolean be converted into an integer?', 'jm-02'],
      ['What happens during integer overflow?', 'jm-02'],
      ['What is the difference between == and equals()?', 'jm-02'],
      ['Why does 10 / 3 produce an integer?', 'jm-02']]],
    ['OOP', [
      ['Can constructors be overridden?', 'jm-08'],
      ['Can static methods be overridden?', 'jm-08'],
      ['Can private methods be overridden?', 'jm-08'],
      ['Can an abstract class have a constructor?', 'jm-08'],
      ['Can an interface have a constructor?', 'jm-08'],
      ['What happens if a parent reference points to a child object?', 'jm-08']]],
    ['Strings', [
      ['String s1 = "Java"; String s2 = new String("Java"); Compare them.', 'jm-06'],
      ['Why is String immutable?', 'jm-06'],
      ['What does intern() do?', 'jm-06'],
      ['Why is StringBuilder not thread-safe?', 'jm-06']]],
    ['Collections', [
      ['How does HashMap work internally?', 'jm-16'],
      ['What happens if two keys have the same hash code?', 'jm-16'],
      ['What if you modify a key after inserting it into HashMap?', 'jm-16'],
      ['Why must equals() and hashCode() follow a contract?', 'jm-09'],
      ['Why is ArrayList not thread-safe?', 'jm-14']]],
    ['Exceptions', [
      ['Can finally fail to execute?', 'jm-11'],
      ['Can you have try without catch?', 'jm-11'],
      ['Can you catch multiple exceptions in one catch block?', 'jm-11'],
      ['What happens when an exception is thrown inside finally?', 'jm-11']]],
    ['Concurrency and JVM', [
      ['What is the difference between sleep() and wait()?', 'jm-20'],
      ['What does volatile guarantee and not guarantee?', 'jm-20'],
      ['What is a deadlock?', 'jm-20'],
      ['Can Java have memory leaks?', 'jm-22'],
      ['What is the happens-before relationship?', 'jm-20'],
      ['What is the difference between JDK and JVM?', 'jm-01']]]
  ];

  function outOf(id) { return (OOP.JM_OUT || {})[id]; }

  // A program plus what Java printed. opts: { stdin, ce (expected to not compile), note, title }
  function run(id, src, opts) {
    opts = opts || {};
    snippets[id] = { id, code: src, stdin: opts.stdin || null, ce: !!opts.ce };
    const o = outOf(id);
    const label = opts.ce ? '❌ javac says' : 'Output';
    return (opts.title ? '<p class="jm-cap"><b>' + opts.title + '</b></p>' : '') + codeBlock(src) +
      (opts.stdin ? '<p class="jm-cap">Input typed:</p><pre class="out sin">' + esc(opts.stdin.replace(/^\n/, '')) + '</pre>' : '') +
      '<p class="jm-cap">' + label + (opts.ce ? '' : ' (real Java 21)') + ':</p>' +
      (o == null ? '<pre class="out">(not verified yet: run node verify/jm.js --update)</pre>' : outBlock(o)) +
      (opts.note ? '<div class="prose">' + opts.note + '</div>' : '');
  }

  // Predict-the-output drill: the code is shown, the output and explanation open on click.
  function predict(id, src, why, opts) {
    opts = opts || {};
    snippets[id] = { id, code: src, stdin: opts.stdin || null, ce: !!opts.ce };
    const o = outOf(id);
    return '<div class="jm-drill">' + codeBlock(src) +
      (opts.stdin ? '<p class="jm-cap">Input typed:</p><pre class="out sin">' + esc(opts.stdin.replace(/^\n/, '')) + '</pre>' : '') +
      '<details class="jm-ans"><summary>' + (opts.ce ? 'Does it compile? Show the answer' : 'Predict the output, then show it') + '</summary>' +
      '<p class="jm-cap">' + (opts.ce ? '❌ javac says' : 'Output (real Java 21)') + ':</p>' + (o == null ? '<pre class="out">(not verified yet)</pre>' : outBlock(o)) +
      '<div class="prose">' + why + '</div></details></div>';
  }

  // Interview question with a model answer. follow = follow-up questions interviewers ask next.
  function iq(q, a, follow) {
    return '<details class="jm-iq"><summary>🎤 ' + q + '</summary><div class="prose">' + a +
      (follow && follow.length ? '<p class="jm-follow"><b>Likely follow-ups:</b></p><ul>' + follow.map(f => '<li>' + f + '</li>').join('') + '</ul>' : '') + '</div></details>';
  }

  // Write-it-yourself problem with a verified solution.
  function prob(id, title, prompt, src, opts) {
    opts = opts || {};
    snippets[id] = { id, code: src, stdin: opts.stdin || null, ce: false };
    const o = outOf(id);
    return '<details class="card pitem jm-prob"><summary class="qitem"><span class="qnum">' + esc(opts.num || '') + '</span><span><span class="ttl">' + esc(title) + '</span><br><span class="sub">' + esc(opts.sub || '') + '</span></span>' +
      '<span class="badges">' + (opts.level ? '<span class="badge ' + opts.level + '">' + opts.level + '</span>' : '') + '<span class="chev">▾</span></span></summary><div class="pbody">' +
      '<div class="prose">' + prompt + '</div>' + (opts.hint ? '<details class="jm-hint"><summary>💡 Hint</summary><div class="prose">' + opts.hint + '</div></details>' : '') +
      '<h3>✅ Solution</h3>' + codeBlock(src) +
      (opts.stdin ? '<p class="jm-cap">Input typed:</p><pre class="out sin">' + esc(opts.stdin.replace(/^\n/, '')) + '</pre>' : '') +
      '<p class="jm-cap">Output (real Java 21):</p>' + (o == null ? '<pre class="out">(not verified yet)</pre>' : outBlock(o)) +
      (opts.explain ? '<h3>Why it works</h3><div class="prose">' + opts.explain + '</div>' : '') + '</div></details>';
  }

  const trap = (t, html) => '<div class="callout trap"><b class="t">⚠️ ' + t + '</b>' + html + '</div>';
  const tip = (t, html) => '<div class="callout tip"><b class="t">💡 ' + t + '</b>' + html + '</div>';
  const note = (t, html) => '<div class="callout note"><b class="t">🔍 ' + t + '</b>' + html + '</div>';
  const c = (src) => highlight(src);

  function moduleById(id) {
    for (const ph of PHASES) for (const m of ph.mods) if (m.id === id) return Object.assign({ phase: ph }, m);
    return null;
  }
  // Header strip for a module page: phase, priority, prev/next links.
  function header(id) {
    const all = PHASES.flatMap(p => p.mods);
    const i = all.findIndex(m => m.id === id);
    const m = moduleById(id);
    const link = (x, dir) => x ? '<a class="btn small" href="#/' + (OOP.pages[x.id] ? 'learn/' + x.id : 'mastery') + '">' + (dir < 0 ? '← ' : '') + 'Module ' + (all.indexOf(x) + 1) + (dir > 0 ? ' →' : '') + '</a>' : '';
    return '<div class="jm-head"><a href="#/mastery">☕ Java Mastery</a> › Phase ' + m.phase.n + ': ' + m.phase.title +
      ' <span class="badge jm-' + m.pr.toLowerCase() + '">' + m.pr + '</span><span class="jm-nav">' + link(all[i - 1], -1) + link(all[i + 1], 1) + '</span></div>';
  }

  // ---------- the #/mastery page ----------
  function roadmapPage() {
    const ticked = new Set(OOP.load('jm-traps', []));
    const read = new Set(OOP.load('jm-read', []));
    const all = PHASES.flatMap(p => p.mods);
    const built = all.filter(m => OOP.pages[m.id]).length;
    const nTraps = TRAPS.reduce((a, g) => a + g[1].length, 0);
    let k = 0;
    return '<div class="page"><h1>☕ Java Mastery: zero to interview-ready</h1>' +
      '<p class="muted">Core and advanced Java, one module at a time. Every module explains the concept, what Java does internally, the tricks, the traps, and what interviewers ask, with predict-the-output drills and problems to write yourself. Every program shown with an output was compiled and run with Java 21, and the output is what Java printed. The few examples that were not run say so.</p>' +
      '<div class="stats jm-stats"><div class="stat"><b>' + built + ' / ' + all.length + '</b><span>modules built</span></div>' +
      '<div class="stat"><b id="jmReadN">' + all.filter(m => read.has(m.id)).length + '</b><span>modules you marked done</span></div>' +
      '<div class="stat"><b id="jmTrapN">' + ticked.size + ' / ' + nTraps + '</b><span>interview traps mastered</span></div></div>' +
      '<h2>How to study each module</h2><ol class="jm-cycle">' +
      '<li><b>Understand</b> what it is, why it exists and when it is used.</li>' +
      '<li><b>Internals:</b> read the 🔍 boxes. That is what separates you from tutorial-watchers.</li>' +
      '<li><b>Predict before you peek.</b> Write the output on paper for every drill, then open it.</li>' +
      '<li><b>Write code from scratch:</b> do the problems at the end without looking. Then break them: edge cases, bad input.</li>' +
      '<li><b>Explain it out loud:</b> answer each 🎤 interview question aloud before opening the model answer.</li></ol>' +
      '<details class="jm-iq"><summary>How this roadmap is organised (what I changed from your list)</summary><div class="prose"><ul>' +
      '<li><b>Generics moved before Collections</b> (Module 12). Every collection is generic, so <code>List&lt;? extends Number&gt;</code> and Comparator signatures make sense only after it.</li>' +
      '<li><b>Lambdas, functional interfaces, method references</b> appeared in both "Advanced OOP" and "Java 8". They live once, in Module 17, next to streams.</li>' +
      '<li><b>Records, sealed classes, pattern matching, var, text blocks</b> appeared twice. They live in Module 18 (Modern Java). Module 6 still covers text blocks as Strings.</li>' +
      '<li><b>SOLID</b> is in Module 10 with composition vs inheritance; <b>design patterns</b> get their own Module 26.</li>' +
      '<li><b>Phase 12 problems run alongside:</b> each module ends with the roadmap problems that belong to it (string problems in Strings, odd-even printing in Concurrency, …). Module 28 collects them all.</li>' +
      '<li>Priorities: <span class="badge jm-p0">P0</span> must know cold, <span class="badge jm-p1">P1</span> expected for good roles, <span class="badge jm-p2">P2</span> know the basics.</li></ul></div></details>' +
      PHASES.map(ph => '<div class="section-head"><h2>Phase ' + ph.n + ': ' + ph.title + '</h2></div><div class="jm-mods">' +
        ph.mods.map(m => {
          const n = all.indexOf(m) + 1, ok = !!OOP.pages[m.id];
          return (ok ? '<a class="card jm-mod" href="#/learn/' + m.id + '">' : '<div class="card jm-mod soon">') +
            '<span class="jm-n">' + n + '</span><span><span class="ttl">' + m.t + '</span><br><span class="sub">' + m.d + '</span></span>' +
            '<span class="badges"><span class="badge jm-' + m.pr.toLowerCase() + '">' + m.pr + '</span>' + (ok ? (read.has(m.id) ? '<span class="badge jm-done">✅ done</span>' : '<span class="badge viz">ready</span>') : '<span class="badge">coming</span>') + '</span>' +
            (ok ? '</a>' : '</div>');
        }).join('') + '</div>').join('') +
      '<h2 id="traps">🎯 Interview trap tracker</h2><p class="muted">The 30 traps from the roadmap. Tick one only when you can answer it out loud without notes. Each links to the module that answers it. Saved in this browser.</p>' +
      TRAPS.map(([g, items]) => '<h3>' + g + '</h3><div class="jm-traps">' + items.map(([q, mid]) => {
        const id = 't' + (k++), ok = !!OOP.pages[mid];
        return '<label class="jm-trap"><input type="checkbox" data-trap="' + id + '"' + (ticked.has(id) ? ' checked' : '') + '><span>' + esc(q) + '</span>' +
          (ok ? '<a href="#/learn/' + mid + '">Module ' + (all.findIndex(x => x.id === mid) + 1) + ' →</a>' : '<span class="muted">Module ' + (all.findIndex(x => x.id === mid) + 1) + ' (coming)</span>') + '</label>';
      }).join('') + '</div>').join('') + '</div>';
  }
  function wireRoadmap(app) {
    app.querySelectorAll('[data-trap]').forEach(cb => cb.addEventListener('change', () => {
      const s = new Set(OOP.load('jm-traps', []));
      cb.checked ? s.add(cb.dataset.trap) : s.delete(cb.dataset.trap);
      OOP.save('jm-traps', Array.from(s));
      document.getElementById('jmTrapN').textContent = s.size + ' / ' + TRAPS.reduce((a, g) => a + g[1].length, 0);
    }));
  }
  // "Mark module done" button at the end of a module page.
  function doneButton(id) { return '<p><button class="btn primary" data-jmdone="' + id + '"></button> <a class="btn" href="#/mastery">Back to the roadmap</a></p>'; }
  function wireModule(app) {
    app.querySelectorAll('[data-jmdone]').forEach(b => {
      const id = b.dataset.jmdone;
      const paint = () => { b.textContent = new Set(OOP.load('jm-read', [])).has(id) ? '✅ Module done' : '☐ Mark this module done'; };
      paint();
      b.onclick = () => { const s = new Set(OOP.load('jm-read', [])); s.has(id) ? s.delete(id) : s.add(id); OOP.save('jm-read', Array.from(s)); paint(); };
    });
  }

  OOP.JM = { PHASES, TRAPS, snippets, run, predict, iq, prob, trap, tip, note, c, header, moduleById, roadmapPage, wireRoadmap, doneButton, wireModule };
})();

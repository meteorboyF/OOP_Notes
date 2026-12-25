// Hash router + page renderers.
(function () {
  const { esc, codeBlock, outBlock, PAPERS, SUBTOPICS } = OOP;
  const app = document.getElementById('app');
  const TYPE_LABEL = { output: 'Write the output', code: 'Write code', fix: 'Find & fix errors', theory: 'Short answer' };
  const paperOrder = Object.keys(PAPERS);
  const TOPIC_NAME = { class: 'Class & Object', array: 'Arrays', oop: 'Inheritance & Polymorphism', abstract: 'Abstract Class & Interface' };
  const isFinal = q => q.paper[0] === 'F';
  const midPapers = paperOrder.filter(p => p[0] !== 'F');
  const finalPapers = paperOrder.filter(p => p[0] === 'F' && OOP.questions.some(q => q.paper === p));
  // Practice sets that live in the Abstract Class & Interface section.
  const ABS_LEVELS = [['abstract', '🧩 Abstract class', 'Course practice set: abstract methods, abstract constructors, concrete + abstract mix.'], ['interface', '🔌 Interface', 'Course practice set: implements, default & static methods, multiple interfaces.'], ['lm-ps7', '📙 Problem Set 07', 'Lab problem set: abstract classes and interfaces together.']];
  const inAbs = p => ABS_LEVELS.some(l => l[0] === p.level);
  const LEVEL_NAME = { class: 'Class & Object', basic: 'basic', medium: 'medium', hard: 'hard', inheritance: 'Inheritance', polymorphism: 'Polymorphism', abstract: 'Abstract class', interface: 'Interface', 'lab-class': 'Lab class code', 'lab-ct': 'CT papers & mocks', 'lab-quick': 'Predict the output', 'lab-ps1': 'Problem Set 01', 'lab-ps2': 'Problem Set 02', 'lab-ps3': 'Problem Set 03', 'lab-ps4': 'Problem Set 04', 'lm-class': 'Lab class 4 & 6 code', 'lm-t1': 'Class 1 programs', 'lm-t2': 'Class 2 programs', 'lm-t3': 'Class 3 programs', 'lm-t4': 'Class 4 programs', 'lm-t6': 'Class 6 programs', 'lm-paper': 'Lab mid papers & mocks', 'lm-quick': 'Predict the output', 'lm-ps5': 'Problem Set 05', 'lm-ps6': 'Problem Set 06', 'lm-ps7': 'Problem Set 07' };
  const LABMID_LEVELS = [['lm-paper', '📝 Past Lab Mid papers + mock', 'Set A (University), Set B (Hospital), Summer 2025 (Student Management) solved, plus a mock in the same format.'], ['lm-t1', '✍️ Write a program: Class 1', 'Class, object, constructors, this, default values, static, blocks, final, GC.'], ['lm-t2', '✍️ Write a program: Class 2', '1D arrays, array algorithms, Math, 2D and jagged arrays, Scanner.'], ['lm-t3', '✍️ Write a program: Class 3', 'Arrays of objects, objects inside objects, passing/returning objects, a class holding an object array.'], ['lm-t4', '✍️ Write a program: Class 4', 'Encapsulation (private, validated setters, private helpers), inheritance and super(...).'], ['lm-t6', '✍️ Write a program: Class 6', 'Overloading, overriding + super.method(), parent ref → child object, casting, instanceof, factory method.'], ['lm-class', '🧑‍🏫 Code from Lab Classes 4 and 6', 'Every program the instructor wrote in Class 4 and Class 6, with its real output.'], ['lm-quick', '⚡ Predict the output', 'Constructor order, overriding vs overloading, polymorphic arrays, casting.'], ['lm-ps5', '📗 Problem Set 05: Shape2D hierarchy', 'Rectangle, Circle, Triangle, Shape3D, Sphere, Cuboid reusing the parent’s methods.'], ['lm-ps6', '📘 Problem Set 06: OOP principles scenarios', '20 problems: encapsulation, inheritance, overriding, overloading, polymorphic arrays.']];
  const LAB_LEVELS = [['lab-class', '🧑‍🏫 Code from Lab Classes 1–3', 'Every program your instructor wrote in class, with its real output.'], ['lab-ct', '📝 Past CT1 papers + mock CTs', 'Set A and Set B solved, then mock CTs in the same format. Do these under time.'], ['lab-quick', '⚡ Predict the output', 'Short tracing drills on static, blocks, constructors, references, arrays and Scanner.'], ['lab-ps1', '📗 Problem Set 01: Beginner', 'One concept per problem: class, static, final, blocks, constructors, arrays, Scanner, Math.'], ['lab-ps2', '📘 Problem Set 02: Scenario-based', 'Several concepts combined in small real-world programs.'], ['lab-ps3', '📙 Problem Set 03: Extended scenarios', 'Bigger programs with a separate Main class.'], ['lab-ps4', '📕 Problem Set 04: Point, Circle, Rectangle, Flag', 'Classes that use other classes (composition) + geometry.']];

  const done = new Set(OOP.load('oop-done', []));
  let revealAll = OOP.load('oop-reveal-all', false);

  function sortQs(list) {
    return list.slice().sort((a, b) => paperOrder.indexOf(b.paper) - paperOrder.indexOf(a.paper) || String(a.qno).localeCompare(String(b.qno), undefined, { numeric: true }));
  }
  function qById(id) { return OOP.questions.find(q => q.id === id); }
  function traceOf(obj) {
    const t = typeof obj.trace === 'string' ? OOP.traces[obj.trace] : obj.trace;
    if (t && !t.code && !t.input) t.code = obj.given; // traces default to the question's code
    return t;
  }

  function badgesFor(q) {
    return '<span class="badge ' + q.type + '">' + TYPE_LABEL[q.type] + '</span>' +
      (traceOf(q) ? '<span class="badge viz">▶ visualiser</span>' : '') +
      (q.marks ? '<span class="badge">' + q.marks + ' marks</span>' : '');
  }
  function qItem(q) {
    return '<a class="card qitem" href="#/q/' + q.id + '"><span class="qnum">' + q.paper + ' · Q' + esc(q.qno) + '</span>' +
      '<span><span class="ttl">' + esc(q.title) + '</span><br><span class="sub">' + esc(PAPERS[q.paper]) + ' · ' + q.sub.map(s => SUBTOPICS[s]).join(', ') + '</span></span>' +
      '<span class="badges">' + badgesFor(q) + (done.has(q.id) ? '<span class="done-mark" title="Marked done">✅</span>' : '') + '</span></a>';
  }

  // A past-question row that expands in place: question, traps, answer, visualiser and tips,
  // with no page change and no reveal button. The body is built the first time it opens.
  function qExpandItem(q) {
    return '<details class="card pitem" data-qid="' + q.id + '"><summary class="qitem"><span class="qnum">' + q.paper + ' · Q' + esc(q.qno) + '</span>' +
      '<span><span class="ttl">' + esc(q.title) + '</span><br><span class="sub">' + esc(PAPERS[q.paper]) + ' · ' + q.sub.map(s => SUBTOPICS[s]).join(', ') + '</span></span>' +
      '<span class="badges">' + badgesFor(q) + (done.has(q.id) ? '<span class="done-mark" title="Marked done">✅</span>' : '') + '<span class="chev">▾</span></span></summary><div class="pbody"></div></details>';
  }
  function qExpandBody(q) {
    const tr = traceOf(q);
    return '<div class="prose">' + q.prompt + '</div>' + (q.given ? codeBlock(q.given) : '') +
      (q.givenOut ? '<p><b>Expected output given in the paper:</b></p>' + outBlock(q.givenOut) : '') +
      (q.traps && q.traps.length ? '<h3>⚠️ Traps in this question</h3><ul class="tips-list">' + q.traps.map(t => '<li class="callout trap">' + t + '</li>').join('') + '</ul>' : '') +
      '<h2 class="qx-h">✅ Answer</h2><div class="answer">' + answerHTML(q) + '</div>' +
      (tr ? '<h3>▶ Trace it step by step</h3><p class="muted" style="margin-top:0">' + (tr.intro || 'Step through the code and watch the stack, heap and console change.') + '</p><div class="qx-trace"></div>' : '') +
      (q.tips && q.tips.length ? '<h3>💡 Tricks &amp; tips</h3><ul class="tips-list">' + q.tips.map(t => '<li class="callout tip">' + t + '</li>').join('') + '</ul>' : '') +
      '<div class="pfoot"><button class="btn small" data-done="' + q.id + '">' + (done.has(q.id) ? '✅ Done' : '☐ Mark as done') + '</button>' +
      '<a class="btn small" href="#/q/' + q.id + '">Open on its own page ↗</a></div>';
  }
  function wireQExpand(root) {
    root.querySelectorAll('details[data-qid]').forEach(d => d.addEventListener('toggle', () => {
      if (!d.open) return;
      const body = d.querySelector('.pbody');
      if (body.innerHTML) return;
      const q = qById(d.dataset.qid);
      body.innerHTML = qExpandBody(q);
      wireCopy();
      const tr = traceOf(q);
      if (tr) OOP.Tracer.mount(body.querySelector('.qx-trace'), tr);
      const b = body.querySelector('[data-done]');
      b.onclick = () => {
        done.has(q.id) ? done.delete(q.id) : done.add(q.id);
        OOP.save('oop-done', Array.from(done));
        b.textContent = done.has(q.id) ? '✅ Done' : '☐ Mark as done';
        const mark = d.querySelector('summary .done-mark');
        if (done.has(q.id) && !mark) d.querySelector('summary .chev').insertAdjacentHTML('beforebegin', '<span class="done-mark" title="Marked done">✅</span>');
        if (!done.has(q.id) && mark) mark.remove();
        updateProgress();
      };
    }));
  }

  function updateProgress() {
    const total = OOP.questions.length + OOP.practice.length;
    const n = OOP.questions.filter(q => done.has(q.id)).length + OOP.practice.filter(p => done.has(p.id)).length;
    document.getElementById('progressFoot').innerHTML = 'Your progress: <b>' + n + '</b> / ' + total + ' done' +
      '<div class="bar"><span style="width:' + (total ? (100 * n / total) : 0) + '%"></span></div>';
  }

  // ---------- pages ----------
  function home() {
    const nq = OOP.questions.length, nt = OOP.questions.filter(q => traceOf(q)).length + OOP.practice.filter(p => p.input).length + Object.keys(OOP.traces).length;
    const subs = Object.keys(SUBTOPICS);
    const short = p => ({ Spring: 'Sp', Summer: 'Su', Fall: 'Fa' })[PAPERS[p].split(' ')[0]] + PAPERS[p].slice(-2);
    const heat = '<div class="table-wrap"><table class="heat"><thead><tr><th></th>' +
      midPapers.map(p => '<th title="' + esc(PAPERS[p]) + '">' + short(p) + '</th>').join('') + '</tr></thead><tbody>' +
      subs.filter(s => OOP.questions.some(q => !isFinal(q) && q.sub.includes(s))).map(s => '<tr><th>' + esc(SUBTOPICS[s]) + '</th>' + midPapers.map(p => {
        const c = OOP.questions.filter(q => q.paper === p && q.sub.includes(s)).length;
        return '<td title="' + esc(PAPERS[p] + ' · ' + SUBTOPICS[s] + ': ' + c + ' question(s)') + '"><span class="hc' + (c ? ' on' : '') + '" style="' + (c ? 'opacity:' + Math.min(1, .45 + c * .25) : '') + '">' + (c || '') + '</span></td>';
      }).join('') + '</tr>').join('') + '</tbody></table></div>' +
      '<p class="muted" style="font-size:.8rem;margin-bottom:0">Sp = Spring, Su = Summer, Fa = Fall; 17 = 2017 … 26 = 2026. Hover a cell for details.</p>';
    return '<div class="page">' +
      '<div class="card hero"><h1>CSE 1115 · OOP mid-term notes</h1>' +
      '<p>Notes for every mid lecture, every past mid question from 24 papers (Fall 2017 to Spring 2026) with solutions, the abstract class and interface questions from the finals, ' +
      'exam tricks, and step-by-step visualisers that show the stack, the heap and the references while the code runs.</p>' +
      '<div class="stats"><div class="stat"><b>' + nq + '</b><span>solved past questions</span></div>' +
      '<div class="stat"><b>' + OOP.practice.length + '</b><span>practice problems</span></div>' +
      '<div class="stat"><b>' + nt + '</b><span>interactive visualisers</span></div>' +
      '<div class="stat"><b>50</b><span>papers analysed</span></div></div></div>' +
      '<div class="callout tip" style="margin-top:16px"><b class="t">🧩 Next CT: Abstract Class &amp; Interface</b><a href="#/learn/abstract-interface">Notes</a> (Lecture 5, theory answers, mock CTs), then <a href="#/questions/abstract">past final and mid questions</a> and <a href="#/practice-abstract">practice problems</a>.</div>' +
      '<div class="callout tip"><b class="t">🧪 Lab (CSE 1116)</b><b>Lab Mid:</b> <a href="#/learn/lab-mid">Lab Mid notes</a> (21 Dec, Classes 1–4 + 6: syllabus map, 2-day plan, Class 6 polymorphism/casting/factory), then <a href="#/labmid">Lab Mid practice</a> (write-a-program sets for every class, Set A, Set B, Summer 2025, two mocks, drills, Problem Sets 05–06).<br><b>Lab CT 1:</b> <a href="#/learn/lab-ct1">notes</a> and <a href="#/lab">practice</a> (past CT1 papers, mock CTs, Problem Sets 01–04).</div>' +
      '<div class="callout note"><b class="t">☕ Java Mastery (beyond the course)</b><a href="#/mastery">The Java Mastery roadmap</a>: 28 modules from how the JVM runs your code to HashMap internals, concurrency and GC, each with internals, traps, interview questions and verified drills.</div>' +
      '<h2>Start here</h2><div class="grid cols-3">' +
      tile('#/learn/java-basics', '☕ Java basics', 'Lectures 1–2: JVM & bytecode, data types, casting, naming rules, loops, break/continue.') +
      tile('#/learn/class-object', '📦 Class & Object', 'Lecture 3: constructors, this(), static, init order, scope, references, GC, packages, recursion, varargs.') +
      tile('#/learn/arrays', '🔢 Arrays', '1D, for-each, 2D & jagged arrays, arrays of objects, the memory picture behind them.') +
      tile('#/cheatsheet', '⚡ Exam cheat-sheet', 'Every trap that has appeared in the papers, on one page. Read it the night before.') +
      tile('#/questions/class', '📝 Class & Object questions', 'Output tracing, write-the-class and fix-the-error questions with full answers.') +
      tile('#/questions/array', '📝 Array questions', 'Every array question from the mids, solved and explained.') +
      tile('#/learn/oop', '🧬 Inheritance & Polymorphism', 'Lecture 4: extends, super, constructor order, overriding, upcasting/downcasting, binding.') +
      tile('#/questions/oop', '📝 Inheritance & Polymorphism questions', 'Every inheritance and polymorphism question from the mids.') +
      tile('#/practice', '💻 Practice problems', 'The course practice sheets solved: Class & Object, Inheritance, Polymorphism, plus 32 array problems.') +
      '</div>' +
      '<h2>What the mids actually ask</h2><p class="muted">Each cell counts questions on that topic in that paper. Darker = more. Initialization order and references show up in nearly every recent paper.</p>' +
      '<div class="card">' + heat + '</div>' +
      '<h2>How to use the visualiser</h2><div class="card"><ol>' +
      '<li>Open any question with the <span class="badge viz">▶ visualiser</span> badge.</li>' +
      '<li>Press <b>Next ▶</b> (or the → key). The highlighted line is the one that just ran.</li>' +
      '<li>Left memory column = the <b>stack</b> (local variables, one box per method call). Right column = the <b>heap</b> (objects and arrays). Arrows are references.</li>' +
      '<li>Objects nobody points to turn red with 🗑: that is exactly what "eligible for garbage collection" means.</li>' +
      '<li>Before stepping, write your own answer on paper. Then check it line by line.</li></ol></div></div>';
  }
  function tile(href, title, text) { return '<a class="card tile" href="' + href + '"><h3>' + title + '</h3><p>' + text + '</p></a>'; }

  function questionsPage(topic, query) {
    const all = OOP.questions.filter(q => q.topic === topic);
    const subs = Object.keys(SUBTOPICS).filter(s => all.some(q => q.sub.includes(s)));
    const hasFinals = all.some(isFinal);
    const state = Object.assign({ sub: 'all', type: 'all', exam: 'all' }, OOP.load('oop-filter-' + topic, {}));
    const title = TOPIC_NAME[topic] + (hasFinals ? ': past final and mid questions' : ': past mid questions');
    // Heading a question is listed under: its first subtopic, but always one of this section's own in the abstract section.
    const mainSub = q => topic === 'abstract' ? q.sub.find(s => OOP.ABSTRACT_SUBS.includes(s)) : q.sub[0];
    setTimeout(() => {
      const draw = () => {
        let list = all.filter(q => (state.sub === 'all' || q.sub.includes(state.sub)) && (state.type === 'all' || q.type === state.type) && (!hasFinals || state.exam === 'all' || isFinal(q) === (state.exam === 'final')));
        list = sortQs(list);
        const box = document.getElementById('qlist');
        if (!box) return;
        if (state.sub === 'all') {
          // group by main subtopic
          box.innerHTML = subs.map(s => {
            const g = list.filter(q => mainSub(q) === s);
            return g.length ? '<div class="section-head"><h2>' + esc(SUBTOPICS[s]) + '</h2><span class="muted">' + g.length + '</span></div><div class="qlist">' + g.map(qExpandItem).join('') + '</div>' : '';
          }).join('') || '<div class="empty">No questions match.</div>';
        } else {
          box.innerHTML = list.length ? '<div class="qlist">' + list.map(qExpandItem).join('') + '</div>' : '<div class="empty">No questions match.</div>';
        }
        wireQExpand(box);
        document.querySelectorAll('[data-fs]').forEach(c => c.classList.toggle('on', state.sub === c.dataset.fs));
        document.querySelectorAll('[data-ft]').forEach(c => c.classList.toggle('on', state.type === c.dataset.ft));
        document.querySelectorAll('[data-fe]').forEach(c => c.classList.toggle('on', state.exam === c.dataset.fe));
      };
      document.querySelectorAll('[data-fe]').forEach(c => c.onclick = () => { state.exam = c.dataset.fe; OOP.save('oop-filter-' + topic, state); draw(); });
      document.querySelectorAll('[data-fs]').forEach(c => c.onclick = () => { state.sub = c.dataset.fs; OOP.save('oop-filter-' + topic, state); draw(); });
      document.querySelectorAll('[data-ft]').forEach(c => c.onclick = () => { state.type = c.dataset.ft; OOP.save('oop-filter-' + topic, state); draw(); });
      draw();
    });
    return '<div class="page"><h1>' + title + '</h1><p class="muted">' + all.length + ' questions, newest papers first. Questions with <span class="badge viz">▶ visualiser</span> can be traced step by step.</p>' +
      (hasFinals ? '<div class="filters"><b style="font-size:.85rem">Exam:</b> <button class="chip" data-fe="all">All</button><button class="chip" data-fe="final">Finals (' + all.filter(isFinal).length + ')</button><button class="chip" data-fe="mid">Mids (' + all.filter(q => !isFinal(q)).length + ')</button></div>' : '') +
      '<div class="filters"><b style="font-size:.85rem">Topic:</b> <button class="chip" data-fs="all">All</button>' +
      subs.map(s => '<button class="chip" data-fs="' + s + '">' + esc(SUBTOPICS[s]) + '</button>').join('') + '</div>' +
      '<div class="filters"><b style="font-size:.85rem">Type:</b> <button class="chip" data-ft="all">All</button>' +
      Object.keys(TYPE_LABEL).filter(t => all.some(q => q.type === t)).map(t => '<button class="chip" data-ft="' + t + '">' + TYPE_LABEL[t] + '</button>').join('') + '</div>' +
      '<div id="qlist"></div></div>';
  }

  function papersPage() {
    return '<div class="page"><h1>Questions by paper</h1><p class="muted">Every mid question on Class &amp; Object, Arrays, and Inheritance &amp; Polymorphism (including abstract classes and interfaces). The finals come after the mids, with their abstract class and interface questions only.</p>' +
      midPapers.slice().reverse().concat(finalPapers.slice().reverse()).map(p => {
        const qs = sortQs(OOP.questions.filter(q => q.paper === p));
        return '<div class="section-head"><h2>' + PAPERS[p] + '</h2><span class="muted">' + qs.length + ' covered</span></div>' +
          (qs.length ? '<div class="qlist">' + qs.map(qExpandItem).join('') + '</div>' : '<p class="muted">No Class/Object or Array questions in this paper (it is mostly inheritance / polymorphism).</p>');
      }).join('') + '</div>';
  }

  function answerHTML(q) {
    const a = q.answer || {};
    let h = '';
    if (a.output) h += '<h3>Output</h3>' + outBlock(a.output);
    const full = q.run && q.run !== 'given' ? q.run : null;
    if (a.code) h += '<h3>' + (a.codeTitle || 'Solution code') + '</h3>' + codeBlock(a.code);
    else if (full) h += '<h3>Solution code</h3>' + codeBlock(full);
    if (a.html) h += '<h3>Explanation</h3><div class="prose">' + a.html + '</div>';
    if (full && a.code) h += '<details class="fullrun"><summary>Complete runnable program (verified with Java)</summary>' + codeBlock(full) + '</details>';
    return h;
  }

  function questionPage(id) {
    const q = qById(id);
    if (!q) return notFound();
    const list = sortQs(OOP.questions.filter(x => x.topic === q.topic));
    const i = list.indexOf(q);
    const prev = list[i - 1], next = list[i + 1];
    const tr = traceOf(q);
    const shown = revealAll || OOP.load('oop-rev-' + q.id, false);
    setTimeout(() => {
      const r = document.getElementById('revealBtn');
      if (r) r.onclick = () => { OOP.save('oop-rev-' + q.id, true); document.getElementById('ans').innerHTML = answerHTML(q); wireCopy(); };
      const d = document.getElementById('doneBtn');
      d.onclick = () => { done.has(q.id) ? done.delete(q.id) : done.add(q.id); OOP.save('oop-done', Array.from(done)); d.textContent = done.has(q.id) ? '✅ Done' : '☐ Mark as done'; updateProgress(); };
      if (tr) OOP.Tracer.mount(document.getElementById('trace'), tr);
    });
    const related = OOP.questions.filter(x => x !== q && x.sub[0] === q.sub[0]).slice(0, 8);
    return '<div class="page wide"><div class="crumbs"><a href="#/questions/' + q.topic + '">' + TOPIC_NAME[q.topic] + ' questions</a> › ' + esc(PAPERS[q.paper]) + ' · Q' + esc(q.qno) + '</div>' +
      '<div class="qhead"><h1>' + esc(q.title) + '</h1><div class="badges">' + badgesFor(q) +
      q.sub.map(s => '<span class="badge">' + esc(SUBTOPICS[s]) + '</span>').join('') +
      '<span class="badge">' + esc(PAPERS[q.paper]) + ' · Q' + esc(q.qno) + '</span>' +
      '<button class="btn small done-toggle" id="doneBtn">' + (done.has(q.id) ? '✅ Done' : '☐ Mark as done') + '</button></div></div>' +
      '<div class="qsec"><h2>📄 Question</h2><div class="prose">' + q.prompt + '</div>' + (q.given ? codeBlock(q.given) : '') + (q.givenOut ? '<p><b>Expected output given in the paper:</b></p>' + outBlock(q.givenOut) : '') + '</div>' +
      (q.traps && q.traps.length ? '<div class="qsec"><h2>⚠️ Traps in this question</h2><ul class="tips-list">' + q.traps.map(t => '<li class="callout trap">' + t + '</li>').join('') + '</ul></div>' : '') +
      '<div class="qsec"><h2>✅ Answer</h2><div id="ans" class="answer">' + (shown ? answerHTML(q) :
        '<div class="reveal"><p>Try it on paper first, then check.</p><button class="btn primary" id="revealBtn">Reveal answer</button></div>') + '</div></div>' +
      (tr ? '<div class="qsec"><h2>▶ Trace it step by step</h2><p class="muted" style="margin-top:0">' + (tr.intro || 'Step through the code and watch the stack, heap and console change.') + '</p><div id="trace"></div></div>' : '') +
      (q.tips && q.tips.length ? '<div class="qsec"><h2>💡 Tricks &amp; tips</h2><ul class="tips-list">' + q.tips.map(t => '<li class="callout tip">' + t + '</li>').join('') + '</ul></div>' : '') +
      (related.length ? '<div class="qsec"><h2>🔗 Similar questions</h2><div class="related">' + related.map(r => '<a class="btn small" href="#/q/' + r.id + '">' + r.paper + ' Q' + esc(r.qno) + ' · ' + esc(r.title) + '</a>').join('') + '</div></div>' : '') +
      '<div class="qnav">' + (prev ? '<a class="btn" href="#/q/' + prev.id + '">← ' + esc(prev.title) + '</a>' : '<span></span>') +
      (next ? '<a class="btn" href="#/q/' + next.id + '">' + esc(next.title) + ' →</a>' : '') + '</div></div>';
  }

  function practicePage() {
    const levels = [['class', '📦 Class & Object', 'The course practice sheet: write a class, then test it in main.'], ['basic', '🟢 Basic', 'Single loop over an array. These must be automatic.'], ['medium', '🟡 Medium', 'Two pointers, nested loops, sorting, 2D arrays.'], ['hard', '🔴 Hard', 'Classic interview-style array problems and arrays of objects.'], ['inheritance', '🧬 Inheritance', 'Course practice set: extends, super, constructor chaining, multilevel, final.'], ['polymorphism', '🎭 Polymorphism', 'Course practice set: overriding, overloading, upcasting, arrays of parent type.']];
    return '<div class="page"><h1>Practice: write the code</h1>' +
      '<p class="muted">The Class &amp; Object problems are the course practice sheet, solved. The array problems go from basic to hard, and their visualisers let <b>you change the input</b> and watch the loop run. Every solution was run through Java. ' +
      'Problems tagged <span class="badge">mid</span> came up in a past mid paper.</p>' +
      levels.map(([lv, name, d]) => {
        const ps = OOP.practice.filter(p => p.level === lv);
        if (!ps.length) return '';
        return '<div class="section-head"><h2>' + name + '</h2><span class="muted">' + ps.length + ' problems · ' + d + '</span></div><div class="qlist">' +
          ps.map((p, i) => expandItem(p, ({ class: 'C', inheritance: 'IN', polymorphism: 'PO', abstract: 'AB', interface: 'IF' }[lv] || lv[0].toUpperCase()) + (i + 1),
            (p.mid ? '<span class="badge">mid ' + esc(p.mid) + '</span>' : '') + (p.input ? '<span class="badge viz">▶ visualiser</span>' : ''))).join('') + '</div>';
      }).join('') + '</div>';
  }

  function absPracticePage() {
    const all = OOP.practice.filter(inAbs);
    const n = all.filter(p => done.has(p.id)).length;
    const tag = { abstract: 'AB', interface: 'IF', 'lm-ps7': 'P7-' };
    return '<div class="page"><h1>🧩 Abstract Class &amp; Interface: practice</h1>' +
      '<p class="muted">Write each one yourself, then open it to compare. Every solution was run through Java. Read the <a href="#/learn/abstract-interface">notes</a> first; real exam questions are under <a href="#/questions/abstract">past questions</a>. Done: <b>' + n + '</b> / ' + all.length + '.</p>' +
      ABS_LEVELS.map(([lv, name, d]) => {
        const ps = all.filter(p => p.level === lv);
        return '<div class="section-head"><h2>' + name + '</h2><span class="muted">' + ps.length + ' problems · ' + d + '</span></div><div class="qlist">' +
          ps.map((p, i) => expandItem(p, tag[lv] + (i + 1), (p.mid ? '<span class="badge">mid ' + esc(p.mid) + '</span>' : '') + (p.input ? '<span class="badge viz">▶ visualiser</span>' : ''))).join('') + '</div>';
      }).join('') + '</div>';
  }

  // A problem row that expands in place to show the full solution (no page change, no reveal button).
  function expandItem(p, num, badges) {
    return '<details class="card pitem" data-pid="' + p.id + '"><summary class="qitem"><span class="qnum">' + esc(num) + '</span><span><span class="ttl">' + esc(p.title) + '</span><br><span class="sub">' + esc(p.short || '') + '</span></span>' +
      '<span class="badges">' + badges + (done.has(p.id) ? '<span class="done-mark">✅</span>' : '') + '<span class="chev">▾</span></span></summary><div class="pbody"></div></details>';
  }
  function expandBody(p) {
    return '<div class="prose">' + p.prompt + '</div>' +
      (p.idea ? '<h3>🧠 Idea</h3><div class="prose">' + p.idea + '</div>' : '') +
      '<h3>✅ Solution</h3>' + solutionHTML(p) +
      (p.tips && p.tips.length ? '<h3>💡 Tips</h3><ul class="tips-list">' + p.tips.map(t => '<li class="callout tip">' + t + '</li>').join('') + '</ul>' : '') +
      '<div class="pfoot"><button class="btn small" data-done="' + p.id + '">' + (done.has(p.id) ? '✅ Done' : '☐ Mark as done') + '</button>' +
      (p.input ? '<a class="btn small primary" href="#/p/' + p.id + '">▶ Open the visualiser</a>' : '<a class="btn small" href="#/p/' + p.id + '">Open on its own page ↗</a>') + '</div>';
  }
  function wireExpand() {
    app.querySelectorAll('details.pitem').forEach(d => d.addEventListener('toggle', () => {
      if (!d.open) return;
      const body = d.querySelector('.pbody');
      if (!body.innerHTML) {
        const p = OOP.practice.find(x => x.id === d.dataset.pid);
        body.innerHTML = expandBody(p);
        wireCopy();
        const b = body.querySelector('[data-done]');
        b.onclick = () => {
          done.has(p.id) ? done.delete(p.id) : done.add(p.id);
          OOP.save('oop-done', Array.from(done));
          b.textContent = done.has(p.id) ? '✅ Done' : '☐ Mark as done';
          updateProgress();
        };
      }
    }));
    const target = location.hash.split('?open=')[1];
    if (target) { const d = app.querySelector('details[data-pid="' + target + '"]'); if (d) { d.open = true; d.scrollIntoView(); } }
  }

  function solutionHTML(p) {
    return codeBlock(p.full || p.code) +
      (p.stdin ? '<p style="margin-bottom:0"><b>Sample input</b> (typed by the user):</p><pre class="out sin">' + esc(p.stdin.replace(/^\n/, '')) + '</pre>' : '') +
      (p.output ? (p.stdin ? '<p style="margin-bottom:0"><b>Output for that input</b> (the typed input itself is not echoed):</p>' : '') + outBlock(p.output) : '') +
      (p.output == null && p.random ? '<p class="muted">Output is random (Math.random), so it changes every run.</p>' : '') +
      (p.explain ? '<h3>Why</h3><div class="prose">' + p.explain + '</div>' : '');
  }

  function labMidPage() {
    const all = OOP.practice.filter(p => p.level.startsWith('lm-') && !inAbs(p));
    const n = all.filter(p => done.has(p.id)).length;
    return '<div class="page"><h1>🧪 Lab Mid: practice</h1>' +
      '<p class="muted">Lab mid (21 December): <b>Classes 1, 2, 3, 4 and 6</b>. That is everything from CT1 plus encapsulation, inheritance, overriding, overloading, subclass polymorphism, typecasting and factory methods. The papers are one big multi-class design question (~25 marks). Click any problem to open its solution. Read the <a href="#/learn/lab-mid">Lab Mid notes</a> first. Done: <b>' + n + '</b> / ' + all.length + '.</p>' +
      LABMID_LEVELS.map(([lv, name, d]) => {
        const ps = all.filter(p => p.level === lv);
        return '<div class="section-head"><h2>' + name + '</h2><span class="muted">' + ps.length + ' · ' + d + '</span></div><div class="qlist">' +
          ps.map(p => expandItem(p, p.id.toUpperCase(), p.stdin ? '<span class="badge">Scanner</span>' : '')).join('') + '</div>';
      }).join('') + '</div>';
  }

  function labPage() {
    const all = OOP.practice.filter(p => p.level.startsWith('lab-'));
    const n = all.filter(p => done.has(p.id)).length;
    return '<div class="page"><h1>🧪 Lab CT 1: practice</h1>' +
      '<p class="muted">Lab topics from Classes 1–3: class/object/reference, default values, GC, static, blocks, constructors, final, arrays (1D, 2D, jagged, objects), for-each, Math, Scanner. Every solution was compiled and run with Java. Programs that use Scanner show the sample input they were tested with. ' +
      'Read the <a href="#/learn/lab-ct1">Lab CT 1 notes</a> first. Done: <b>' + n + '</b> / ' + all.length + '.</p>' +
      LAB_LEVELS.map(([lv, name, d]) => {
        const ps = all.filter(p => p.level === lv);
        return '<div class="section-head"><h2>' + name + '</h2><span class="muted">' + ps.length + ' · ' + d + '</span></div><div class="qlist">' +
          ps.map(p => expandItem(p, p.id.toUpperCase(), p.stdin ? '<span class="badge">Scanner</span>' : '')).join('') + '</div>';
      }).join('') + '</div>';
  }

  function practiceDetail(id) {
    const p = OOP.practice.find(x => x.id === id);
    if (!p) return notFound();
    const i = OOP.practice.indexOf(p);
    const prev = OOP.practice[i - 1], next = OOP.practice[i + 1];
    setTimeout(() => {
      if (p.input) OOP.Tracer.mount(document.getElementById('trace'), { code: p.code, input: p.input });
      const d = document.getElementById('doneBtn');
      d.onclick = () => { done.has(p.id) ? done.delete(p.id) : done.add(p.id); OOP.save('oop-done', Array.from(done)); d.textContent = done.has(p.id) ? '✅ Done' : '☐ Mark as done'; updateProgress(); };
      const r = document.getElementById('revealBtn');
      if (r) r.onclick = () => { OOP.save('oop-rev-' + p.id, true); document.getElementById('ans').innerHTML = solutionHTML(p); wireCopy(); };
    });
    const shown = true;   // practice solutions are always shown directly
    return '<div class="page wide"><div class="crumbs">' + (inAbs(p) ? '<a href="#/practice-abstract">Abstract Class &amp; Interface practice</a>' : p.level.startsWith('lab-') ? '<a href="#/lab">Lab CT 1</a>' : p.level.startsWith('lm-') ? '<a href="#/labmid">Lab Mid</a>' : '<a href="#/practice">Practice</a>') + ' › ' + LEVEL_NAME[p.level] + '</div>' +
      '<h1>' + esc(p.title) + '</h1><div class="badges"><span class="badge ' + (['basic', 'medium', 'hard'].includes(p.level) ? p.level : 'code') + '">' + LEVEL_NAME[p.level] + '</span>' + (p.mid ? '<span class="badge">asked in mid ' + esc(p.mid) + '</span>' : '') +
      (p.complexity ? '<span class="badge">' + esc(p.complexity) + '</span>' : '') +
      '<button class="btn small done-toggle" id="doneBtn">' + (done.has(p.id) ? '✅ Done' : '☐ Mark as done') + '</button></div>' +
      '<div class="qsec"><h2>📄 Problem</h2><div class="prose">' + p.prompt + '</div></div>' +
      '<div class="qsec"><h2>🧠 Idea</h2><div class="prose">' + p.idea + '</div></div>' +
      '<div class="qsec"><h2>✅ Full Java solution</h2><div id="ans">' + (shown ? solutionHTML(p) :
        '<div class="reveal"><p>Write it yourself first. Then compare.</p><button class="btn primary" id="revealBtn">Reveal solution</button></div>') + '</div></div>' +
      (p.input ? '<div class="qsec"><h2>▶ ' + (p.input.fields.length ? 'Visualise it (edit the input!)' : 'Trace main() step by step') + '</h2><div id="trace"></div></div>' : '') +
      (p.tips && p.tips.length ? '<div class="qsec"><h2>💡 Tricks &amp; tips</h2><ul class="tips-list">' + p.tips.map(t => '<li class="callout tip">' + t + '</li>').join('') + '</ul></div>' : '') +
      '<div class="qnav">' + (prev ? '<a class="btn" href="#/p/' + prev.id + '">← ' + esc(prev.title) + '</a>' : '<span></span>') +
      (next ? '<a class="btn" href="#/p/' + next.id + '">' + esc(next.title) + ' →</a>' : '') + '</div></div>';
  }

  function learnPage(id) {
    const pg = OOP.pages[id];
    if (!pg) return notFound();
    setTimeout(() => {
      app.querySelectorAll('[data-trace]').forEach(el => OOP.Tracer.mount(el, OOP.traces[el.dataset.trace]));
      app.querySelectorAll('[data-widget]').forEach(el => OOP.Widgets.mount(el));
      if (OOP.JM) OOP.JM.wireModule(app);
      app.querySelectorAll('[data-qlinks]').forEach(el => {
        const qs = sortQs(OOP.questions.filter(q => q.sub.includes(el.dataset.qlinks)));
        el.innerHTML = qs.length ? '<p style="margin-bottom:6px"><b>Practise this in past papers:</b></p><div class="related">' + qs.map(q => '<a class="btn small" href="#/q/' + q.id + '">' + q.paper + ' Q' + esc(q.qno) + ' · ' + esc(q.title) + '</a>').join('') + '</div>' : '';
      });
    });
    return '<div class="page wide"><div class="learn-wrap"><article class="prose">' + (/^jm-/.test(id) && OOP.JM ? OOP.JM.header(id) : '') + '<h1>' + pg.title + '</h1>' + pg.intro +
      pg.sections.map(s => '<h2 id="' + s.id + '">' + s.title + '</h2>' + s.html + (s.qlinks ? '<div data-qlinks="' + s.qlinks + '"></div>' : '')).join('') +
      '</article><nav class="toc"><b>On this page</b>' + pg.sections.map(s => '<a href="#/learn/' + id + '/' + s.id + '">' + s.title.replace(/<[^>]+>/g, '') + '</a>').join('') + '</nav></div></div>';
  }

  function cheatsheet() {
    const pg = OOP.pages.cheatsheet;
    setTimeout(() => app.querySelectorAll('[data-widget]').forEach(el => OOP.Widgets.mount(el)));
    return '<div class="page"><h1>⚡ Exam cheat-sheet</h1>' + pg.html + '</div>';
  }

  function searchPage(query) {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const hay = o => (o.title + ' ' + o.paper + ' ' + (PAPERS[o.paper] || '') + ' ' + (o.sub || []).map(s => SUBTOPICS[s]).join(' ') + ' ' + (o.prompt || '') + ' ' + (o.given || '') + ' ' + (o.tags || '') + ' ' + (o.short || '')).toLowerCase();
    const qs = sortQs(OOP.questions.filter(q => words.every(w => hay(q).includes(w))));
    const ps = OOP.practice.filter(p => words.every(w => hay(p).includes(w)));
    return '<div class="page"><h1>Search: “' + esc(query) + '”</h1>' +
      '<h2>Past questions (' + qs.length + ')</h2>' + (qs.length ? '<div class="qlist">' + qs.map(qItem).join('') + '</div>' : '<p class="muted">Nothing found.</p>') +
      '<h2>Practice problems (' + ps.length + ')</h2>' + (ps.length ? '<div class="qlist">' + ps.map(p => '<a class="card qitem" href="#/p/' + p.id + '"><span class="qnum">' + p.level + '</span><span class="ttl">' + esc(p.title) + '</span><span></span></a>').join('') + '</div>' : '<p class="muted">Nothing found.</p>') + '</div>';
  }

  function notFound() { return '<div class="page"><div class="empty"><h2>Page not found</h2><a class="btn" href="#/">Go home</a></div></div>'; }

  function wireCopy() {
    app.querySelectorAll('[data-copy]').forEach(b => {
      b.onclick = () => {
        const done = () => { b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1200); };
        if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, () => {}); else done();
      };
    });
  }

  function route() {
    const h = location.hash.replace(/^#\/?/, '');
    const [path, qs] = h.split('?');
    const parts = path.split('/').filter(Boolean);
    let html, nav = parts.slice(0, 2).join('/') || 'home', anchor = null;
    if (!parts.length) { html = home(); nav = 'home'; }
    else if (parts[0] === 'learn') { html = learnPage(parts[1]); anchor = parts[2]; if (/^jm-/.test(parts[1] || '')) nav = 'mastery'; }
    else if (parts[0] === 'questions') html = questionsPage(TOPIC_NAME[parts[1]] ? parts[1] : 'class');
    else if (parts[0] === 'q') { html = questionPage(parts[1]); const q = qById(parts[1]); nav = q ? 'questions/' + q.topic : ''; }
    else if (parts[0] === 'papers') { html = papersPage(); setTimeout(() => wireQExpand(app)); }
    else if (parts[0] === 'practice') { html = practicePage(); setTimeout(wireExpand); }
    else if (parts[0] === 'practice-abstract') { html = absPracticePage(); setTimeout(wireExpand); }
    else if (parts[0] === 'lab') { html = labPage(); setTimeout(wireExpand); }
    else if (parts[0] === 'labmid') { html = labMidPage(); setTimeout(wireExpand); }
    else if (parts[0] === 'p') { html = practiceDetail(parts[1]); const pp = OOP.practice.find(x => x.id === parts[1]); nav = pp && inAbs(pp) ? 'practice-abstract' : pp && pp.level.startsWith('lab-') ? 'lab' : pp && pp.level.startsWith('lm-') ? 'labmid' : 'practice'; }
    else if (parts[0] === 'cheatsheet') html = cheatsheet();
    else if (parts[0] === 'mastery') { html = OOP.JM.roadmapPage(); setTimeout(() => OOP.JM.wireRoadmap(app)); }
    else if (parts[0] === 'search') html = searchPage(decodeURIComponent((qs || '').replace(/^q=/, '')));
    else html = notFound();
    app.innerHTML = html;
    document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === nav));
    document.body.classList.remove('nav-open');
    wireCopy();
    if (anchor) setTimeout(() => { const el = document.getElementById(anchor); if (el) el.scrollIntoView(); }, 30);
    else window.scrollTo(0, 0);
    const t = app.querySelector('h1');
    document.title = (t && parts.length ? t.textContent + ' · ' : '') + 'OOP Mid Notes';
  }

  // ---------- chrome ----------
  document.getElementById('menuBtn').onclick = () => document.body.classList.toggle('nav-open');
  document.getElementById('scrim').onclick = () => document.body.classList.remove('nav-open');
  document.getElementById('themeBtn').onclick = () => {
    const cur = document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const nxt = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nxt);
    OOP.save('oop-theme', nxt);
    // re-render so tracer arrows pick up the new colours/layout
    route();
  };
  const search = document.getElementById('search');
  let st;
  search.addEventListener('input', () => {
    clearTimeout(st);
    st = setTimeout(() => {
      const v = search.value.trim();
      if (v) location.hash = '#/search?q=' + encodeURIComponent(v);
    }, 250);
  });
  window.addEventListener('hashchange', route);
  updateProgress();
  route();
})();

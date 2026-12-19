# OOP Mid Notes (CSE 1115)

Study site for the UIU CSE 1115 Object Oriented Programming mid-term, built from 24 past papers (Fall 2017 – Spring 2026).

**Live site:** https://meteorboyf.github.io/OOP_Notes/

## What's inside

- **Learn**: notes for every mid lecture: *Java basics* (L1–2), *Class & Object* (L3), *Arrays*, *Inheritance & Polymorphism* (L4, plus abstract classes and interfaces), with exam traps, quizzes, visualiser demos and widgets.
- **Past mid questions**: every question from the papers, by topic (Class & Object, Arrays, Inheritance & Polymorphism), with full answers, explanations, tricks and traps. Filter by topic or type, or browse by paper.
- **Step-by-step visualiser**: steps through the code showing the stack, the heap, static variables, reference arrows, garbage-collectable objects and console output.
- **Practice problems**: the course practice sheets solved: Class & Object (with traces), Inheritance, Polymorphism, Abstract Class, Interface, plus 32 array problems (basic → medium → hard) whose visualisers run on input you type.
- **Exam cheat-sheet**: every trap that has appeared in a paper, on one page.
- **Lab Mid (CSE 1116, Classes 1–4 and 6)**: a syllabus map and 2-day plan; write-a-program problems for every topic of every class (22 problems); Class 6 notes (subclass polymorphism, typecasting, factory methods) with a visualiser and the Class 6 code; a second mock that uses every class. Also topic-wise notes for Labs 4–5 (encapsulation, inheritance and super, overriding, overloading, abstract classes, polymorphic arrays, objects holding arrays of objects) with a visualiser and the exam template; the Set A, Set B and Summer 2025 lab mid papers solved, a mock lab mid, 8 predict-the-output drills, the Class 4 code and Problem Sets 05–07 solved.
- **Lab CT 1 (CSE 1116)**: topic-wise notes for Lab Classes 1–3 with the instructor's code, both previous CT1 papers solved, 4 mock CTs, 12 predict-the-output drills and Problem Sets 01–04 solved (Scanner programs tested with sample input).

## Verified answers

Every "write the output" answer and every practice solution is compiled and run with real Java:

```bash
./verify/run.sh               # compile + run all programs in verify/, record what Java prints
node verify/check-traces.js   # check answers == Java output, and every visualiser replays to that output
```

CI runs both before each deploy.

## Project layout

```
index.html            app shell
css/style.css         styles (light + dark)
js/core.js            registries, Java highlighter, helpers
js/tracer.js          the memory visualiser engine
js/widgets.js         quizzes, + evaluator, jagged array builder
js/app.js             hash router and page rendering
js/data/*.js          content: concepts, questions, practice problems
verify/               Java programs used to verify answers
```

No build step: open `index.html` through any static server (e.g. `python3 -m http.server`).

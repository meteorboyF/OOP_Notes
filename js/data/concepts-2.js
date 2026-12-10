// Learn pages from the rest of the mid lectures: Java basics (L1–2), recursion & varargs (L3),
// Inheritance & Polymorphism (L4) plus abstract classes and interfaces (asked in every recent mid).
(function () {
  const { code, T, page, highlight } = OOP;
  const S = (l, n, ...o) => ({ l, n, o });
  const Qz = OOP.Widgets.quizzes;
  const c = src => highlight(src);
  const badge = (t, kind) => '<span class="badge" style="background:var(--' + (kind || 'info') + '-soft);color:var(--' + (kind || 'info') + ');border-color:transparent">' + t + '</span> ';
  const L = n => badge('📘 Lecture ' + n);
  const PP = badge('📝 Past papers & practice sets', 'warn');

  // ------------------------------------------------------------------ demo traces
  T('demo-fact', {
    code: code`
public class MyMathLibrary {
    public static int factorial(int n) {
        if (n <= 0)
            return 1;                     // stop condition
        return n * factorial(n - 1);      // call itself
    }
    public static void main(String[] args) {
        System.out.println("Factorial of 4 is: " + factorial(4));
    }
}`,
    expect: 'Factorial of 4 is: 24',
    steps: [
      S('System.out.println("Factorial of 4 is: "', 'main calls factorial(4).', ['call', 'main()'], ['call', 'factorial(4)', { n: '4' }]),
      S('return n * factorial(n - 1);', 'n = 4 is not ≤ 0, so it needs factorial(3) first. A NEW frame is pushed; this one waits.', ['call', 'factorial(3)', { n: '3' }]),
      S('return n * factorial(n - 1);', 'Each call has its own n.', ['call', 'factorial(2)', { n: '2' }]),
      S('return n * factorial(n - 1);', '', ['call', 'factorial(1)', { n: '1' }]),
      S('return n * factorial(n - 1);', 'Four frames waiting now.', ['call', 'factorial(0)', { n: '0' }]),
      S('return 1;', '<b>Stop condition</b> reached: factorial(0) returns 1 without calling itself. Without it, frames would pile up until StackOverflowError.'),
      S('return n * factorial(n - 1);', 'Unwinding: factorial(1) = 1 × 1 = 1', ['ret'], ['v', 'result', '1']),
      S('return n * factorial(n - 1);', 'factorial(2) = 2 × 1 = 2', ['ret'], ['v', 'result', '2']),
      S('return n * factorial(n - 1);', 'factorial(3) = 3 × 2 = 6', ['ret'], ['v', 'result', '6']),
      S('return n * factorial(n - 1);', 'factorial(4) = 4 × 6 = 24', ['ret'], ['v', 'result', '24']),
      S('System.out.println("Factorial of 4 is: "', 'Back in main.', ['ret'], ['p', 'Factorial of 4 is: 24'])
    ]
  });

  T('demo-chain', {
    code: code`
class A {
    A() {
        System.out.println("Inside A's constructor.");
    }
}
class B extends A {
    B() {
        System.out.println("Inside B's constructor.");
    }
}
class C extends B {
    C() {
        System.out.println("Inside C's constructor.");
    }
}
public class CallingCons {
    public static void main(String[] args) {
        C c = new C();
    }
}`,
    expect: "Inside A's constructor.\nInside B's constructor.\nInside C's constructor.",
    steps: [
      S('C c = new C();', 'ONE object is created. It has room for everything A, B and C declare.', ['call', 'main()'], ['new', 'o', 'C', {}], ['call', 'C()', { this: '@o' }]),
      S('C() {', 'No super(...) written → the compiler inserts super(); as the first line.', ['call', 'B()', { this: '@o' }]),
      S('B() {', 'Again an invisible super();', ['call', 'A()', { this: '@o' }]),
      S('System.out.println("Inside A\'s constructor.");', 'The top of the hierarchy finishes first.', ['p', "Inside A's constructor."]),
      S('System.out.println("Inside B\'s constructor.");', '', ['ret'], ['p', "Inside B's constructor."]),
      S('System.out.println("Inside C\'s constructor.");', '', ['ret'], ['p', "Inside C's constructor."]),
      S('C c = new C();', 'Constructors run in hierarchy order: A, then B, then C.', ['ret'], ['v', 'c', '@o'])
    ]
  });

  T('demo-poly', {
    code: code`
class Animal {
    void eat() { System.out.println("Animal eats"); }
    void sleep() { System.out.println("Animal sleeps"); }
}
class Bird extends Animal {
    void fly() { System.out.println("Bird flies"); }
}
class Horse extends Animal {
    void sleep() { System.out.println("Horse sleeps standing"); }
}
public class TestPolymorphism {
    public static void main(String[] args) {
        Animal a = new Bird();
        a.sleep();
        Animal h = new Horse();
        h.sleep();
        if (a instanceof Bird)
            ((Bird) a).fly();
        System.out.println(h instanceof Bird);
    }
}`,
    expect: 'Animal sleeps\nHorse sleeps standing\nBird flies\nfalse',
    steps: [
      S('Animal a = new Bird();', 'A parent reference holding a child object: <b>subclass polymorphism</b>.', ['call', 'main()'], ['new', 'b', 'Bird', {}], ['v', 'a', '@b']),
      S('a.sleep();', 'Compile time: does Animal have sleep()? Yes ✓. Run time: the object is a Bird, which doesn’t override sleep() → Animal’s version.', ['p', 'Animal sleeps']),
      S('Animal h = new Horse();', '', ['new', 'h', 'Horse', {}], ['v', 'h', '@h']),
      S('h.sleep();', 'Run time: the object is a Horse, which overrides sleep() → Horse’s version (dynamic binding).', ['p', 'Horse sleeps standing']),
      S('if (a instanceof Bird)', '<code>a.fly()</code> would NOT compile (Animal has no fly()). Check the real type first…'),
      S('((Bird) a).fly();', '…then downcast. Safe, because the object really is a Bird.', ['p', 'Bird flies']),
      S('System.out.println(h instanceof Bird);', 'A Horse is not a Bird. Casting it with (Bird) h would throw ClassCastException.', ['p', 'false'])
    ]
  });

  T('demo-hide', {
    code: code`
class Parent {
    String name;
    void message() { System.out.println("Welcome to Parent class."); }
}
class Child extends Parent {
    String name;                 // hides Parent's name
    Child(String a, String b) {
        super.name = a;
        name = b;
    }
    void show() {
        System.out.println("superclass's name: " + super.name + "; subclass's name: " + name);
    }
    void message() { System.out.println("Welcome to Child class."); }
    void display() {
        message();
        super.message();
    }
}
public class TestSuper {
    public static void main(String[] args) {
        Child s = new Child("Parent", "Child");
        s.show();
        s.display();
    }
}`,
    expect: "superclass's name: Parent; subclass's name: Child\nWelcome to Child class.\nWelcome to Parent class.",
    steps: [
      S('Child s = new Child("Parent", "Child");', 'The Child object holds TWO name fields: one from Parent, one from Child.', ['call', 'main()'], ['new', 'o', 'Child', { 'Parent.name': 'null', 'Child.name': 'null' }], ['call', 'Child(String a, String b)', { this: '@o', a: '"Parent"', b: '"Child"' }]),
      S('super.name = a;', '<code>super.name</code> = the parent’s field', ['f', 'o', 'Parent.name', '"Parent"']),
      S('name = b;', 'Plain <code>name</code> = the child’s own field', ['f', 'o', 'Child.name', '"Child"']),
      S('s.show();', '', ['ret'], ['v', 's', '@o'], ['p', "superclass's name: Parent; subclass's name: Child"]),
      S('message();@2', 'Inside display(): plain message() → the Child override', ['call', 'display()', { this: '@o' }], ['p', 'Welcome to Child class.']),
      S('super.message();', 'super.message() → the Parent version', ['p', 'Welcome to Parent class.'])
    ]
  });

  // ------------------------------------------------------------------ quizzes
  Qz.j1 = { q: '<p>Which line is a compile error?</p>' + c('byte b = 5;\nint a = b;\nfloat f = 1.2f;\na = f;'), opts: ['<code>int a = b;</code>', '<code>float f = 1.2f;</code>', '<code>a = f;</code>', 'None'], ans: 2, why: '<p>float → int can lose information, so it needs an explicit cast: <code>a = (int) f;</code>. byte → int is a safe <b>widening</b> conversion and happens automatically.</p>' };
  Qz.j2 = { q: '<p>Which is a valid Java identifier?</p>', opts: ['<code>2ndPlace</code>', '<code>my-var</code>', '<code>$total_1</code>', '<code>class</code>'], ans: 2, why: '<p>Identifiers may use letters, digits, <code>_</code> and <code>$</code>, must not start with a digit, and can’t be a keyword.</p>' };
  Qz.j3 = { q: '<p>Which compiles?</p>', opts: ['<code>int[] a; a = {1, 2, 3};</code>', '<code>int[] a; a = new int[]{1, 2, 3};</code>', '<code>int a[3] = {1, 2, 3};</code>', '<code>int[][] m = new int[][3];</code>'], ans: 1, why: '<p>The short <code>{…}</code> form works only in a declaration. After that you need <code>new int[]{…}</code>. The size never goes inside the brackets of the type, and in 2D the <b>first</b> size is required.</p>' };
  Qz.o1 = { q: '<p>Parent has only <code>Parent(int x)</code>. Child writes <code>Child() { System.out.println("hi"); }</code>. What happens?</p>', opts: ['Prints hi', 'Calls Parent(0) automatically', 'Compile error', 'Runtime error'], ans: 2, why: '<p>The compiler inserts <code>super();</code>, but there is no Parent(). Fix: <code>Child() { super(5); … }</code>.</p>' };
  Qz.o2 = { q: '<p><code>Animal a = new Dog();</code> Dog overrides <code>sound()</code> and adds <code>fetch()</code>. Which line fails to compile?</p>', opts: ['<code>a.sound();</code>', '<code>a.fetch();</code>', '<code>((Dog) a).fetch();</code>', 'None'], ans: 1, why: '<p>The <b>reference</b> type decides what you may call: Animal has no fetch(). The <b>object</b> decides which sound() runs: Dog’s.</p>' };
  Qz.o3 = { q: '<p>Which of these is <b>not</b> a legal override of <code>public int area()</code>?</p>', opts: ['<code>public int area()</code>', '<code>protected int area()</code>', '<code>@Override public int area()</code>', 'all three are legal'], ans: 1, why: '<p>An override may keep or <b>widen</b> access, never reduce it. public → protected is narrower.</p>' };
  Qz.o4 = { q: '<p>Which statement is true?</p>', opts: ['An abstract class must have an abstract method', 'You can write <code>new AbstractClassName()</code>', 'An abstract class can have a constructor', 'An interface can have instance variables'], ans: 2, why: '<p>Abstract classes can have constructors (run via <code>super(...)</code>), fields and concrete methods. Interfaces only have constants (<code>public static final</code>).</p>' };

  // ------------------------------------------------------------------ Java basics page (Lectures 1–2)
  page('java-basics', {
    title: '☕ Java basics',
    intro: '<p class="muted">Lectures 1 and 2: where OOP comes from, how Java runs, and the language basics you need before classes.</p>',
    sections: [
      {
        id: 'evolution', title: 'From machine code to OOP',
        html: `<p>${L(1)}A computer only understands 0s and 1s. Languages evolved to hide that:</p>
<div class="table-wrap"><table><tr><th>Level</th><th>What you write</th><th>Translated by</th></tr>
<tr><td>Machine language</td><td>binary instructions</td><td>nothing</td></tr>
<tr><td>Assembly</td><td>short codes (MOV, ADD)</td><td>assembler</td></tr>
<tr><td>High-level</td><td>English-like code</td><td>compiler</td></tr></table></div>
<p>High-level languages come in three styles:</p>
<ul><li><b>Non-structured</b>: sequential code with GOTO → “spaghetti code” (COBOL, BASIC, FORTRAN).</li>
<li><b>Structured / procedural</b>: code split into functions/subroutines (C, Pascal). Data and functions are <b>separate</b>.</li>
<li><b>Object-oriented</b>: code organised around <b>objects</b> (data + behaviour together) rather than actions and logic (Java, C++, C#).</li></ul>`
      },
      {
        id: 'java', title: 'Java’s characteristics and how it runs',
        html: `<p>${L(1)}Java gets its syntax from C and many OOP ideas from C++.</p>
<ul><li>C-style syntax, types and control structures.</li>
<li><b>“Pure” OO</b>: no standalone functions; every line of code lives inside a class.</li>
<li><b>No explicit pointers</b>: Java uses <b>references</b>.</li>
<li><b>Garbage collection</b>: no manual free/delete.</li>
<li><b>Strongly typed</b>: every variable has a fixed type, checked by the compiler.</li>
<li>Compiled to <b>bytecode</b>, which the <b>JVM</b> (Java Virtual Machine) executes. Each platform has its own JVM, so the same .class file runs everywhere: <b>“write once, run anywhere”</b>. This is also what makes Java secure.</li></ul>
${c(`HelloWorld.java  --javac-->  HelloWorld.class (bytecode)  --java (JVM)-->  runs on any OS

> javac HelloWorld.java      // compile
> java HelloWorld            // run (no .class extension)`)}
<p>IDEs (Eclipse, NetBeans, IntelliJ IDEA) do the create–compile–debug–run cycle for you.</p>`
      },
      {
        id: 'naming', title: 'File rules, naming conventions, identifiers',
        html: `<p>${L(1)}<b>Source file rules:</b> a file ends in <code>.java</code>, holds at most <b>one public class</b>, and is named after that public class (<code>HelloWorld.java</code> for <code>public class HelloWorld</code>).</p>
<div class="table-wrap"><table><tr><th>What</th><th>Convention</th><th>Examples</th></tr>
<tr><td>Class</td><td>TitleCase</td><td><code>HelloWorld</code>, <code>StudentMark</code></td></tr>
<tr><td>Variable / method</td><td>camelCase (lowercase first)</td><td><code>studentName</code>, <code>getBalance()</code></td></tr>
<tr><td>Constant</td><td>ALL_CAPS with underscores</td><td><code>MAX_SPEED</code></td></tr></table></div>
<p><b>Identifier rules</b> (breaking these is a compile error; conventions are only style):</p>
<ul><li>Letters, digits, <code>_</code> and <code>$</code> only; <b>can’t start with a digit</b>.</li><li>Case-sensitive (<code>r1</code> ≠ <code>R1</code>), no length limit.</li><li>Can’t be a keyword (<code>class</code>, <code>int</code>…), but can contain one (<code>classRoom</code>).</li></ul>
<div data-widget="quiz" data-id="j2"></div>`
      },
      {
        id: 'types', title: 'Data types and casting',
        html: `<p>${L(2)}Two families: <b>primitive</b> types (the value itself) and <b>reference</b> types (String, arrays, every class: an arrow to an object).</p>
<div class="table-wrap"><table><tr><th>Category</th><th>Type</th><th>Size</th><th>Note</th></tr>
<tr><td>Logical</td><td>boolean</td><td>–</td><td>only true/false (not 0/1 as in C)</td></tr>
<tr><td>Textual</td><td>char</td><td>16 bits</td><td>Unicode, not 1-byte ASCII</td></tr>
<tr><td rowspan="4">Integral</td><td>byte</td><td>8 bits</td><td></td></tr><tr><td>short</td><td>16 bits</td><td></td></tr><tr><td>int</td><td>32 bits</td><td>default for whole-number literals</td></tr><tr><td>long</td><td>64 bits</td><td>literal: <code>10L</code></td></tr>
<tr><td rowspan="2">Floating point</td><td>float</td><td>32 bits</td><td>literal needs <code>f</code>: <code>1.2f</code></td></tr><tr><td>double</td><td>64 bits</td><td>default for decimal literals</td></tr></table></div>
<p><b>Casting</b> converts between types:</p>
${c(`byte b = 5;
int a = b;        // OK: automatic widening (small → big)
byte c = a;       // ✗ compile error: int → byte may lose data
c = (byte) a;     // OK: explicit cast
float f = 1.2f;
a = f;            // ✗ compile error
a = (int) f;      // OK: a = 1 (the decimal part is dropped)
f = a;            // OK: int → float widens automatically`)}
<div data-widget="quiz" data-id="j1"></div>
<p><b>Operators:</b> <code>= + - * / % == != &lt; &lt;= &gt; &gt;= &amp;&amp; || ++ -- &lt;&lt; &gt;&gt;</code>. Remember int / int = int (<code>7 / 2</code> is 3).</p>`
      },
      {
        id: 'arrays', title: 'Arrays (Java vs C)',
        html: `<p>${L(2)}Differences from C/C++ arrays: Java arrays are <b>references</b> (objects on the heap), they <b>know their size</b> (<code>.length</code>), their elements are <b>initialised</b> to default values, and multidimensional arrays <b>need not be rectangular</b>.</p>
${c(`int[] a = new int[10];          // declare + allocate (all 0)
int[] b = {1, 2, 3, 4, 5};      // initialise during declaration
int[] c;
c = new int[]{1, 2, 3};         // after declaration you need "new int[]"
c = {1, 2, 3};                  // ✗ compile error

double[] d = new double[10];
d = new double[2];              // d now refers to a new array; the old one is garbage

int[][] twoD = new int[4][];    // only the first size is required
twoD[0] = new int[1];           // rows can have different lengths`)}
<div data-widget="quiz" data-id="j3"></div>
<p>Full details, visualisers and practice: <a href="#/learn/arrays">Arrays chapter</a>.</p>`
      },
      {
        id: 'control', title: 'Control statements, for-each, break & continue',
        html: `<p>${L(2)}Same as C: <code>if/else</code>, <code>switch</code>, <code>for</code>, <code>while</code>, <code>do-while</code>. Java adds the <b>enhanced for / for-each</b> loop, which walks an array from the first to the last element and avoids boundary errors:</p>
${c(`int nums[] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
int sum = 0;
for (int x : nums)
    sum += x;`)}
<p><b>break</b> exits the innermost loop or switch. A <b>labeled break</b> exits an outer loop:</p>
${c(`Outer:
for (int row = 0; row < 5; row++) {
    System.out.println("Outer loop: " + row);
    for (int column = 0; column < 4; column++) {
        System.out.println(column);
        if ((row + column) % 2 == 0) {
            System.out.println("Break");
            break Outer;          // leaves BOTH loops
        }
    }
}
// Output: Outer loop: 0 / 0 / Break   (only once)
// Without the label, "break;" would only leave the inner loop, and every row would print.`)}
<p><b>continue</b> skips the rest of the current iteration and goes to the loop condition:</p>
${c(`for (int i = 0; i < 10; i++) {
    System.out.print(i + " ");
    if (i % 2 == 0) continue;     // even: skip the newline
    System.out.println("");
}
// Output:
// 0 1
// 2 3
// 4 5
// 6 7
// 8 9`)}`
      }
    ]
  });

  // ------------------------------------------------------------------ Class & Object page: rest of Lecture 3
  const co = OOP.pages['class-object'];
  const refs = co.sections.find(s => s.id === 'references');
  refs.html = `<p>${L(3)}Two ways languages pass arguments:</p><ul><li><b>Pass by reference</b> (C++ <code>int&amp;</code>, PHP): the method gets the caller’s actual variable, so a swap really swaps.</li><li><b>Pass by value</b>: the method gets a <b>copy</b>, so the original never changes. <b>Java always passes by value.</b></li></ul>
${c(`static void swapThemByVal(int num1, int num2) {   // the lecture's example
    int temp = num1;
    num1 = num2;
    num2 = temp;            // only the copies are swapped
}
// main: a = 10, b = 20 → after the call still a-10:b-20`)}
<p>With objects, the copy is a copy of the <b>reference</b>, so “the effect is like pass-by-reference” for changes made <i>through</i> it (<code>test.score = newScore</code>), but never for re-assigning it.</p>` + refs.html;
  const gc = co.sections.find(s => s.id === 'gc');
  gc.html += `<p>${L(3)}The lecture’s three scenarios: <b>#1</b> <code>accountR = accountK;</code> (Rashid’s object lost) · <b>#2</b> <code>accountR = null;</code> · <b>#3</b> <code>updateScore(new Test("CT1", 10), 15.0f);</code> (the object dies when the method returns). GC runs whenever the JVM decides, so you only make objects <i>eligible</i>.</p>`;
  const pk = co.sections.find(s => s.id === 'access');
  pk.html += `<p>${L(3)}<b>Full name</b> of a class = package + class name, e.g. <code>Pack1.Pack2.Class1</code>. Two classes in the same package can’t share a name; in different packages they can. You can use the full name instead of importing: <code>uiu.cse.Test t = new uiu.cse.Test();</code>. <code>java.lang.*</code> (String, Math, System…) is imported automatically. A top-level (outer) class can only be <code>public</code> or default.</p>
<p><b>Why packages:</b> (1) organise a large project, (2) prevent name collisions, (3) security: package-private classes and members are hidden from other packages.</p>`;
  co.sections.splice(co.sections.findIndex(s => s.id === 'playbook') >>> 0, 0,
    {
      id: 'recursion', title: 'Recursion',
      html: `<p>${L(3)}A method that <b>calls itself</b>. Every recursion needs two parts: a <b>stop condition</b> (base case) and a <b>self-call</b> on a smaller problem. Each call gets its own stack frame with its own variables. Recursion is expensive (one frame per call), so avoid it when a loop is simpler.</p>
<div data-trace="demo-fact"></div>
${c(`static int fib(int n) {             // Fibonacci: 0 1 1 2 3 5 8 ...
    if (n <= 1) return n;           // stop condition
    return fib(n - 1) + fib(n - 2); // two self-calls
}`)}
<div class="callout trap"><b class="t">Trap</b>No stop condition (or one that is never reached) → infinite calls → <code>StackOverflowError</code>.</div>`
    },
    {
      id: 'varargs', title: 'Variable arguments (varargs)',
      html: `<p>${L(3)}Old way: pass an array. Since Java 5, a <b>varargs</b> parameter <code>type... name</code> accepts any number of arguments (including zero) and is used <b>as an array</b> inside the method.</p>
${c(`static void vaTest(int... v) {
    System.out.print("Number of args: " + v.length + " Contents: ");
    for (int x : v) System.out.print(x + " ");
    System.out.println();
}
vaTest(10);        // Number of args: 1 Contents: 10
vaTest(1, 2, 3);   // Number of args: 3 Contents: 1 2 3
vaTest();          // Number of args: 0 Contents:`)}
<ul><li>Normal parameters may come first: <code>int doIt(int a, int b, double c, int... vals)</code> ✅</li>
<li>The vararg must be the <b>last</b> parameter: <code>int doIt(int... vals, boolean stop)</code> ❌</li>
<li>At most <b>one</b> vararg per method: <code>int doIt(int... a, double... b)</code> ❌</li></ul>`
    }
  );

  // ------------------------------------------------------------------ cheat-sheet additions
  OOP.pages.cheatsheet.html = OOP.pages.cheatsheet.html.replace('<h2>Try the + evaluator</h2>',
    `<h2>🧬 Inheritance &amp; Polymorphism</h2><div class="grid cols-2">
<div class="card"><h3 style="margin-top:0">🏗️ Constructors in a hierarchy</h3><ul>
<li>parent constructor runs first, all the way to the top</li>
<li>no <code>super(...)</code> written ⇒ hidden <code>super();</code> (needs a no-arg parent constructor)</li>
<li><code>super(...)</code> / <code>this(...)</code> must be the first line, so only one of them</li>
<li><code>C(String msg)</code> with no super(msg) calls the parent’s <b>no-arg</b> constructor</li></ul></div>
<div class="card"><h3 style="margin-top:0">🎭 Which method runs?</h3><ul>
<li>may I call it? → the <b>reference</b> type (compile time)</li>
<li>which version runs? → the <b>object</b> type (run time)</li>
<li>overloads chosen by argument types at compile time</li>
<li>static methods &amp; fields: by reference type (hidden, not overridden)</li>
<li>child-only method through a parent reference ⇒ cast: <code>((Child) p).m()</code></li></ul></div>
<div class="card"><h3 style="margin-top:0">🧩 Abstract &amp; interface</h3><ul>
<li>no <code>new</code> on an abstract class or interface</li>
<li>abstract method ⇒ abstract class; abstract class may have 0 abstract methods</li>
<li>abstract classes have constructors, fields, concrete methods</li>
<li>interface fields = constants; methods public ⇒ implement as <code>public</code></li>
<li>extends one class, implements many interfaces</li></ul></div>
<div class="card"><h3 style="margin-top:0">🔒 Override rules</h3><ul>
<li>same name, parameters and return type</li>
<li>access same or wider (never narrower)</li>
<li>no overriding final / static / private</li>
<li><code>@Override</code>, not <code>@override</code></li>
<li>wrong downcast ⇒ ClassCastException (runtime); guard with <code>instanceof</code></li></ul></div>
</div>
<h2>Try the + evaluator</h2>`);
})();

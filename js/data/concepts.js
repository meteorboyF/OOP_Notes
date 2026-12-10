// Concept pages (Learn), the cheat-sheet, demo traces and quizzes.
(function () {
  const { code, T, page, highlight } = OOP;
  const S = (l, n, ...o) => ({ l, n, o });
  const Qz = OOP.Widgets.quizzes;
  const c = (src) => highlight(src); // inline code listing

  // ------------------------------------------------------------------ demo traces
  T('demo-ref', {
    code: code`
class Student {
    String name;
    double cgpa;
    Student(String name, double cgpa) {
        this.name = name;
        this.cgpa = cgpa;
    }
}
public class Main {
    public static void main(String[] args) {
        Student s1 = new Student("Sam", 3.5);
        Student s2 = new Student("Rina", 3.9);
        Student s3 = s1;
        s3.cgpa = 4.0;
        System.out.println(s1.cgpa);
        s1 = null;
        s2 = s3;
    }
}`,
    expect: '4.0',
    steps: [
      S('public static void main', 'Every method call gets a frame on the stack. Local variables live there.', ['call', 'main()']),
      S('Student s1 = new Student("Sam", 3.5);', '<code>new</code> creates an <b>object</b> on the heap and runs the constructor. <code>s1</code> is a <b>reference</b>: it holds the arrow, not the object.', ['new', 'a', 'Student', { name: '"Sam"', cgpa: '3.5' }], ['v', 's1', '@a']),
      S('Student s2 = new Student("Rina", 3.9);', 'One class, now two objects.', ['new', 'b', 'Student', { name: '"Rina"', cgpa: '3.9' }], ['v', 's2', '@b']),
      S('Student s3 = s1;', 'Assignment copies the ARROW. Still two objects, now three references.', ['v', 's3', '@a']),
      S('s3.cgpa = 4.0;', 'Following s3’s arrow changes object #1, which is also what s1 sees.', ['f', 'a', 'cgpa', '4.0']),
      S('System.out.println(s1.cgpa);', '', ['p', '4.0']),
      S('s1 = null;', 'Object #1 is still reachable through s3 → NOT garbage.', ['v', 's1', 'null']),
      S('s2 = s3;', 'Now nothing points to Rina → eligible for garbage collection.', ['v', 's2', '@a'])
    ]
  });

  T('demo-init', {
    code: code`
class Demo {
    static int count = 0;
    int x = 1;
    static {
        System.out.println("static block, count = " + count);
    }
    {
        x = x + 10;
        System.out.println("instance block, x = " + x);
    }
    Demo() {
        this(5);
        System.out.println("Demo(), x = " + x);
    }
    Demo(int v) {
        x = x + v;
        count++;
        System.out.println("Demo(int), x = " + x);
    }
}
public class Main {
    public static void main(String[] args) {
        System.out.println("main starts");
        Demo d = new Demo();
        Demo e = new Demo(100);
    }
}`,
    expect: 'main starts\nstatic block, count = 0\ninstance block, x = 11\nDemo(int), x = 16\nDemo(), x = 16\ninstance block, x = 11\nDemo(int), x = 111',
    steps: [
      S('System.out.println("main starts");', 'Main is loaded and main runs. Demo is not loaded yet; nothing has used it.', ['call', 'main()'], ['p', 'main starts']),
      S('static int count = 0;', '① First use of Demo → load the class: static fields and static blocks, top to bottom, ONCE.', ['s', 'Demo', 'count', '0']),
      S('System.out.println("static block', '', ['p', 'static block, count = 0']),
      S('Demo d = new Demo();', '② Allocate the object with default values (x = 0).', ['new', 'd', 'Demo', { x: '0' }], ['call', 'Demo()', { this: '@d' }]),
      S('this(5);', '③ Demo() starts with this(5): jump to Demo(int) FIRST.', ['call', 'Demo(int v)', { this: '@d', v: '5' }]),
      S('int x = 1;', '④ Demo(int) has no this(), so field initializers + instance blocks run now (top to bottom).', ['f', 'd', 'x', '1']),
      S('x = x + 10;', '', ['f', 'd', 'x', '11']),
      S('System.out.println("instance block', '', ['p', 'instance block, x = 11']),
      S('x = x + v;', '⑤ Now the body of Demo(int).', ['f', 'd', 'x', '16']),
      S('count++;', '', ['s', 'Demo', 'count', '1']),
      S('System.out.println("Demo(int)', '', ['p', 'Demo(int), x = 16']),
      S('System.out.println("Demo(), x = "', '⑥ Return to the rest of Demo().', ['ret'], ['p', 'Demo(), x = 16']),
      S('Demo d = new Demo();', '', ['ret'], ['v', 'd', '@d']),
      S('Demo e = new Demo(100);', 'Second object: NO static block this time.', ['new', 'e', 'Demo', { x: '0' }], ['call', 'Demo(int v)', { this: '@e', v: '100' }]),
      S('int x = 1;', '', ['f', 'e', 'x', '1']),
      S('x = x + 10;', '', ['f', 'e', 'x', '11']),
      S('System.out.println("instance block', '', ['p', 'instance block, x = 11']),
      S('x = x + v;', '', ['f', 'e', 'x', '111']),
      S('count++;', '', ['s', 'Demo', 'count', '2']),
      S('System.out.println("Demo(int)', '', ['p', 'Demo(int), x = 111']),
      S('Demo e = new Demo(100);', '', ['ret'], ['v', 'e', '@e'])
    ]
  });

  T('demo-pass', {
    code: code`
class Box {
    int v;
}
public class Main {
    static void change(int n, Box b) {
        n = 99;
        b.v = 99;
        b = new Box();
        b.v = -1;
    }
    public static void main(String[] args) {
        int n = 1;
        Box box = new Box();
        box.v = 1;
        change(n, box);
        System.out.println(n + " " + box.v);
    }
}`,
    expect: '1 99',
    steps: [
      S('int n = 1;', '', ['call', 'main()'], ['v', 'n', '1']),
      S('Box box = new Box();', '', ['new', 'b1', 'Box', { v: '0' }], ['v', 'box', '@b1']),
      S('box.v = 1;', '', ['f', 'b1', 'v', '1']),
      S('change(n, box);', 'Java copies the VALUES into the parameters: the number 1, and the arrow to Box #1.', ['call', 'change(int n, Box b)', { n: '1', b: '@b1' }]),
      S('n = 99;', 'Changes only the copy. main’s n is untouched.', ['v', 'n', '99']),
      S('b.v = 99;', 'Follows the copied arrow → changes the SAME object main sees. ✅ visible outside', ['f', 'b1', 'v', '99']),
      S('b = new Box();', 'Re-points the local copy only. main’s box still points to #1. ❌ not visible outside', ['new', 'b2', 'Box', { v: '0' }], ['v', 'b', '@b2']),
      S('b.v = -1;', 'Changes the new object, which main can’t see.', ['f', 'b2', 'v', '-1']),
      S('System.out.println(n + " " + box.v);', 'Back in main. The temporary Box #2 is garbage.', ['ret'], ['p', '1 99'])
    ]
  });

  T('demo-arr', {
    code: code`
public class Main {
    public static void main(String[] args) {
        int[] a = new int[4];
        a[1] = 7;
        int[] b = a;
        b[2] = 5;
        String[] names = new String[3];
        names[0] = "Ana";
        for (int x : a) {
            x = 100;
        }
        System.out.println(a[0] + " " + a[1] + " " + a[2] + " " + names[1]);
    }
}`,
    expect: '0 7 5 null',
    steps: [
      S('int[] a = new int[4];', 'An array is an OBJECT on the heap. Elements get default values: 0 for numbers.', ['call', 'main()'], ['arr', 'A', 'int', ['0', '0', '0', '0']], ['v', 'a', '@A']),
      S('a[1] = 7;', 'Indexes run from 0 to length − 1.', ['f', 'A', 1, '7']),
      S('int[] b = a;', 'Copies the reference: same array, two names.', ['v', 'b', '@A']),
      S('b[2] = 5;', 'Visible through a as well.', ['f', 'A', 2, '5']),
      S('String[] names = new String[3];', 'Arrays of objects start full of null.', ['arr', 'N', 'String', ['null', 'null', 'null']], ['v', 'names', '@N']),
      S('names[0] = "Ana";', '', ['f', 'N', 0, '"Ana"']),
      S('for (int x : a) {', 'for-each copies each element into x…', ['v', 'x', '0'], ['ptr', 'A', 'x', 0]),
      S('x = 100;', '…so changing x does NOT change the array.', ['v', 'x', '100']),
      S('for (int x : a) {', '(and so on for every element)', ['vd', 'x'], ['ptr', 'A', 'x', null]),
      S('System.out.println(a[0]', 'names[1] was never set → null', ['p', '0 7 5 null'])
    ]
  });

  // ------------------------------------------------------------------ quizzes
  Qz.q1 = { q: '<p>How many objects exist after this code?</p>' + c('Student a = new Student();\nStudent b = a;\nStudent c = b;\nStudent[] arr = new Student[5];'), opts: ['1', '2', '3', '8'], ans: 1, why: '<p>One Student (only one <code>new Student()</code>) plus one <b>array</b> object. <code>new Student[5]</code> creates the array with 5 null slots, not 5 students.</p>' };
  Qz.q2 = { q: '<p>A class has only <code>Car(String model)</code>. What happens with <code>new Car()</code>?</p>', opts: ['Works: Java adds a default constructor', 'Compile error', 'Runtime NullPointerException', 'model is set to null'], ans: 1, why: '<p>Java only adds the default no-arg constructor when you write <b>no</b> constructors at all.</p>' };
  Qz.q3 = { q: '<p>Where must <code>this(...)</code> appear inside a constructor?</p>', opts: ['Anywhere', 'The first statement', 'The last statement', 'Only in the no-arg constructor'], ans: 1, why: '<p>It must be the very first statement. That’s also why you can’t have both <code>this(...)</code> and <code>super(...)</code> in one constructor.</p>' };
  Qz.q4 = { q: '<p>Inside a <code>static</code> method you write <code>System.out.println(name);</code>, where <code>name</code> is an instance field. Result?</p>', opts: ['Prints null', 'Prints the last object’s name', 'Compile error', 'Prints ""'], ans: 2, why: '<p>A static method belongs to the class and has no <code>this</code>, so it can’t know <i>which</i> object’s name you mean. "Non-static variable cannot be referenced from a static context."</p>' };
  Qz.q5 = { q: '<p>What does this print?</p>' + c('System.out.println(1 + 2 + "3" + 4 + 5);'), opts: ['15', '3345', '12345', '339'], ans: 1, why: '<p>Left to right: 1 + 2 = 3 → 3 + "3" = "33" → "334" → "3345".</p>' };
  Qz.q6 = { q: '<p><code>final int[] a = {1, 2, 3};</code> Which line is a compile error?</p>', opts: ['a[0] = 10;', 'a = new int[3];', 'Both', 'Neither'], ans: 1, why: '<p><code>final</code> freezes the reference (the arrow), not the contents. You can change elements but not re-point a.</p>' };
  Qz.q7 = { q: '<p><code>int[][] m = new int[3][];</code> What is <code>m[1]</code>?</p>', opts: ['0', 'An empty array', 'null', 'Compile error'], ans: 2, why: '<p>Only the outer array (3 row references) exists. Each row is null until you write <code>m[1] = new int[k];</code>.</p>' };
  Qz.q8 = { q: '<p>Which two methods can be in the same class?</p>', opts: ['int f(int a) and double f(int b)', 'void f(int a, double b) and void f(double a, int b)', 'void f(int a) and void f(int b)', 'None of these'], ans: 1, why: '<p>Overloads must differ in parameter <b>types</b> (or count, or order). The return type and parameter names don’t count.</p>' };

  T('demo-bank', {
    code: code`
class BankAccount {
    public String name;
    public String id;
    public double balance;

    public void deposit(double amount) {
        balance = balance + amount;
    }
    public void withdraw(double amount) {
        if (amount < balance)
            balance -= amount;
    }
}
public class TestBankAccount {
    public static void main(String[] args) {
        BankAccount accountR = new BankAccount();
        BankAccount accountK = new BankAccount();
        accountR.name = "Rashid";
        accountR.balance = 1000;
        accountK.name = "Kashem";
        accountK.balance = 1000;
        accountK.deposit(2000);
        System.out.println("Kashem's balance: " + accountK.balance);
        System.out.println("Rashid's balance: " + accountR.balance);
    }
}`,
    expect: "Kashem's balance: 3000.0\nRashid's balance: 1000.0",
    steps: [
      S('BankAccount accountR = new BankAccount();', '<code>new</code> creates the object. No constructor was written, so the <b>default constructor</b> gives every field its default value (null / 0.0).', ['call', 'main()'], ['new', 'r', 'BankAccount', { name: 'null', id: 'null', balance: '0.0' }], ['v', 'accountR', '@r']),
      S('BankAccount accountK = new BankAccount();', 'A second object with its OWN copy of name, id and balance.', ['new', 'k', 'BankAccount', { name: 'null', id: 'null', balance: '0.0' }], ['v', 'accountK', '@k']),
      S('accountR.name = "Rashid";', 'The dot operator: <code>reference.field</code>.', ['f', 'r', 'name', '"Rashid"']),
      S('accountR.balance = 1000;', 'int 1000 is stored as double 1000.0', ['f', 'r', 'balance', '1000.0']),
      S('accountK.name = "Kashem";', '', ['f', 'k', 'name', '"Kashem"']),
      S('accountK.balance = 1000;', '', ['f', 'k', 'balance', '1000.0']),
      S('accountK.deposit(2000);', 'Calling a method through accountK → inside deposit, the fields belong to Kashem’s object.', ['call', 'deposit(double amount)', { this: '@k', amount: '2000.0' }]),
      S('balance = balance + amount;', 'Only Kashem’s balance changes.', ['f', 'k', 'balance', '3000.0']),
      S('System.out.println("Kashem', '', ['ret'], ['p', "Kashem's balance: 3000.0"]),
      S('System.out.println("Rashid', 'Rashid’s object was never touched by deposit.', ['p', "Rashid's balance: 1000.0"])
    ]
  });

  T('demo-scope', {
    code: code`
public class ScopeDemo {
    static int bonusPoints(int score) {
        int points = 0;
        for (int i = 1; i <= 3; i++) {
            int bonus = i * score;
            points += bonus;
        }
        // i and bonus do not exist here any more
        return points;
    }
    public static void main(String[] args) {
        int total = bonusPoints(10);
        System.out.println(total);
    }
}`,
    expect: '60',
    steps: [
      S('int total = bonusPoints(10);', 'Calling a method creates a new frame. Its parameters are local variables of that method.', ['call', 'main()'], ['call', 'bonusPoints(int score)', { score: '10' }]),
      S('int points = 0;', 'points: scope = the whole method (from this line down).', ['v', 'points', '0']),
      S('for (int i = 1; i <= 3; i++) {', 'i: scope = the for loop only.', ['v', 'i', '1']),
      S('int bonus = i * score;', 'bonus: scope = the loop body only. It is created fresh on every iteration.', ['v', 'bonus', '10']),
      S('points += bonus;', '', ['v', 'points', '10']),
      S('for (int i = 1; i <= 3; i++) {', 'End of the body → bonus dies. Next iteration.', ['vd', 'bonus'], ['v', 'i', '2']),
      S('int bonus = i * score;', 'A NEW bonus variable. Legal, because the old one is already dead.', ['v', 'bonus', '20']),
      S('points += bonus;', '', ['v', 'points', '30']),
      S('for (int i = 1; i <= 3; i++) {', '', ['vd', 'bonus'], ['v', 'i', '3']),
      S('int bonus = i * score;', '', ['v', 'bonus', '30']),
      S('points += bonus;', '', ['v', 'points', '60']),
      S('// i and bonus do not exist here any more', 'Loop finished: both i and bonus are out of scope. Using them here would be a compile error.', ['vd', 'bonus'], ['vd', 'i']),
      S('return points;', 'When the method returns, its whole frame (score, points) disappears.'),
      S('System.out.println(total);', '', ['ret'], ['v', 'total', '60'], ['p', '60'])
    ]
  });

  Qz.q9 = { q: '<p>Which of these is <b>not</b> a way to give a field its initial value?</p>', opts: ['Direct assignment: <code>double balance = 100.0;</code>', 'An instance initialization block <code>{ … }</code>', 'A constructor', 'A <code>return</code> statement in main'], ans: 3, why: '<p>Lecture 3 lists exactly three: direct assignment, instance initialization block, and constructor.</p>' };
  Qz.q10 = { q: '<p>Will this compile?</p>' + c('void f(double balance) {\n    float interest;\n    if (balance > 10000) {\n        float interest = 0.05f;\n    }\n}'), opts: ['Yes', 'No: interest is declared twice while the first one is still alive', 'No: float needs a cast', 'Yes, but it prints nothing'], ans: 1, why: '<p>Two local variables can share a name only after the first one is dead. Here the outer <code>interest</code> is still in scope inside the if block.</p>' };
  Qz.q11 = { q: '<p>What happens?</p>' + c('Student[] students = new Student[3];\nSystem.out.println(students[0].cgpa);'), opts: ['Prints 0.0', 'Prints null', 'NullPointerException at runtime', 'Compile error'], ans: 2, why: '<p><code>students[0]</code> is <code>null</code>, so no Student object exists. Using <code>.cgpa</code> on null throws <b>NullPointerException</b>. It compiles fine; it fails while running.</p>' };

  // ------------------------------------------------------------------ cheatsheet
  page('cheatsheet', {
    html: `<p class="muted">Every trap below has actually appeared in a past paper. Read this the night before the exam.</p>
<div class="grid cols-2">
<div class="card"><h3 style="margin-top:0">🔁 Initialization order</h3><ol>
<li>static fields + static blocks (top→bottom, once, on first use; main’s class first)</li>
<li><code>new</code> → defaults (0 / false / null)</li>
<li>follow <code>this(...)</code> to the constructor that doesn’t call this()</li>
<li>field initializers + instance blocks (top→bottom, once per object)</li>
<li>constructor bodies, innermost first, then back out</li></ol></div>
<div class="card"><h3 style="margin-top:0">🧭 References</h3><ul>
<li><code>a = b</code> copies the arrow, never the object</li>
<li>method params are copies: <code>p = new X()</code> ❌ outside; <code>p.f = 1</code> ✅ outside</li>
<li>swap two objects = swap their <b>fields</b></li>
<li>GC-eligible = no arrow from any live variable (stack, static, or a reachable object/array)</li>
<li><code>new X();</code> alone → garbage immediately</li></ul></div>
<div class="card"><h3 style="margin-top:0">📌 static</h3><ul>
<li>one copy per class; <code>obj.staticVar</code> is still that one copy</li>
<li>static method: no <code>this</code>, no instance fields</li>
<li><code>ClassName.method()</code> in main ⇒ method must be static</li>
<li>auto id: <code>static int next = 1001; id = next++;</code></li>
<li>static methods are hidden, chosen by declared type</li></ul></div>
<div class="card"><h3 style="margin-top:0">🏗️ Constructors</h3><ul>
<li>no return type; same name as class</li>
<li>write any constructor → the default one disappears</li>
<li><code>this(...)</code>/<code>super(...)</code> must be the first line</li>
<li><code>x = x</code> in a setter does nothing → <code>this.x = x</code></li>
<li>parameter named like a field shadows it (Sum, Currency, FirstClass)</li>
<li>parent has only a param constructor ⇒ child must call <code>super(args)</code></li></ul></div>
<div class="card"><h3 style="margin-top:0">🔒 Access / final</h3><ul>
<li>private &lt; default (package) &lt; protected &lt; public</li>
<li>other package ⇒ public class + import + public constructor/method</li>
<li>sub-package is a different package</li>
<li>final ref: can’t re-point, can modify the object</li>
<li>final method: no override. final class: no extends</li>
<li>final static: set at declaration or in a static block</li></ul></div>
<div class="card"><h3 style="margin-top:0">🖨️ Printing</h3><ul>
<li><code>"Sum: " + 2 + 3</code> → Sum: 23; <code>"Sum: " + (2+3)</code> → Sum: 5</li>
<li><code>'a' + 2</code> → 99</li>
<li>double prints <code>.0</code>: 5 → 5.0, 3.70 → 3.7</li>
<li><code>4 / 3</code> → 1 (int division); <code>4.0 / 3</code> → 1.333…</li>
<li><code>println(obj)</code> → toString(); null → "null"</li>
<li>copy expected strings exactly (typos and spacing included)</li></ul></div>
<div class="card"><h3 style="margin-top:0">🔢 Arrays</h3><ul>
<li><code>arr.length</code> (field) vs <code>str.length()</code> (method)</li>
<li>indexes 0 … length−1</li>
<li>for-each = read-only copies; needed when the question says "enhanced for"</li>
<li><code>new T[n]</code> for objects = n nulls</li>
<li>jagged: inner loop bound <code>a[i].length</code></li>
<li><code>int c[], x</code> → x is an int</li></ul></div>
<div class="card"><h3 style="margin-top:0">✍️ Exam technique</h3><ul>
<li>For output questions keep a variable table; write each printed line immediately</li>
<li>For "fix the error" list: <i>line → error → why → fix</i></li>
<li>If the paper’s expected output contradicts its description, follow the code you write, and add one line noting the mismatch</li>
<li>Getter/setter/constructor questions are free marks: practise until they take 2 minutes</li></ul></div>
</div>
<h2>Try the + evaluator</h2><div data-widget="concat"></div>`
  });
})();

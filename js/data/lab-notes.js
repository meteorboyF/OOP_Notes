// Lab CT 1 (CSE 1116, Classes 1–3): topic-wise notes built from the lab's own code, Lab-01 sheet and CT1 papers.
(function () {
  const { code, T, page, highlight } = OOP;
  const S = (l, n, ...o) => ({ l, n, o });
  const Qz = OOP.Widgets.quizzes;
  const c = src => highlight(src);
  const lab = n => '<span class="badge" style="background:var(--good-soft);color:var(--good);border-color:transparent">🧪 Lab class ' + n + '</span> ';
  const ct = '<span class="badge" style="background:var(--bad-soft);color:var(--bad);border-color:transparent">🎯 asked in CT1</span> ';

  // ------------------------------------------------------------------ traces from the lab code
  T('demo-lab-ref', {
    code: code`
class Student {
    float cgpa;
    int id;
    void PrintDetails(int marks) {
        System.out.println("ID: " + id + " CGPA: " + cgpa + " Marks: " + marks);
    }
}
public class Code2 {
    public static void main(String[] args) {
        Student s1;
        s1 = new Student();
        s1.id = 10;
        s1.cgpa = 3.5f;
        s1.PrintDetails(95);
        Student s2 = new Student();
        s2.id = 25;
        s2.cgpa = 3.78f;
        s2.PrintDetails(91);
        s1 = s2;
        s1.PrintDetails(100);
        s1.id = 50;
        System.out.println(s2.id);
    }
}`,
    expect: 'ID: 10 CGPA: 3.5 Marks: 95\nID: 25 CGPA: 3.78 Marks: 91\nID: 25 CGPA: 3.78 Marks: 100\n50',
    steps: [
      S('Student s1;', 'Only a <b>reference</b> exists. It points to nothing (null). Using s1.id now would be an error.', ['call', 'main()'], ['v', 's1', 'null']),
      S('s1 = new Student();', '<code>new</code> creates the object with default values (0, 0.0) and s1 now points to it.', ['new', 'a', 'Student', { cgpa: '0.0', id: '0' }], ['v', 's1', '@a']),
      S('s1.id = 10;', 'Dot operator: reference.attribute', ['f', 'a', 'id', '10']),
      S('s1.cgpa = 3.5f;', 'A float literal needs <code>f</code>.', ['f', 'a', 'cgpa', '3.5']),
      S('s1.PrintDetails(95);', 'marks = 95 is a parameter (exists only during this call).', ['call', 'PrintDetails(int marks)', { this: '@a', marks: '95' }], ['p', 'ID: 10 CGPA: 3.5 Marks: 95'], ['ret']),
      S('Student s2 = new Student();', '', ['new', 'b', 'Student', { cgpa: '0.0', id: '0' }], ['v', 's2', '@b']),
      S('s2.id = 25;', '', ['f', 'b', 'id', '25']),
      S('s2.cgpa = 3.78f;', '', ['f', 'b', 'cgpa', '3.78']),
      S('s2.PrintDetails(91);', '', ['p', 'ID: 25 CGPA: 3.78 Marks: 91']),
      S('s1 = s2;', '<b>One reference pointing to another:</b> s1 now points to s2’s object. Nothing points to the first object anymore, so it is garbage.', ['v', 's1', '@b']),
      S('s1.PrintDetails(100);', 'Same object as s2.', ['p', 'ID: 25 CGPA: 3.78 Marks: 100']),
      S('s1.id = 50;', 'Changing it through s1…', ['f', 'b', 'id', '50']),
      S('System.out.println(s2.id);', '…is visible through s2, because they are the same object.', ['p', '50'])
    ]
  });

  T('demo-lab-static', {
    code: code`
class Student {
    int id;
    float cgpa;
    static String uni = "UIU";
    void f1() {
        System.out.println("Normal Function");
    }
    static void f2() {
        System.out.println("Static Function");
        System.out.println("University: " + uni);
    }
    void Print() {
        System.out.println("ID: " + id + ", CGPA: " + cgpa + ", UNI: " + uni);
    }
}
public class Code1 {
    public static void main(String[] args) {
        System.out.println("University: " + Student.uni);
        Student.f2();
        Student s1 = new Student();
        s1.cgpa = 3.5f;
        s1.id = 10;
        s1.uni = "BUET";
        s1.f1();
        s1.f2();
        s1.Print();
        Student s2 = new Student();
        s2.Print();
        s2.f2();
    }
}`,
    expect: 'University: UIU\nStatic Function\nUniversity: UIU\nNormal Function\nStatic Function\nUniversity: BUET\nID: 10, CGPA: 3.5, UNI: BUET\nID: 0, CGPA: 0.0, UNI: BUET\nStatic Function\nUniversity: BUET',
    steps: [
      S('System.out.println("University: " + Student.uni);', 'First use of Student loads the class. The static variable is created ONCE, in the class, before any object exists. Access it with the class name.', ['call', 'main()'], ['s', 'Student', 'uni', '"UIU"'], ['p', 'University: UIU']),
      S('Student.f2();', 'Static method called with the class name: no object needed.', ['p', 'Static Function'], ['p', 'University: UIU']),
      S('Student s1 = new Student();', 'The object holds only the NON-static fields (id, cgpa). uni is not inside it.', ['new', 'a', 'Student', { id: '0', cgpa: '0.0' }], ['v', 's1', '@a']),
      S('s1.cgpa = 3.5f;', '', ['f', 'a', 'cgpa', '3.5']),
      S('s1.id = 10;', '', ['f', 'a', 'id', '10']),
      S('s1.uni = "BUET";', '⚠ Looks like s1’s own field, but uni is static, so this changes the ONE shared copy for everyone.', ['s', 'Student', 'uni', '"BUET"']),
      S('s1.f1();', '', ['p', 'Normal Function']),
      S('s1.f2();', 'A static method can be called through an object too (same method).', ['p', 'Static Function'], ['p', 'University: BUET']),
      S('s1.Print();', '', ['p', 'ID: 10, CGPA: 3.5, UNI: BUET']),
      S('Student s2 = new Student();', 'A brand-new object, but it shares the same static uni.', ['new', 'b', 'Student', { id: '0', cgpa: '0.0' }], ['v', 's2', '@b']),
      S('s2.Print();', 's2 never touched uni, yet it shows BUET.', ['p', 'ID: 0, CGPA: 0.0, UNI: BUET']),
      S('s2.f2();', '', ['p', 'Static Function'], ['p', 'University: BUET'])
    ]
  });

  T('demo-lab-blocks', {
    code: code`
class Animal {
    String name;
    int id;
    {
        System.out.println("Welcome to Animal Kingdom");
        name = "Animal";
    }
    static {
        System.out.println("Static Block");
    }
    void Print() {
        System.out.println("Name: " + name + ", ID: " + id);
    }
}
public class Code2 {
    public static void main(String[] args) {
        System.out.println("Inside Main");
        Animal a1 = new Animal();
        a1.Print();
        Animal a2 = new Animal();
        a2.Print();
        a2.name = "Cat";
        a2.id = 10;
        a2.Print();
    }
}`,
    expect: 'Inside Main\nStatic Block\nWelcome to Animal Kingdom\nName: Animal, ID: 0\nWelcome to Animal Kingdom\nName: Animal, ID: 0\nName: Cat, ID: 10',
    steps: [
      S('System.out.println("Inside Main");', 'main is in Code2, so Animal is not loaded yet. Its static block has NOT run.', ['call', 'main()'], ['p', 'Inside Main']),
      S('System.out.println("Static Block");', 'First use of Animal (the new below) → class loads → static block runs, ONCE for the whole program.', ['p', 'Static Block']),
      S('Animal a1 = new Animal();', 'Allocate the object with defaults…', ['new', 'a', 'Animal', { name: 'null', id: '0' }]),
      S('System.out.println("Welcome to Animal Kingdom");', '…then the initialization block runs (before any constructor body), for EVERY object.', ['p', 'Welcome to Animal Kingdom']),
      S('name = "Animal";', '', ['f', 'a', 'name', '"Animal"']),
      S('a1.Print();', '', ['v', 'a1', '@a'], ['p', 'Name: Animal, ID: 0']),
      S('Animal a2 = new Animal();', 'Second object: the init block runs again, the static block does not.', ['new', 'b', 'Animal', { name: 'null', id: '0' }], ['p', 'Welcome to Animal Kingdom'], ['f', 'b', 'name', '"Animal"'], ['v', 'a2', '@b']),
      S('a2.Print();', '', ['p', 'Name: Animal, ID: 0']),
      S('a2.name = "Cat";', '', ['f', 'b', 'name', '"Cat"']),
      S('a2.id = 10;', '', ['f', 'b', 'id', '10']),
      S('a2.Print();@2', '', ['p', 'Name: Cat, ID: 10'])
    ]
  });

  // ------------------------------------------------------------------ quizzes
  Qz.l1 = { q: '<p>Output?</p>' + c('class Car { static int count = 0; Car() { count++; } }\n// main:\nCar a = new Car(); Car b = new Car(); Car c = a;\nSystem.out.println(Car.count);'), opts: ['1', '2', '3', '0'], ans: 1, why: '<p>Only two <code>new</code> → two constructor calls. <code>Car c = a;</code> copies a reference; no object, no constructor.</p>' };
  Qz.l2 = { q: '<p>You type <code>21</code>, press Enter, then type <code>Rafi Ahmed</code>. What does <code>name</code> hold?</p>' + c('int age = sc.nextInt();\nString name = sc.nextLine();'), opts: ['"Rafi Ahmed"', '"Rafi"', '"" (empty)', 'error'], ans: 2, why: '<p>nextInt() reads 21 but leaves the Enter (newline) in the input. nextLine() then reads up to that newline, giving an empty string. Fix: call an extra <code>sc.nextLine();</code> after nextInt().</p>' };
  Qz.l3 = { q: '<p>Which can assign a <code>final String bankName;</code> instance variable (no value at declaration)?</p>', opts: ['Only a setter method', 'An initialization block or every constructor', 'main, using obj.bankName = …', 'It can never be assigned'], ans: 1, why: '<p>A blank final instance variable must be assigned exactly once while the object is being built: in an initialization block, or in <b>every</b> constructor. This is exactly what CT1 Set A/B did with bankName / libraryName.</p>' };
  Qz.l4 = { q: '<p><code>int[][] a = new int[3][];</code> then <code>a[0][2] = 5;</code> What happens?</p>', opts: ['a[0][2] becomes 5', 'Compile error', 'NullPointerException at runtime', 'ArrayIndexOutOfBounds'], ans: 2, why: '<p>The rows are null until you write <code>a[0] = new int[3];</code>. Your instructor commented this exact line out in Class 3 Code1.</p>' };
  Qz.l5 = { q: '<p>What does <code>Math.pow(2, 3)</code> return?</p>', opts: ['8 (int)', '8.0 (double)', '6', '9'], ans: 1, why: '<p>Math.pow and Math.sqrt always return <b>double</b>, so it prints 8.0. To store it in an int you need a cast: <code>(int) Math.pow(2, 3)</code>.</p>' };

  // ------------------------------------------------------------------ page
  page('lab-ct1', {
    title: '🧪 Lab CT 1: topic-wise notes',
    intro: `<p class="muted">CSE 1116 lab, Classes 1–3. Built from your instructor’s class code, the Lab-01 sheet, Problem Sets 01–04 and the previous CT1 papers (Set A: BankAccount, Set B: LibraryBook). Each topic has the lab code, the rules, and what CT1 asked. Practise everything on the <a href="#/lab">Lab CT 1 practice</a> page.</p>
<div class="callout warn"><b class="t">What CT1 looks like</b>A coding test on a computer. <b>One big question</b> (~35 marks) on <b>one class</b>: (a) attributes including a <code>final</code> one, (b) a default and a parameterised constructor (with <code>this</code>), (c) an initialization block, (d) a static block, (e) 3–4 methods (one takes another object of the same class as a parameter), (f) a separate class with <code>main</code> that creates objects with both constructors and calls every method, displaying info after each operation. Arrays, 2D arrays, Scanner and Math can also appear (see Problem Sets 01–03).</div>`,
    sections: [
      {
        id: 'study-order', title: '📋 Study order for tonight',
        html: `<ol class="order-list">
<li><span><b>The CT1 template</b> (section “CT1 template” at the bottom) – 10 min. Memorise the skeleton.</span></li>
<li><span><b>Static &amp; blocks</b> + the two visualisers – 20 min. Most output questions and CT marks (c), (d) come from here.</span></li>
<li><span><b>Constructors, this, final</b> – 15 min. Especially the <code>final</code> + init block combination from CT1.</span></li>
<li><span><b>Past CT1 Set A and Set B</b> on the practice page – 40 min. <b>Type them yourself</b> without looking, then compare.</span></li>
<li><span><b>Arrays</b>: 1D, array of objects, 2D, jagged + <b>Scanner</b> + <b>Math</b> – 30 min (PS01 #10–18).</span></li>
<li><span><b>⚡ Predict-the-output drills</b> – 15 min.</span></li>
<li><span><b>One mock CT</b> under a timer (45–60 min), then the Point/Circle problems (PS04) – 45 min.</span></li>
<li><span>If time remains: Problem Set 02/03 scenarios (they combine everything).</span></li></ol>`
      },
      {
        id: 'intro', title: '1. Introduction: SPL vs OOP, compiler, JDK/JVM',
        html: `<p>${lab(1)}<b>OOP</b> models real-world <b>objects</b>: what an object <i>has</i> (attributes/properties) and what it <i>does</i> (methods/behaviours).</p>
<div class="table-wrap"><table><tr><th>SPL (structured, e.g. C)</th><th>OOP (Java, C++)</th></tr>
<tr><td>focuses on functions</td><td>focuses on objects</td></tr>
<tr><td>data and functions are separate</td><td>data + methods bundled in a class</td></tr>
<tr><td>less suitable for modelling complex entities</td><td>models real-world entities naturally, reusable, easier to maintain</td></tr></table></div>
<p><b>Four pillars:</b> Encapsulation, Inheritance, Polymorphism, Abstraction.</p>
<div class="table-wrap"><table><tr><th>Compiler</th><th>Interpreter</th></tr>
<tr><td>translates the whole program at once, then runs it</td><td>translates and runs line by line</td></tr>
<tr><td>errors reported after compiling the whole file</td><td>stops at the first error while running</td></tr>
<tr><td>C, C++</td><td>Python, JavaScript</td></tr></table></div>
<p><b>Java uses both:</b> <code>javac</code> <b>compiles</b> .java → .class (<b>bytecode</b>); the <b>JVM interprets</b> (and JIT-compiles) the bytecode on any OS → platform independent.</p>
<ul><li><b>JVM</b> (Java Virtual Machine): runs bytecode.</li><li><b>JRE</b> (Runtime Environment) = JVM + libraries: needed to <i>run</i> Java.</li><li><b>JDK</b> (Development Kit) = JRE + tools (javac, debugger): needed to <i>write and compile</i> Java. <b>JDK ⊃ JRE ⊃ JVM</b>.</li></ul>
${c(`public class Main {                          // file must be Main.java
    public static void main(String[] args) { // program starts here
        System.out.println("Hello, World!"); // println = print + new line
    }
}`)}
<p>Several classes can be in one file, but only <b>one</b> can be <code>public</code> (the one with main, named like the file). That’s why your CT answer has <code>class BankAccount</code> (no public) and <code>public class Bank</code>.</p>`
      },
      {
        id: 'class-object', title: '2. Class, object, reference, <code>new</code>',
        html: `<p>${lab(1)}<b>Class</b> = blueprint (attributes + methods). <b>Object</b> = a real instance made with <code>new</code>. <b>Reference</b> = the variable that points to an object.</p>
${c(`Student s1;              // reference only → null, no object yet
s1 = new Student();      // object created, s1 points to it
s1.id = 10;              // dot operator: reference.attribute
s1.PrintDetails(95);     // reference.method(arguments)
Student s3;
// s3.id = 10;           // ERROR: s3 points to no object`)}
<p><b>One reference pointing to another:</b> <code>s1 = s2;</code> copies the <b>arrow</b>. Both names now reach the <b>same object</b>, so a change through one is seen through the other. s1’s old object is lost (garbage). Step through your instructor’s Class 1 Code2:</p>
<div data-trace="demo-lab-ref"></div>
<p>A class in another .java file of the same project (like <code>Point.java</code>) can be used directly: <code>Point p = new Point();</code></p>`
      },
      {
        id: 'defaults', title: '3. Default values',
        html: `<p>${lab(1)}<b>Built-in defaults:</b> attributes (instance and static variables) get a value automatically.</p>
<div class="table-wrap"><table><tr><th>Type</th><th>Default</th><th>println shows</th></tr>
<tr><td>int, long, short, byte</td><td>0</td><td>0</td></tr><tr><td>float, double</td><td>0.0</td><td>0.0</td></tr>
<tr><td>boolean</td><td>false</td><td>false</td></tr><tr><td>char</td><td>'\\u0000'</td><td>(blank)</td></tr>
<tr><td>String / any object / arrays</td><td>null</td><td>null</td></tr></table></div>
<p><b>Setting your own default:</b> assign it at declaration. It is used whenever nothing else changes it (Class 1 <code>Point.java</code>):</p>
${c(`public class Point {
    int x = 5;      // default value 5 instead of 0
    int y = 5;
    void PrintPt() { System.out.println("(" + x + "," + y + ")"); }
}
Point q = new Point();
q.PrintPt();        // (5,5)`)}
<div class="callout trap"><b class="t">Local variables get NO default</b><code>int number; System.out.println(number);</code> inside a method is a <b>compile error</b> (“variable might not have been initialized”).</div>`
      },
      {
        id: 'gc', title: '4. Garbage collector',
        html: `<p>${lab(1)}An object with <b>no reference pointing to it</b> can never be used again. Java’s garbage collector frees its memory automatically (no <code>free()</code> as in C). It happens when:</p>
<ul><li><code>s1 = s2;</code>: s1’s old object is lost.</li><li><code>s1 = null;</code></li><li><code>new Student();</code> alone (never stored).</li><li>An object referenced only by a local variable, when the method ends.</li></ul>
<p>You can’t force GC; you only make objects <b>eligible</b>. (More examples: <a href="#/learn/class-object/gc">theory notes</a>.)</p>`
      },
      {
        id: 'static', title: '5. <code>static</code> variable and function',
        html: `<p>${lab(2)}${ct}A <b>static variable</b> belongs to the <b>class</b>: one copy shared by all objects. A <b>static function</b> belongs to the class and can be called without an object.</p>
${c(`class Car {
    String model;               // each object has its own
    static int totalCars = 0;   // ONE copy for the whole class

    Car(String model) {
        this.model = model;
        totalCars++;            // counting objects: classic CT/PS question
    }
    static void showTotal() {
        System.out.println("Total cars: " + totalCars);
        // System.out.println(model);   // ERROR: static method can't use non-static variable
    }
}
// main:
Car.showTotal();               // class name, no object needed
new Car("Axio"); new Car("Premio");
Car.showTotal();               // Total cars: 2`)}
<ul><li>Use with the <b>class name</b>: <code>Student.uni</code>, <code>Student.f2()</code>. (Through an object also works, but it’s still the same shared one.)</li>
<li>Static function ❌ can’t use instance variables or <code>this</code>; instance function ✅ can use both.</li>
<li><code>s1.uni = "BUET"</code> changes uni for <b>every</b> object, as in Class 2 Code1 below.</li></ul>
<div data-trace="demo-lab-static"></div>
<div data-widget="quiz" data-id="l1"></div>`
      },
      {
        id: 'blocks', title: '6. Initialization block &amp; static block',
        html: `<p>${lab(2)}${ct}</p>
<div class="table-wrap"><table><tr><th></th><th>Initialization (instance) block <code>{ }</code></th><th>Static block <code>static { }</code></th></tr>
<tr><td>runs</td><td>every time an object is created</td><td><b>once</b>, when the class is first used</td></tr>
<tr><td>when exactly</td><td>before the constructor’s body</td><td>before main if it is in main’s class; otherwise at the first use of that class</td></tr>
<tr><td>can use</td><td>instance + static variables</td><td>only static variables</td></tr>
<tr><td>typical use</td><td>common setup for all constructors (e.g. set a final field)</td><td>one-time setup / welcome message</td></tr></table></div>
<p><b>Order for one program:</b> static block (once) → for each <code>new</code>: init block → constructor body.</p>
<div data-trace="demo-lab-blocks"></div>
<div class="callout tip"><b class="t">CT1 output to know by heart (Set A)</b><code>BankAccount b1 = new BankAccount();</code> in main prints:<br><code>Entering Bank Universe</code> (static, once) → <code>Initiating Banking Protocol</code> (init block) → <code>Welcome to the Bank Account System</code> (constructor). The second object prints only the last two.</div>`
      },
      {
        id: 'constructors', title: '7. Constructors: default, parameterised, <code>this</code>',
        html: `<p>${lab(2)}${ct}A constructor has the <b>class name</b>, <b>no return type</b>, and runs automatically on <code>new</code>.</p>
${c(`class Car {
    String name, color, model;

    Car() { }                                   // default (no parameter)
    Car(String name) { this.name = name; }      // parameterised
    Car(String name, String color) {            // overloading: different parameter lists
        this.name = name;
        this.color = color;
    }
    Car(String name, String color, String model) {
        this.name = name;      // this.name = attribute, name = parameter
        this.color = color;
        this.model = model;
    }
}
Car c1 = new Car("Corolla", "Silver", "XYZ");   // Java picks the constructor by the arguments
Car c3 = new Car();                              // Name: null, Color: null, Model: null`)}
<ul><li>If you write <b>no</b> constructor, Java gives a hidden default one. Once you write <b>any</b> constructor, that free one disappears, so <code>new Car()</code> only works if you also write <code>Car() { }</code>.</li>
<li><code>this</code> = the current object. Needed when a parameter has the same name as an attribute: <code>name = name;</code> does nothing.</li>
<li>IntelliJ: <b>Alt+Insert → Constructor</b> generates it (your instructor used this). Practise typing it anyway.</li>
<li>Default constructor that prints and sets values (CT1): <code>BankAccount() { System.out.println("..."); balance = 0.0; accountName = "NEW"; }</code></li></ul>`
      },
      {
        id: 'final', title: '8. <code>final</code> variable',
        html: `<p>${lab(2)}${ct}A <code>final</code> variable can be assigned <b>once</b> and never changed.</p>
${c(`final int a = 10;
// a = 20;                 // ERROR: cannot assign a value to final variable a

class Circle {
    final double PI = 3.14159;           // assigned at declaration
}
class BankAccount {
    final String bankName;               // "blank final": no value yet
    {
        bankName = "INVALID";            // OK: assigned once, in the init block
    }
    BankAccount() {
        // bankName = "ABC";             // ERROR: already assigned by the init block
    }
}`)}
<ul><li>A blank final <b>instance</b> variable must be set exactly once: in an <b>init block</b> or in <b>every constructor</b>. If neither, it’s a compile error.</li>
<li>A <code>final static</code> constant (<code>static final double INTEREST_RATE = 5.0;</code>) is usually written in CAPITALS.</li>
<li>Setters for a final field are impossible: you can only display it.</li></ul>
<div data-widget="quiz" data-id="l3"></div>`
      },
      {
        id: 'array1d', title: '9. 1D arrays, primitive vs reference arrays, for-each',
        html: `<p>${lab(2)}</p>
${c(`int[] arr = new int[5];            // 5 ints, all 0   (also: int arr[] = new int[5];)
int[] b = {10, 20, 30, 40, 50};    // direct initialisation
for (int i = 0; i < arr.length; i++) arr[i] = 10 * i;   // .length, no ()

for (int x : b)                    // for-each: reads every element in order
    System.out.print(x + " ");

Point[] pArr = new Point[5];       // 5 REFERENCES, all null: NO Point objects yet!
for (int i = 0; i < pArr.length; i++)
    pArr[i] = new Point(10, 20);   // create an object for every index
pArr[0].Print();`)}
<ul><li><b>Primitive array</b> (<code>int[]</code>, <code>double[]</code>): the values are stored in the array, with defaults 0 / 0.0 / false.</li>
<li><b>Reference type array</b> (<code>String[]</code>, <code>Point[]</code>, <code>Student[]</code>): stores references, all <code>null</code> at first. Calling <code>pArr[0].Print()</code> before creating objects → <b>NullPointerException</b>.</li>
<li>for-each gives a <b>copy</b> of each element: <code>x = 99;</code> inside it doesn’t change the array. You also don’t get the index.</li></ul>`
      },
      {
        id: 'math', title: '10. Math class (and printf)',
        html: `<p>${lab(2)}No import needed (java.lang).</p>
<div class="table-wrap"><table><tr><th>Call</th><th>Gives</th><th>Returns</th></tr>
<tr><td><code>Math.pow(2, 3)</code></td><td>8.0</td><td>double</td></tr>
<tr><td><code>Math.sqrt(16)</code></td><td>4.0</td><td>double</td></tr>
<tr><td><code>Math.max(a, b)</code>, <code>Math.min(a, b)</code></td><td>larger / smaller</td><td>same type as the arguments</td></tr>
<tr><td><code>Math.abs(-5)</code></td><td>5</td><td>same type</td></tr>
<tr><td><code>Math.round(2.5)</code></td><td>3</td><td><b>long</b> (int for a float argument)</td></tr>
<tr><td><code>Math.floor(3.7)</code> / <code>Math.ceil(3.2)</code></td><td>3.0 / 4.0</td><td>double</td></tr>
<tr><td><code>Math.PI</code></td><td>3.141592653589793</td><td>double constant</td></tr>
<tr><td><code>Math.random()</code></td><td>0.0 ≤ r &lt; 1.0</td><td>double</td></tr></table></div>
${c(`int dice = (int) (Math.random() * 6) + 1;       // random 1..6
int n = (int) (Math.random() * 100) + 1;         // random 1..100
double d = 3.556;
System.out.printf("d = %.2f%n", d);              // d = 3.56   (%d int, %s String, %n new line)`)}
<div data-widget="quiz" data-id="l5"></div>`
      },
      {
        id: 'array2d', title: '11. 2D array and jagged array',
        html: `<p>${lab(3)}A 2D array is an array of rows.</p>
${c(`int[][] arr2D = new int[3][4];               // 3 rows, 4 columns
for (int i = 0; i < arr2D.length; i++)        // arr2D.length = rows (3)
    for (int j = 0; j < arr2D[0].length; j++) // arr2D[0].length = columns (4)
        arr2D[i][j] = i * j;

int[][] jArr = new int[3][];                  // jagged: columns skipped
// jArr[0][2] = 10;                           // ERROR at runtime: row 0 is still null
jArr[0] = new int[3];                         // each row its own length
jArr[1] = new int[4];
jArr[2] = new int[2];
for (int i = 0; i < jArr.length; i++) {
    for (int j = 0; j < jArr[i].length; j++)  // jArr[i].length: THIS row's length
        System.out.print(jArr[i][j] + " ");
    System.out.println();                      // new line after each row
}`)}
<p>Direct initialisation: <code>int[][] marks = {{80, 70}, {90, 60, 75}, {50}};</code>. Row sum, row average and the maximum are the usual tasks.</p>
<div data-widget="quiz" data-id="l4"></div>
<p>Visual: <a href="#/learn/arrays/jagged">jagged array builder</a>, <a href="#/p/p-2d-sum">2D visualiser</a>.</p>`
      },
      {
        id: 'scanner', title: '12. Scanner (user input)',
        html: `<p>${lab(3)}</p>
${c(`import java.util.Scanner;                 // FIRST line of the file

Scanner sc = new Scanner(System.in);
int a = sc.nextInt();
float b = sc.nextFloat();
double d = sc.nextDouble();
String w = sc.next();                     // one word (stops at space/newline)
String line = sc.nextLine();              // the whole line (until Enter)
char ch = sc.next().charAt(0);            // there is no nextChar(): take a word, then its first char
boolean more = sc.hasNextInt();           // is the next input an int?

while (sc.hasNextInt()) {                 // read numbers until something that isn't an int
    int x = sc.nextInt();
    System.out.print(x + " ");
}
sc.close();`)}
<div class="callout trap"><b class="t">The nextInt() + nextLine() trap</b>After nextInt()/nextDouble(), the Enter key is still waiting. The next <code>nextLine()</code> returns <b>""</b>. Fix: add one extra <code>sc.nextLine();</code> to eat the newline, or read names with <code>next()</code> if they are one word.</div>
<div data-widget="quiz" data-id="l2"></div>
<p>Reading objects into an array:</p>
${c(`Movie[] movies = new Movie[3];
for (int i = 0; i < movies.length; i++) {
    System.out.print("Title: ");
    String title = sc.nextLine();
    System.out.print("Rating: ");
    double rating = sc.nextDouble();
    sc.nextLine();                        // eat the Enter before the next nextLine()
    movies[i] = new Movie(title, rating);
}`)}`
      },
      {
        id: 'point-circle', title: '13. Point &amp; Circle (Problem Set 04): objects inside objects',
        html: `<p>${lab(3)}A class can have <b>another class’s object</b> as an attribute (Circle has a <code>Point center</code>) and can take objects as parameters.</p>
${c(`class Point {
    int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }
    double distance(Point p) {                       // this point ↔ p
        return Math.sqrt(Math.pow(this.x - p.x, 2) + Math.pow(this.y - p.y, 2));
    }
}
class Circle {
    Point center;                                    // an object as an attribute
    double radius;
    Circle(Point center, double radius) { this.center = center; this.radius = radius; }
    double Area() { return Math.PI * radius * radius; }
    double Circumference() { return 2 * Math.PI * radius; }
    boolean pointInsideCircle(Point p) {
        return center.distance(p) < radius;          // on the edge → not inside
    }
    boolean circleInsideCircle(Circle c) {           // is c inside THIS circle?
        return center.distance(c.center) + c.radius <= radius;
    }
}`)}
<div class="table-wrap"><table><tr><th>Check</th><th>Condition</th></tr>
<tr><td>point p inside circle</td><td>distance(center, p) &lt; r</td></tr>
<tr><td>circle c inside circle C</td><td>distance(C.center, c.center) + c.r ≤ C.r</td></tr>
<tr><td>circle inside rectangle (bottomLeft, topRight)</td><td>cx − r ≥ bl.x, cx + r ≤ tr.x, cy − r ≥ bl.y, cy + r ≤ tr.y</td></tr>
<tr><td>rectangle inside rectangle</td><td>inner.bl.x ≥ outer.bl.x, inner.bl.y ≥ outer.bl.y, inner.tr.x ≤ outer.tr.x, inner.tr.y ≤ outer.tr.y</td></tr>
<tr><td>flag balanced</td><td>circle centre = rectangle centre ((bl + tr)/2), and the circle is strictly inside (doesn’t touch)</td></tr></table></div>
<p>Your class result for <code>Circle(center (0,0), r = 10)</code>: (4,5) → true, (15,15) → false, (0,10) → <b>false</b> (exactly on the edge, and <code>&lt;</code> is strict). Full solutions: <a href="#/lab">Problem Set 04</a>.</p>`
      },
      {
        id: 'template', title: '14. CT1 template: memorise this skeleton',
        html: `<p>${ct}Both CT1 sets had exactly this shape. Type it from memory until it takes under 15 minutes.</p>
${c(`class BankAccount {
    // (a) attributes
    final String bankName;
    String accountName;
    double balance;
    int accountNumber;

    // (d) static block: printed once, when the class is first used
    static {
        System.out.println("Entering Bank Universe");
    }

    // (c) initialization block: runs before EVERY constructor; sets the final field once
    {
        bankName = "INVALID";
        System.out.println("Initiating Banking Protocol");
    }

    // (b-i) default constructor
    BankAccount() {
        System.out.println("Welcome to the Bank Account System");
        balance = 0.0;
        accountName = "NEW";
    }

    // (b-ii) parameterised constructor with this
    BankAccount(int accountNumber, String accountName, double balance) {
        this.accountNumber = accountNumber;
        this.accountName = accountName;
        this.balance = balance;
        System.out.println("Welcome to the Bank Account System");
        DisplayAccountInfo();
    }

    // (e) methods
    void Deposit(double amount) { ... }
    void Withdraw(double amount) { if (amount <= balance) ... else System.out.println("Insufficient funds"); }
    void DisplayAccountInfo() { ... print every attribute ... }
    void TransferMoney(BankAccount b, double amount) {   // object of the same class as a parameter
        if (amount > balance) { System.out.println("Insufficient funds"); return; }
        Withdraw(amount);        // reuse your methods (the question says so)
        b.Deposit(amount);
    }
}

// (f) main in another class
public class Bank {
    public static void main(String[] args) {
        BankAccount b1 = new BankAccount();                    // both constructors
        BankAccount b2 = new BankAccount(101, "Rafi", 5000);
        b1.Deposit(1000);     b1.DisplayAccountInfo();          // display after EACH operation
        b2.Withdraw(500);     b2.DisplayAccountInfo();
        b2.TransferMoney(b1, 2000);
        b1.DisplayAccountInfo();  b2.DisplayAccountInfo();
    }
}`)}
<div class="callout tip"><b class="t">Marks you lose easily</b><ul style="margin:0"><li>Exact strings: copy the message text from the question (“Initiating”, not “Initializing”).</li><li>Use the exact method names in the question (Deposit vs deposit).</li><li>The transfer method must <b>reuse</b> deposit/withdraw when asked, and check the balance.</li><li>Display after <b>every</b> operation in main (2 marks).</li><li>The final field must be set exactly once (init block), never in a constructor too.</li></ul></div>`
      }
    ]
  });
})();

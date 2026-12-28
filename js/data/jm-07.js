// Java Mastery · Module 7: classes, objects, constructors, static, initialisation order.
(function () {
  const { code, page, T } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;
  const S = (l, n, ...o) => ({ l, n, o });

  Qz.jm7a = { q: '<p>A class has only the constructor <code>Point(int x, int y)</code>. What does <code>new Point()</code> do?</p>', opts: ['creates a point with x = 0, y = 0', 'compile error', 'throws an exception', 'calls <code>Point(0, 0)</code>'], ans: 1, why: '<p>The compiler adds a no-argument constructor <b>only if you write no constructor at all</b>. As soon as you write one, the free one is gone. Add <code>Point() { this(0, 0); }</code> if you want both.</p>' };
  Qz.jm7b = { q: '<p><code>class T { void T() { x = 5; } int x; }</code> What is <code>new T().x</code>?</p>', opts: ['5', '0', 'compile error', 'null'], ans: 1, why: '<p><code>void T()</code> has a return type, so it is an ordinary <b>method</b> that happens to share the class name. The real constructor is the default one, which does nothing, so x keeps its default 0.</p>' };
  Qz.jm7c = { q: '<p><code>Counter c = null;</code> and <code>static int total</code> in Counter. What does <code>c.total</code> do?</p>', opts: ['NullPointerException', 'compile error', 'reads <code>Counter.total</code> normally', 'returns 0 always'], ans: 2, why: '<p>For a static member the compiler uses only the <b>declared type</b> of <code>c</code> and never looks at the object, so null does not matter. It compiles to <code>Counter.total</code>. Always write it that way.</p>' };
  Qz.jm7d = { q: '<p>In which order do these run for the <b>first</b> <code>new Child()</code>?</p>', opts: ['static Parent, static Child, instance Parent, constructor Parent, instance Child, constructor Child', 'static Parent, instance Parent, constructor Parent, static Child, instance Child, constructor Child', 'static Child, static Parent, constructor Child, constructor Parent', 'constructor Parent, constructor Child, static Parent, static Child'], ans: 0, why: '<p>All class-level work first (parent before child), once per class. Then for the object: the whole parent part (field initialisers and blocks, then its constructor body), then the whole child part.</p>' };

  T('jm7-init', {
    code: code`
class Parent {
    static { System.out.println("1 static Parent"); }
    int p = 10;
    { System.out.println("3 block Parent, p=" + p); }
    Parent() {
        System.out.println("4 ctor Parent");
    }
}
class Child extends Parent {
    static { System.out.println("2 static Child"); }
    int c = 20;
    { System.out.println("5 block Child, c=" + c); }
    Child() {
        System.out.println("6 ctor Child");
    }
}
public class Main {
    public static void main(String[] args) {
        Child a = new Child();
        System.out.println("---");
        Child b = new Child();
    }
}`,
    expect: '1 static Parent\n2 static Child\n3 block Parent, p=10\n4 ctor Parent\n5 block Child, c=20\n6 ctor Child\n---\n3 block Parent, p=10\n4 ctor Parent\n5 block Child, c=20\n6 ctor Child',
    steps: [
      S('Child a = new Child();', 'The first use of Child. Before any object exists, the JVM must <b>initialise the class</b>, and its superclass first.', ['call', 'main()']),
      S('static { System.out.println("1', 'Parent’s static part runs. It will never run again in this program.', ['p', '1 static Parent']),
      S('static { System.out.println("2', 'Then Child’s static part. Class initialisation is finished.', ['p', '2 static Child']),
      S('Child a = new Child();', 'Now memory is reserved for <b>one</b> object holding the fields of both classes, all with <b>default values</b>.', ['new', 'a', 'Child', { p: '0', c: '0' }]),
      S('Child() {', 'The Child constructor is called, but its body does not run yet. Its hidden first line is <code>super();</code>.', ['call', 'Child()', { this: '@a' }]),
      S('Parent() {', 'Parent’s constructor is called. Its own hidden <code>super()</code> goes to Object, which does nothing.', ['call', 'Parent()', { this: '@a' }]),
      S('int p = 10;', 'Field initialisers and instance blocks run <b>before</b> the constructor body, top to bottom.', ['f', 'a', 'p', '10']),
      S('{ System.out.println("3', '', ['p', '3 block Parent, p=10']),
      S('System.out.println("4 ctor Parent");', 'Now the Parent constructor body. Child’s field c is still 0 at this moment.', ['p', '4 ctor Parent'], ['ret']),
      S('int c = 20;', 'Back in the Child constructor: <code>super()</code> is done, so Child’s initialisers run.', ['f', 'a', 'c', '20']),
      S('{ System.out.println("5', '', ['p', '5 block Child, c=20']),
      S('System.out.println("6 ctor Child");', 'Finally the Child constructor body.', ['p', '6 ctor Child'], ['ret']),
      S('Child a = new Child();', '<code>new</code> gives back the reference.', ['v', 'a', '@a']),
      S('System.out.println("---");', '', ['p', '---']),
      S('Child b = new Child();', 'Second object: the classes are already initialised, so <b>no static lines</b>. Everything else repeats.', ['new', 'b', 'Child', { p: '10', c: '20' }], ['p', '3 block Parent, p=10'], ['p', '4 ctor Parent'], ['p', '5 block Child, c=20'], ['p', '6 ctor Child'], ['v', 'b', '@b'])
    ]
  });

  page('jm-07', {
    title: 'Module 7 · Classes, objects, constructors, static and init order',
    intro: `<p>Your course covered how to write a class. This module covers what happens <b>underneath</b>: what <code>new</code> really does, how constructors call each other, what <code>static</code> means to the JVM, and the exact order in which everything runs. “What does this print?” questions about initialisation order are among the most common Java screening questions.</p>
${note('By the end you can explain', `<ul><li>the steps behind <code>new Student("Rafi")</code></li><li>default, overloaded, chained, private and copy constructors</li><li><code>this</code>, <code>this()</code>, <code>super</code>, <code>super()</code> and their rules</li><li>static fields, methods and blocks, and why static methods have no <code>this</code></li><li>the full initialisation order, with inheritance</li><li>when a class is initialised, and when it surprisingly is not</li><li>when an object becomes garbage</li></ul>`)}`,
    sections: [
      {
        id: 'new', title: 'Class, object, and what new really does',
        html: `<p>A <b>class</b> is a description: which data each object holds and what it can do. An <b>object</b> is one actual thing in memory built from it. A <b>reference</b> is the value in your variable that leads to the object.</p>
<p><code>Student s = new Student("Rafi");</code> does this:</p>
<ol><li>Load, link and initialise the class <code>Student</code> if this is its first use (static parts run here).</li>
<li>Reserve heap memory for the object: a header plus all instance fields, <b>including inherited and private ones</b>.</li>
<li>Set every field to its default (0, false, null).</li>
<li>Evaluate the arguments and call the constructor, which first calls the superclass constructor, then runs field initialisers and instance blocks, then its own body.</li>
<li>Give the reference back, and store it in <code>s</code>.</li></ol>
<pre class="out diagram">STACK                       HEAP
 main()                     ┌─ Student object ───────────────┐
  s ───────────────────────►│ header: lock/hash bits, class ─┼──► Student class data
                            │ name ──► "Rafi"                │    (methods, static fields:
                            │ cgpa = 0.0                     │     ONE copy for all objects)
                            └────────────────────────────────┘</pre>
${note('In bytecode', `<p><code>new Student("Rafi")</code> becomes <code>new</code> (reserve memory, fields at defaults), <code>dup</code> (copy the reference), <code>ldc "Rafi"</code> (push the argument), <code>invokespecial Student.&lt;init&gt;</code> (run the constructor). So a constructor does not <i>create</i> the object: it <b>initialises</b> one that already exists. Methods are not stored in objects. There is one copy per class, and each call passes the object as the hidden first argument <code>this</code>.</p>`)}
${run('m7-fields', code`
public class Main {
    int count;
    String name;
    double[] marks;
    Main next;

    public static void main(String[] args) {
        Main m = new Main();
        System.out.println(m.count + " " + m.name + " " + m.marks + " " + m.next);
        Main same = m;
        same.count = 5;
        System.out.println(m.count + " " + (m == same) + " " + (m == new Main()));
        new Main().count = 99;                 // legal: an object nobody keeps
        int local;
        // System.out.println(local);          // compile error: locals have no default
        local = 1;
        System.out.println(local);
    }
}`, { note: '<p>Fields get defaults, local variables do not. Copying a reference never copies the object.</p>' })}
<div class="table-wrap"><table><tr><th></th><th>Instance variable</th><th>Static variable</th><th>Local variable</th></tr>
<tr><td>Belongs to</td><td>each object</td><td>the class</td><td>one method call or block</td></tr>
<tr><td>Stored</td><td>heap, inside the object</td><td>heap, with the class object</td><td>stack frame</td></tr>
<tr><td>Default value</td><td>yes</td><td>yes</td><td><b>no</b>, must be assigned</td></tr>
<tr><td>Lives until</td><td>the object is collected</td><td>the class is unloaded (usually program end)</td><td>the block ends</td></tr>
<tr><td>Allowed modifiers</td><td>private, final, volatile…</td><td>same</td><td>only <code>final</code></td></tr></table></div>`
      },
      {
        id: 'ctor', title: 'Constructors: rules, chaining, traps',
        html: `<ul><li>Same name as the class, <b>no return type</b>. If you write <code>void</code> it silently becomes a method.</li>
<li><b>Default constructor:</b> added by the compiler only when the class has no constructor. It has no parameters, the same access level as the class, and calls <code>super()</code>.</li>
<li>Constructors can be overloaded, private, and can throw exceptions. They cannot be static, final, abstract or synchronized, and they are <b>not inherited</b>.</li>
<li><code>this(...)</code> calls another constructor of the same class. <code>super(...)</code> calls one of the parent. In Java 21 either must be the <b>first statement</b>, so you can use only one of them.</li>
<li>If you write neither, the compiler inserts <code>super();</code>. If the parent has no accessible no-argument constructor, that is a compile error.</li></ul>
<div data-widget="quiz" data-id="jm7a"></div>
<div data-widget="quiz" data-id="jm7b"></div>
<h3>Chaining: put the real work in one place</h3>
${run('m7-chain', code`
class Account {
    private final String owner;
    private final double balance;
    private final String type;

    Account(String owner) { this(owner, 0); System.out.println("  1-arg done"); }
    Account(String owner, double balance) { this(owner, balance, "savings"); System.out.println("  2-arg done"); }
    Account(String owner, double balance, String type) {     // the only one that does real work
        if (balance < 0) throw new IllegalArgumentException("negative balance: " + balance);
        this.owner = owner;
        this.balance = balance;
        this.type = type;
        System.out.println("  3-arg done");
    }
    Account(Account other) { this(other.owner, other.balance, other.type); }   // copy constructor
    public String toString() { return owner + " " + balance + " " + type; }
}
public class Main {
    public static void main(String[] args) {
        Account a = new Account("Rafi");
        System.out.println(a);
        Account copy = new Account(a);
        System.out.println(copy + " " + (copy == a));
        try {
            new Account("Mitu", -5);
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}`, { note: '<p>The bodies finish from the inside out: the called constructor completes before the caller’s next line. Validation is written once, so no constructor can skip it. A <b>copy constructor</b> is the simplest way to copy an object; remember to copy arrays and other mutable fields too, or both objects share them.</p>' })}
${predict('m7-noparent', code`
class Person {
    Person(String name) { }
}
class Student extends Person {
    Student() { System.out.println("student"); }
}
public class Main {
    public static void main(String[] args) { new Student(); }
}`, '<p>The compiler puts <code>super();</code> into <code>Student()</code>, but Person has no no-argument constructor. Fix it with <code>super("unknown");</code> as the first line, or give Person a no-argument constructor. An empty class <code>class Student extends Person {}</code> fails the same way, because its default constructor also calls <code>super()</code>.</p>', { ce: true })}
${predict('m7-loop', code`
class A {
    A() { this(1); }
    A(int x) { this(); }
}
public class Main {
    public static void main(String[] args) { new A(); }
}`, '<p>“recursive constructor invocation”. The compiler detects a cycle of <code>this(...)</code> calls. An ordinary recursive <code>new A()</code> inside a constructor is not detected: it compiles and ends in StackOverflowError.</p>', { ce: true })}
${note('Newer Java: statements before super()', `<p>Java 25 made “flexible constructor bodies” permanent: you may run statements before <code>super(...)</code> or <code>this(...)</code>, for example to check an argument, as long as they do not read the object being built. In Java 21 and older the call must come first. The usual workaround is a static helper: <code>super(check(name));</code>.</p>`)}
${tip('Private constructors', `<p>Used to stop outside code from creating objects: <b>utility classes</b> (<code>Math</code>), <b>singletons</b> (Module 26), and classes with <b>static factory methods</b>. A factory method such as <code>Integer.valueOf(5)</code> or <code>List.of()</code> has a name that says what it does, may return a cached object, and may return a subclass. A constructor can do none of these.</p>`)}`
      },
      {
        id: 'this', title: 'this and super',
        html: `<div class="table-wrap"><table><tr><th>Form</th><th>Meaning</th></tr>
<tr><td><code>this.name = name;</code></td><td>the field, when a parameter has the same name (“shadowing”)</td></tr>
<tr><td><code>this(a, b);</code></td><td>call another constructor of this class</td></tr>
<tr><td><code>return this;</code></td><td>method chaining, as in builders</td></tr>
<tr><td><code>list.add(this);</code></td><td>pass the current object</td></tr>
<tr><td><code>Outer.this</code></td><td>the enclosing object, inside an inner class (Module 10)</td></tr>
<tr><td><code>super.show();</code></td><td>the parent’s version of an overridden method</td></tr>
<tr><td><code>super.name</code></td><td>the parent’s field when the child hides it</td></tr>
<tr><td><code>super(x);</code></td><td>call the parent’s constructor</td></tr></table></div>
${predict('m7-shadow', code`
class Box {
    int size;
    Box(int size) { size = size; }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(new Box(7).size);
    }
}`, '<p>Both names mean the <b>parameter</b>, which is assigned to itself. The field keeps its default 0. The compiler does not complain. Write <code>this.size = size;</code>. Making fields <code>final</code> turns this bug into a compile error, because the final field was never assigned.</p>')}
<ul><li><code>this</code> is a final reference: you cannot assign to it.</li>
<li>Neither <code>this</code> nor <code>super</code> exists in a static context.</li>
<li><code>super</code> is not a reference to a separate parent object. There is <b>one object</b>; <code>super.method()</code> only means “start from the parent’s version”. You cannot print or pass <code>super</code>.</li></ul>`
      },
      {
        id: 'static', title: 'static: belonging to the class',
        html: `<p>A <code>static</code> member belongs to the class, not to any object. There is one copy, it exists before any object does, and you reach it through the class name.</p>
${run('m7-static', code`
class Ticket {
    private static int nextId = 100;            // shared by all tickets
    static final double TAX = 0.15;             // a constant
    final int id;                               // one per ticket
    Ticket() { id = nextId++; }
    static int sold() { return nextId - 100; }
}
public class Main {
    static int calls;
    int own;
    static void hit() {
        calls++;
        // own++;             // compile error: which object's own?
        new Main().own++;     // fine: we said which object
    }
    public static void main(String[] args) {
        Ticket a = new Ticket(), b = new Ticket();
        System.out.println(a.id + " " + b.id + " sold " + Ticket.sold() + " tax " + Ticket.TAX);
        hit(); hit();
        System.out.println(calls);
        Ticket none = null;
        System.out.println(none.sold());        // legal but misleading
    }
}`, { note: '<p>A shared counter that gives each object its own id is the classic use. (With several threads, <code>nextId++</code> is not safe: use <code>AtomicInteger</code>, Module 20.)</p>' })}
<div data-widget="quiz" data-id="jm7c"></div>
<div class="table-wrap"><table><tr><th>From \\ to</th><th>instance member</th><th>static member</th></tr>
<tr><td><b>instance method</b></td><td>directly</td><td>directly</td></tr>
<tr><td><b>static method</b></td><td>only through an object reference</td><td>directly</td></tr></table></div>
<ul><li>Static methods are <b>hidden</b>, not overridden (Module 8): which one runs is decided at compile time.</li>
<li><code>main</code> is static so the JVM can call it without creating an object first.</li>
<li><b>Good uses:</b> constants, helpers with no state (<code>Math.max</code>), factory methods, counters. <b>Bad use:</b> global data changed from everywhere. It is hard to test, unsafe with threads, and never garbage collected while the class is loaded (a common memory leak: a static list that only grows).</li>
<li><code>import static java.lang.Math.*;</code> lets you write <code>max(a, b)</code>. Use sparingly.</li>
<li>Top-level classes cannot be static. Nested ones can (Module 10).</li></ul>`
      },
      {
        id: 'order', title: 'The full initialisation order',
        html: `<ol><li><b>Once per class, parent first:</b> static fields and static blocks, in the order they are written.</li>
<li><b>For every object, parent first:</b> instance field initialisers and instance blocks in written order, then that class’s constructor body.</li></ol>
<p>Step through it. Watch when the fields change from their defaults:</p>
<div data-trace="jm7-init"></div>
<div data-widget="quiz" data-id="jm7d"></div>
${note('How the compiler does it', `<p>javac collects all static initialisers into one hidden method, <code>&lt;clinit&gt;</code>. It copies all instance initialisers and blocks into <b>every constructor</b> that starts with <code>super()</code>, right after that call. A constructor that starts with <code>this(...)</code> does not get them, so they run exactly once. That is why instance blocks run “before the constructor” but after <code>super()</code>.</p>`)}
<h3>The trap: calling an overridable method from a constructor</h3>
${predict('m7-virtual', code`
class Base {
    Base() {
        System.out.println("Base sees " + describe());
    }
    String describe() { return "base"; }
}
class Derived extends Base {
    private String name = "derived";
    private final int len = name.length();
    private final int constant = 7;
    String describe() { return name + " " + len + " " + constant; }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(new Derived().describe());
    }
}`, '<p>The Base constructor runs before Derived’s initialisers, but the object is already a Derived, so Derived’s <code>describe()</code> runs and sees fields that are still at their defaults: null and 0. <code>constant</code> prints 7 because a final field with a constant value is copied into the code at compile time. Rule: in constructors, call only <b>private, static or final</b> methods.</p>')}
${predict('m7-written', code`
public class Main {
    { x = 5; }
    int x = 1;
    { x += 10; }
    static int a = init("a");
    static { System.out.println("block, b=" + peek()); }
    static int b = init("b");
    static int init(String n) { System.out.println("init " + n); return 9; }
    static int peek() { return b; }
    Main() { x *= 2; }
    public static void main(String[] args) {
        System.out.println("main");
        System.out.println(new Main().x);
    }
}`, '<p>Static parts run in written order before main, because Main must be initialised first. The block reads b before its initialiser ran, so it sees 0. For the instance: x = 5, then 1, then 11, then doubled to 22. A block may <b>assign</b> a field declared below it, but reading it directly by its simple name (<code>{ print(x); } int x;</code>) is the compile error “illegal forward reference”. The method <code>peek()</code> gets around that check.</p>')}`
      },
      {
        id: 'clinit', title: 'When is a class initialised?',
        html: `<p>Loading a class and initialising it are different. The static parts run at the <b>first active use</b>:</p>
<div class="table-wrap"><table><tr><th>Triggers initialisation</th><th>Does not</th></tr>
<tr><td><code>new X()</code></td><td><code>X[] arr = new X[5];</code> (an array of X, not an X)</td></tr>
<tr><td>calling a static method of X</td><td><code>X ref = null;</code></td></tr>
<tr><td>reading or writing a static field <b>declared in</b> X</td><td>reading a <b>constant</b> <code>static final int K = 5;</code> (copied at compile time)</td></tr>
<tr><td>initialising a subclass of X</td><td>reading a parent’s static field through a subclass name: only the parent is initialised</td></tr>
<tr><td><code>Class.forName("X")</code>, or X holds <code>main</code></td><td><code>X.class</code></td></tr></table></div>
${predict('m7-trigger', code`
class P {
    static int shared = 1;
    static { System.out.println("P init"); }
}
class Q extends P {
    static final int CONST = 42;
    static final Integer BOXED = 43;
    static { System.out.println("Q init"); }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(Q.CONST);
        Q[] arr = new Q[3];
        System.out.println(arr.length);
        System.out.println(Q.shared);
        System.out.println(Q.BOXED);
    }
}`, '<p><code>CONST</code> is a compile-time constant: its value 42 is copied into Main, and Q is not touched. The array creates no Q. <code>shared</code> is declared in P, so only P is initialised. <code>BOXED</code> is an Integer, not a compile-time constant (only primitives and Strings can be), so reading it initialises Q. P is already done.</p>')}
${note('Two useful consequences', `<ul><li><b>Lazy, thread-safe singleton:</b> class initialisation is locked by the JVM and happens once. So a private nested <code>Holder</code> class with <code>static final X INSTANCE = new X();</code> creates the object only when <code>Holder</code> is first used, with no synchronisation code. You will write it in P3.</li>
<li><b>Stale constants:</b> because constants are copied into other classes, changing <code>static final int MAX = 10</code> to 20 and recompiling only that file leaves the old 10 in the other classes. Do a clean build.</li></ul>`)}
${run('m7-eiie', code`
class Config {
    static int value = Integer.parseInt("oops");
    static void hi() { }
}
public class Main {
    public static void main(String[] args) {
        try { Config.hi(); }
        catch (Throwable t) { System.out.println(t.getClass().getSimpleName() + " caused by " + t.getCause().getClass().getSimpleName()); }
        try { Config.hi(); }
        catch (Throwable t) { System.out.println(t.getClass().getSimpleName()); }
    }
}`, { note: '<p>An exception in a static initialiser becomes <code>ExceptionInInitializerError</code>, and the class is marked as broken for good. Every later use throws <code>NoClassDefFoundError</code>. In real logs you often see only the second one: search <b>upwards</b> for the first, which has the real cause.</p>' })}`
      },
      {
        id: 'life', title: 'Object lifecycle and garbage',
        html: `<p>An object lives as long as it is <b>reachable</b>: you can get to it by following references from a running method’s variables, a static field, or a live thread. When it is no longer reachable it is <b>eligible</b> for garbage collection. When it is actually removed is the JVM’s decision.</p>
${c(`Student a = new Student("A");
Student b = new Student("B");
a = null;            // object A is now unreachable
b = new Student("C");// object B is now unreachable
make();              // objects created and used only inside a method: unreachable after it returns
// "island": x.friend = y; y.friend = x; x = y = null;
// they point to each other, but nothing reaches them, so BOTH are garbage`)}
<ul><li>Java does not count references. It searches from the roots, so cycles are no problem.</li>
<li><code>System.gc()</code> is only a request. Never rely on it.</li>
<li><code>finalize()</code> is deprecated for removal: it may run late or never. Release files and connections with <b>try-with-resources</b> (Module 11). Java has no destructors.</li>
<li>The garbage collector itself is Module 22.</li></ul>
${run('m7-gc', code`
import java.lang.ref.WeakReference;

class Node { Node other; }
public class Main {
    public static void main(String[] args) throws InterruptedException {
        Node x = new Node(), y = new Node();
        x.other = y;
        y.other = x;                                       // a cycle
        WeakReference<Node> watch = new WeakReference<>(x); // does not keep the object alive
        System.out.println(watch.get() != null);
        x = null;
        y = null;
        for (int i = 0; i < 50 && watch.get() != null; i++) { System.gc(); Thread.sleep(10); }
        System.out.println("collected: " + (watch.get() == null));
    }
}`, { note: '<p>A <code>WeakReference</code> lets you watch an object without keeping it alive. The loop is needed because collection is not guaranteed after one request. The cycle did not save the two nodes.</p>' })}`
      },
      {
        id: 'drills', title: '🎯 Predict-the-output drills',
        html: `${predict('m7-d1', code`
class A {
    A() { this("x"); System.out.println("A()"); }
    A(String s) { System.out.println("A(" + s + ")"); }
}
class B extends A {
    B() { System.out.println("B()"); }
    B(int n) { this(); System.out.println("B(" + n + ")"); }
}
class C extends B {
    C() { super(5); System.out.println("C()"); }
}
public class Main {
    public static void main(String[] args) { new C(); }
}`, '<p>Follow the calls inward: C() → B(5) → B() → A() → A("x"). Then print on the way out. Write the chain first, then read it backwards.</p>')}
${predict('m7-d2', code`
class Counter {
    static int total;
    int mine;
    Counter() { total++; mine++; }
}
public class Main {
    public static void main(String[] args) {
        Counter a = new Counter(), b = new Counter();
        Counter c = a;
        c.mine += 10;
        c.total += 10;
        System.out.println(a.mine + " " + b.mine + " " + c.mine);
        System.out.println(a.total + " " + b.total + " " + Counter.total);
    }
}`, '<p>c and a are the same object, so mine is 11 for both. <code>total</code> has one copy: 2 objects + 10 = 12, however you reach it. <code>Counter c = a</code> creates no object.</p>')}
${predict('m7-d3', code`
public class Main {
    static Main first = new Main();
    static int x = 5;
    static int y;
    int seen;
    Main() { seen = x; x++; y++; }
    public static void main(String[] args) {
        System.out.println(first.seen + " " + x + " " + y);
    }
}`, '<p>A famous interview question. Statics start at defaults (x = 0, y = 0). <code>first</code> is created <b>before</b> the line <code>x = 5</code>: it sees 0, sets x = 1 and y = 1. Then <code>x = 5</code> overwrites the 1. <code>y</code> has no initialiser, so it keeps 1.</p>')}
${predict('m7-d4', code`
class Shape {
    String name = "shape";
    Shape() { print(); }
    void print() { System.out.println("Shape " + name); }
}
class Circle extends Shape {
    String name = "circle";
    Circle() { print(); }
    void print() { System.out.println("Circle " + name + " / " + super.name); }
}
public class Main {
    public static void main(String[] args) {
        Shape s = new Circle();
        System.out.println(s.name + " " + ((Circle) s).name);
    }
}`, '<p>The object has two <code>name</code> fields. During the Shape constructor, Circle’s print runs, but Circle’s own name is still null while Shape’s is ready. Fields are chosen by the declared type, so <code>s.name</code> is “shape”.</p>')}
${predict('m7-d5', code`
class T {
    static { System.out.print("S "); }
    { System.out.print("I "); }
    T() { System.out.print("C "); }
    T(int n) { this(); System.out.print("N "); }
    static void go() { System.out.print("G "); }
}
public class Main {
    public static void main(String[] args) {
        T t = null;
        System.out.print("start ");
        t.go();
        new T(1);
        new T();
        System.out.println("end");
    }
}`, '<p>Declaring <code>T t = null</code> does not initialise T. The static call does (S), and works on null. In <code>new T(1)</code> the instance block runs once, because T(int) starts with <code>this()</code>.</p>')}
${predict('m7-d6', code`
public class Main {
    int x = 10;
    public static void main(String[] args) {
        System.out.println(x);
    }
}`, '<p>“non-static variable x cannot be referenced from a static context”. main has no <code>this</code>, so there is no object whose x could be meant. Use <code>new Main().x</code>, or make x static if it really belongs to the class.</p>', { ce: true })}
${predict('m7-d7', code`
class Item {
    final int id;
    Item() { }
}
public class Main {
    public static void main(String[] args) { System.out.println(new Item().id); }
}`, '<p>“variable id might not have been initialized”. A final instance field gets no visible default: it must be assigned exactly once by the end of <b>every</b> constructor, in its declaration, or in an instance block.</p>', { ce: true })}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('What happens when you write new Employee()?', `<p>If needed, the class is loaded, linked and initialised (static parts, superclass first). Heap memory is reserved for all instance fields, including inherited ones, and set to defaults. The constructor is called: superclass constructors first, then field initialisers and instance blocks in order, then the body. Finally the reference is returned.</p>`, ['Which part is done by the constructor? (Only initialising, not reserving memory.)'])}
${iq('Constructor vs method?', `<p>A constructor has the class name, no return type, runs once per object through <code>new</code> (or <code>this()</code>/<code>super()</code>), is not inherited and cannot be overridden. If you write none, the compiler provides one. A method has a return type, can be called many times, and is inherited.</p>`, ['Can a constructor be private? Why? (Singleton, utility class, factory methods.)', 'Can it be final or static? (No: it is never inherited, and it always works on an object.)', 'Can it call an abstract method? (Yes, it compiles, but the child’s fields are not ready.)'])}
${iq('What is constructor chaining? Can this() and super() be used together?', `<p>One constructor calling another: <code>this(...)</code> in the same class, <code>super(...)</code> in the parent. In Java 21 each must be the first statement, so a constructor can have only one. A constructor with <code>this(...)</code> still reaches <code>super(...)</code> through the constructor it calls.</p>`)}
${iq('What is the order of static blocks, instance blocks and constructors with inheritance?', `<p>Static parent, static child (once per class); then instance initialisers of the parent, parent constructor; then instance initialisers of the child, child constructor (for every object). Within one class, initialisers run in written order.</p>`)}
${iq('Why can a static method not use instance variables?', `<p>It is called on the class, with no object, so it has no <code>this</code>. An instance variable exists once per object, and the method would not know which object’s to use. It can use them through an explicit reference.</p>`, ['Why is main static? (The JVM can call it without creating an object.)', 'Can static methods be overridden? (No, hidden: Module 8.)'])}
${iq('Where are static variables stored?', `<p>One copy per class. In HotSpot since Java 8, they are stored on the heap with the <code>java.lang.Class</code> object. Class metadata is in Metaspace, which replaced PermGen in Java 8. More precisely: one copy per class <b>per class loader</b>.</p>`)}
${iq('Can we call a static method on a null reference?', `<p>Yes. The compiler replaces the reference with its declared type, so no object is accessed and no NullPointerException is thrown. It is bad style and IDEs warn about it.</p>`)}
${iq('What is a copy constructor? Does Java provide one?', `<p>A constructor that takes an object of the same class and copies its fields. Java does not generate one, unlike C++. It is usually preferred to <code>clone()</code>: no cast, no checked exception, works with final fields, and you decide what is copied deeply.</p>`)}
${iq('What if a static initialiser throws an exception?', `<p>The first use throws <code>ExceptionInInitializerError</code> with the original as its cause, and the class cannot be used any more: later uses throw <code>NoClassDefFoundError</code>. A static block may not throw a <b>checked</b> exception without handling it: that is a compile error.</p>`)}
${iq('When does an object become eligible for garbage collection?', `<p>When no live thread can reach it through any chain of references from the GC roots. Setting a variable to null, reassigning it, or leaving the method can cause that. Objects that only refer to each other are still garbage. Eligible does not mean collected immediately.</p>`)}
${iq('Name some ways to create an object without new.', `<p>Reflection (<code>Constructor.newInstance()</code>), <code>clone()</code> (no constructor runs), deserialization (constructors of serializable classes do not run), string literals and autoboxing, and factory methods, which use <code>new</code> inside.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m7-p-student', 'A class with ids, chaining, validation and a copy', `<p>Write <code>Student</code>: automatic ids from 1001, a name and up to 5 marks. Constructors: name only, and name with marks. Reject blank names. Make a copy constructor whose copy does <b>not</b> share the marks array (the copy gets a new id). Add <code>average()</code> and a static <code>count()</code>.</p>`, code`
import java.util.Arrays;

class Student {
    private static int nextId = 1001;
    private final int id;
    private final String name;
    private final int[] marks;

    Student(String name) { this(name, new int[0]); }
    Student(String name, int... marks) {
        if (name == null || name.isBlank()) throw new IllegalArgumentException("name required");
        if (marks.length > 5) throw new IllegalArgumentException("at most 5 marks");
        this.name = name.strip();
        this.marks = marks.clone();              // do not keep the caller's array
        this.id = nextId++;                      // last: a rejected student uses no id
    }
    Student(Student other) { this(other.name, other.marks); }

    void setMark(int i, int m) { marks[i] = m; }
    double average() { return Arrays.stream(marks).average().orElse(0); }
    static int count() { return nextId - 1001; }
    @Override public String toString() { return id + " " + name + " " + Arrays.toString(marks) + " avg " + average(); }
}
public class Main {
    public static void main(String[] args) {
        int[] m = {80, 90};
        Student a = new Student(" Rafi ", m);
        m[0] = 0;                                // must not affect the student
        Student b = new Student(a);
        b.setMark(1, 100);
        System.out.println(a);
        System.out.println(b);
        System.out.println(new Student("Mitu"));
        try { new Student("  "); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
        System.out.println(Student.count());
    }
}`, { num: 'P1', sub: 'chaining, static counter, defensive copy', level: 'basic', explain: '<p>All constructors go through one, so validation and id assignment happen in one place. <code>marks.clone()</code> protects against the caller changing the array later, and also makes the copy constructor deep. Assigning the id last means a failed construction does not waste a number.</p>' })}
${prob('m7-p-builder', 'A builder with method chaining', `<p>A <code>Pizza</code> has a required size and optional cheese, crust and toppings. Avoid many overloaded constructors: let callers write <code>new Pizza.Builder("large").cheese().topping("olive").build()</code>. The Pizza must be immutable.</p>`, code`
import java.util.*;

class Pizza {
    private final String size, crust;
    private final boolean cheese;
    private final List<String> toppings;

    private Pizza(Builder b) {                         // only the Builder can call this
        size = b.size; crust = b.crust; cheese = b.cheese;
        toppings = List.copyOf(b.toppings);            // immutable snapshot
    }
    @Override public String toString() {
        return size + ", " + crust + (cheese ? ", cheese" : "") + ", " + toppings;
    }
    static class Builder {
        private final String size;                     // required, so it is a constructor argument
        private String crust = "thin";                 // optional, with defaults
        private boolean cheese;
        private final List<String> toppings = new ArrayList<>();
        Builder(String size) { this.size = Objects.requireNonNull(size, "size"); }
        Builder crust(String c) { crust = c; return this; }
        Builder cheese() { cheese = true; return this; }
        Builder topping(String t) { toppings.add(t); return this; }
        Pizza build() {
            if (toppings.size() > 3) throw new IllegalStateException("too many toppings");
            return new Pizza(this);
        }
    }
}
public class Main {
    public static void main(String[] args) {
        Pizza.Builder b = new Pizza.Builder("large").cheese().topping("olive");
        Pizza p = b.build();
        b.topping("corn");                             // does not change p
        System.out.println(p);
        System.out.println(b.crust("thick").build());
    }
}`, { num: 'P2', sub: 'return this, private constructor, immutability', level: 'medium', explain: '<p>Each setter returns <code>this</code>, so calls chain. The rules are checked once in <code>build()</code>. <code>List.copyOf</code> matters: without it, later use of the builder would change a pizza that already exists. This is a design pattern interviewers ask you to write; more in Module 26.</p>' })}
${prob('m7-p-holder', 'Singleton using class initialisation', `<p>Write a singleton that is created only on first use and is thread-safe without <code>synchronized</code>. Prove with output that it is lazy.</p>`, code`
class Settings {
    private Settings() { System.out.println("creating Settings"); }
    private static class Holder {                       // not initialised until get() touches it
        static final Settings INSTANCE = new Settings();
    }
    static Settings get() { return Holder.INSTANCE; }
    static void about() { System.out.println("about: no instance needed"); }
}
public class Main {
    public static void main(String[] args) throws InterruptedException {
        Settings.about();
        Settings[] seen = new Settings[4];
        Thread[] ts = new Thread[4];
        for (int i = 0; i < 4; i++) { int k = i; ts[i] = new Thread(() -> seen[k] = Settings.get()); ts[i].start(); }
        for (Thread t : ts) t.join();
        System.out.println(seen[0] == seen[1] && seen[1] == seen[2] && seen[2] == seen[3]);
    }
}`, { num: 'P3', sub: 'holder idiom', level: 'medium', hint: '<p>A nested class is initialised at its own first use, not when the outer class is.</p>', explain: '<p><code>about()</code> initialises Settings but not Holder, so nothing is created yet. The JVM guarantees that a class is initialised once, even if several threads arrive at the same time: the others wait. “creating Settings” appears once.</p>' })}
${prob('m7-p-list', 'A linked list from objects', `<p>Using only your own classes, write a singly linked list of ints with <code>add</code>, <code>remove(value)</code>, <code>reverse()</code>, a size, and <code>toString</code>. It shows you truly understand references.</p>`, code`
class IntList {
    private static class Node {
        int value; Node next;
        Node(int value) { this.value = value; }
    }
    private Node head, tail;
    private int size;

    IntList add(int v) {
        Node n = new Node(v);
        if (head == null) head = tail = n; else { tail.next = n; tail = n; }
        size++;
        return this;
    }
    boolean remove(int v) {
        Node prev = null;
        for (Node n = head; n != null; prev = n, n = n.next) {
            if (n.value != v) continue;
            if (prev == null) head = n.next; else prev.next = n.next;
            if (n == tail) tail = prev;
            size--;
            return true;
        }
        return false;
    }
    void reverse() {
        Node prev = null, cur = head;
        tail = head;
        while (cur != null) { Node next = cur.next; cur.next = prev; prev = cur; cur = next; }
        head = prev;
    }
    int size() { return size; }
    @Override public String toString() {
        StringBuilder sb = new StringBuilder("[");
        for (Node n = head; n != null; n = n.next) sb.append(n.value).append(n.next == null ? "" : ", ");
        return sb.append("]").toString();
    }
}
public class Main {
    public static void main(String[] args) {
        IntList l = new IntList().add(1).add(2).add(3).add(4);
        l.reverse();
        System.out.println(l + " size " + l.size());
        System.out.println(l.remove(1) + " " + l.remove(4) + " " + l.remove(9));
        l.add(7);                              // checks that tail is still right
        System.out.println(l);
        l.remove(3); l.remove(2); l.remove(7);
        l.add(5);
        System.out.println(l + " size " + l.size());
    }
}`, { num: 'P4', sub: 'references, edge cases at both ends', level: 'medium', explain: '<p>The hard parts are the ends: removing the head, removing the tail (tail must move back) and emptying the list (head and tail both null). Reversal turns one arrow per step, saving <code>next</code> first, or the rest of the list would be lost. Removed nodes become unreachable and are collected.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>List the steps of <code>new</code> in order.</li>
<li>Say when the default constructor exists, and what <code>void Student()</code> is.</li>
<li>Trace a chain of <code>this(...)</code> and <code>super(...)</code> calls on paper.</li>
<li>Explain why static code has no <code>this</code>, and why <code>nullRef.staticMethod()</code> works.</li>
<li>Write the six-step initialisation order from memory, and solve drill 3 without help.</li>
<li>Explain why a constructor should not call an overridable method.</li>
<li>Name two uses of a class that do <b>not</b> initialise it.</li>
<li>Write a copy constructor, a builder and a holder singleton.</li></ul>
${J.doneButton('jm-07')}`
      }
    ]
  });
})();

// Java Mastery · Module 10: nested classes, enums, annotations, composition, SOLID.
(function () {
  const { code, page, T } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;
  const S = (l, n, ...o) => ({ l, n, o });

  Qz.jm10a = { q: '<p><code>class Outer { class Inner {} static class Nested {} }</code> From <code>main</code> in another class, which line is wrong?</p>', opts: ['<code>new Outer.Nested()</code>', '<code>new Outer().new Inner()</code>', '<code>new Outer.Inner()</code>', '<code>Outer.Inner x = null;</code>'], ans: 2, why: '<p>An inner (non-static) object needs an outer object to belong to: <code>outer.new Inner()</code>. A static nested class needs none.</p>' };
  Qz.jm10b = { q: '<p>How should two enum values be compared?</p>', opts: ['only with <code>equals</code>', 'with <code>==</code>: safe, and works with null', 'with <code>compareTo() == 0</code>', 'with <code>name().equals(…)</code>'], ans: 1, why: '<p>Each enum constant exists exactly once, so <code>==</code> is always right. It also cannot throw a NullPointerException, and the compiler rejects comparing two different enum types.</p>' };
  Qz.jm10c = { q: '<p>You want to read your own annotation at run time with reflection. What must it have?</p>', opts: ['<code>@Target(ElementType.METHOD)</code>', '<code>@Retention(RetentionPolicy.RUNTIME)</code>', '<code>@Documented</code>', '<code>@Inherited</code>'], ans: 1, why: '<p>The default retention is CLASS: stored in the class file but not visible to reflection. Forgetting RUNTIME is the classic reason “my annotation is not found”.</p>' };
  Qz.jm10d = { q: '<p>A <code>House</code> creates its <code>Room</code>s, and they make no sense without it. A <code>Department</code> has <code>Teacher</code>s who continue to exist if it closes. Which is which?</p>', opts: ['both composition', 'House–Room aggregation, Department–Teacher composition', 'House–Room composition, Department–Teacher aggregation', 'both association only'], ans: 2, why: '<p>Composition: the part belongs to one whole and lives and dies with it. Aggregation: the whole only refers to parts that live on their own. In Java the difference is <b>who creates and who keeps</b> the reference.</p>' };

  T('jm10-inner', {
    code: code`
class Bank {
    private int total = 0;
    class Account {
        private int balance;
        void deposit(int amt) {
            balance += amt;
            total += amt;
        }
    }
}
public class Main {
    public static void main(String[] args) {
        Bank b = new Bank();
        Bank.Account x = b.new Account();
        Bank.Account y = b.new Account();
        x.deposit(100);
        y.deposit(50);
        System.out.println(x.getClass().getName());
    }
}`,
    expect: 'Bank$Account',
    steps: [
      S('Bank b = new Bank();', '', ['call', 'main()'], ['new', 'b', 'Bank', { total: '0' }], ['v', 'b', '@b']),
      S('Bank.Account x = b.new Account();', 'An <b>inner</b> object is created <i>through</i> an outer one. The compiler gives it a hidden field, <code>this$0</code>, that points to that outer object.', ['new', 'x', 'Bank.Account', { balance: '0', 'this$0': '@b' }], ['v', 'x', '@x']),
      S('Bank.Account y = b.new Account();', 'A second account in the same bank.', ['new', 'y', 'Bank.Account', { balance: '0', 'this$0': '@b' }], ['v', 'y', '@y']),
      S('x.deposit(100);', '', ['call', 'deposit()', { this: '@x', amt: '100' }]),
      S('balance += amt;', '<code>balance</code> means <code>this.balance</code>.', ['f', 'x', 'balance', '100']),
      S('total += amt;', '<code>total</code> is not in Account, so the compiler uses <code>Bank.this.total</code>: follow the hidden arrow. Its privacy is no problem between nested classes.', ['f', 'b', 'total', '100'], ['ret']),
      S('y.deposit(50);', 'The other account changes its own balance and the <b>shared</b> total. Note the hidden arrow also keeps the Bank alive as long as any account is alive: a possible memory leak.', ['f', 'y', 'balance', '50'], ['f', 'b', 'total', '150']),
      S('System.out.println(x.getClass().getName());', 'To the JVM they are ordinary separate classes. The compiler wrote <code>Bank.class</code> and <code>Bank$Account.class</code>.', ['p', 'Bank$Account'])
    ]
  });

  page('jm-10', {
    title: 'Module 10 · Nested classes, enums, annotations, composition and SOLID',
    intro: `<p>These are the tools you see in every real Java codebase but rarely in a first course. Interviewers use them to check whether you have read and written code beyond textbook classes.</p>
${note('By the end you can explain', `<ul><li>the four kinds of nested classes, and which one to use</li><li>why an inner class can leak memory</li><li>enums with fields, methods and different behaviour per constant</li><li>what annotations are, and how to write and read one</li><li>association, aggregation and composition</li><li>the SOLID principles with code, not just names</li></ul>`)}`,
    sections: [
      {
        id: 'nested', title: 'The four kinds of nested classes',
        html: `<div class="table-wrap"><table><tr><th>Kind</th><th>Where</th><th>Has a hidden link to an outer object?</th><th>Typical use</th></tr>
<tr><td><b>Static nested</b></td><td>member, with <code>static</code></td><td>no</td><td>helper that belongs to the class: <code>Node</code>, <code>Builder</code>, <code>Map.Entry</code></td></tr>
<tr><td><b>Inner</b></td><td>member, without <code>static</code></td><td><b>yes</b></td><td>an object that needs its owner’s data: a collection’s iterator</td></tr>
<tr><td><b>Local</b></td><td>inside a method</td><td>yes, in an instance method</td><td>rare: a class only one method needs</td></tr>
<tr><td><b>Anonymous</b></td><td>inside an expression</td><td>yes, in an instance method</td><td>one object with special behaviour; now mostly replaced by lambdas</td></tr></table></div>
<div data-trace="jm10-inner"></div>
<div data-widget="quiz" data-id="jm10a"></div>
${run('m10-nested', code`
import java.util.*;

public class Main {
    private int x = 1;
    class Inner {
        int x = 2;
        void show() {
            int x = 3;
            System.out.println(x + " " + this.x + " " + Main.this.x);
        }
    }
    static class Nested { String hi() { return "nested needs no Main"; } }

    Iterator<Integer> upTo(int n) {              // n must be effectively final
        class Counter implements Iterator<Integer> {     // local class
            int i = 0;
            public boolean hasNext() { return i < n; }
            public Integer next() { return i++ + x; }    // uses n and the outer x
        }
        return new Counter();
    }
    public static void main(String[] args) {
        Main m = new Main();
        m.new Inner().show();
        System.out.println(new Nested().hi());
        for (Iterator<Integer> it = m.upTo(3); it.hasNext(); ) System.out.print(it.next() + " ");
        System.out.println();
        Comparator<String> byLen = new Comparator<>() {          // anonymous class
            @Override public int compare(String a, String b) { return Integer.compare(a.length(), b.length()); }
        };
        List<String> w = new ArrayList<>(List.of("ccc", "a", "bb"));
        w.sort(byLen);
        System.out.println(w + " " + byLen.getClass().getName());
    }
}`, { note: '<p><code>Main.this.x</code> reaches the outer field when names clash. The anonymous class has no name in the source; the compiler calls it <code>Main$1</code>.</p>' })}
${tip('Default choice: static nested', `<p>If a nested class does not use the outer object, make it <code>static</code>. An inner class costs one extra reference per object, and it <b>keeps the outer object alive</b>. A long-living listener or background task written as an inner or anonymous class can hold a whole window or a large cache in memory. (Since JDK 18, javac leaves the hidden field out when the class never uses the outer object. Writing <code>static</code> guarantees it and tells the reader.)</p>`)}
${predict('m10-this', code`
interface Shout { void go(); }
public class Main {
    String name = "outer";
    void test() {
        Shout anon = new Shout() {
            String name = "anon";
            public void go() { System.out.println(this.name + " " + Main.this.name); }
        };
        Shout lambda = () -> System.out.println(this.name);
        anon.go();
        lambda.go();
    }
    public static void main(String[] args) { new Main().test(); }
}`, '<p>The key difference between them: inside an anonymous class, <code>this</code> is the anonymous object. A lambda has no <code>this</code> of its own; it uses the surrounding one. An anonymous class can also have fields and several methods; a lambda works only for interfaces with one abstract method.</p>')}`
      },
      {
        id: 'enums', title: 'Enums in depth',
        html: `<p>An <code>enum</code> is a class with a <b>fixed set of objects</b>, all created when the class is initialised. It replaces <code>static final int RED = 0</code>, which lets you pass any number by mistake and prints as a meaningless 0.</p>
${run('m10-enum', code`
import java.util.*;

enum Planet {
    MERCURY(3.303e23, 2.4397e6), EARTH(5.976e24, 6.37814e6);     // calls the constructor
    private final double mass, radius;
    Planet(double mass, double radius) { this.mass = mass; this.radius = radius; }  // always private
    double gravity() { return 6.67300E-11 * mass / (radius * radius); }
}
enum Op {
    ADD("+") { int apply(int a, int b) { return a + b; } },
    SUB("-") { int apply(int a, int b) { return a - b; } },
    MUL("*") { int apply(int a, int b) { return a * b; } };
    final String sign;
    Op(String sign) { this.sign = sign; }
    abstract int apply(int a, int b);                 // each constant has its own body
    static Op of(String s) {
        for (Op o : values()) if (o.sign.equals(s)) return o;
        throw new IllegalArgumentException("unknown operator " + s);
    }
}
public class Main {
    public static void main(String[] args) {
        for (Planet p : Planet.values()) System.out.printf("%s %.2f%n", p, p.gravity());
        System.out.println(Op.of("*").apply(6, 7) + " " + Op.valueOf("SUB").apply(6, 7));
        System.out.println(Op.MUL.ordinal() + " " + Op.MUL.name() + " " + Op.ADD.compareTo(Op.MUL));
        try { Op.valueOf("sub"); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
        Map<Op, Integer> uses = new EnumMap<>(Op.class);
        uses.put(Op.MUL, 3); uses.put(Op.ADD, 1);
        System.out.println(uses + " " + EnumSet.complementOf(EnumSet.of(Op.SUB)));
    }
}`, { note: '<p>An abstract method in the enum forces every constant to supply its behaviour. That is safer than a switch, where a new constant can be forgotten.</p>' })}
<div data-widget="quiz" data-id="jm10b"></div>
<ul><li>The compiler adds <code>values()</code> (a <b>new array</b> each call) and <code>valueOf(String)</code> (throws <code>IllegalArgumentException</code> for unknown names, and is case-sensitive).</li>
<li>Every enum extends <code>java.lang.Enum</code>, so it cannot extend another class, but it <b>can implement interfaces</b>. Nobody can extend it or call its constructor.</li>
<li><b>Never store <code>ordinal()</code></b> in a file or database. Inserting or reordering a constant changes all the numbers. Store <code>name()</code> or your own code field.</li>
<li><code>EnumMap</code> and <code>EnumSet</code> are arrays and bit masks underneath: smaller and faster than HashMap and HashSet, and always in declaration order.</li>
<li>A one-constant enum is the simplest correct <b>singleton</b>. The JVM protects it even from reflection and deserialization.</li></ul>
${predict('m10-enuminit', code`
enum Level {
    LOW(1), HIGH(3);
    static int made = 0;
    static { System.out.println("static block, made=" + made); }
    final int v;
    Level(int v) { this.v = v; System.out.println("creating " + v); }
    Level next() { return values()[(ordinal() + 1) % values().length]; }
}
public class Main {
    public static void main(String[] args) {
        System.out.println("start");
        System.out.println(Level.HIGH.next());
        switch (Level.LOW) {
            case LOW: System.out.println("low");
            case HIGH: System.out.println("high");
        }
    }
}`, '<p>The constants are static fields written <b>first</b>, so they are created before the other statics. (That is also why an enum constructor may not use a non-constant static field: it is not ready, so it is a compile error.) In <code>case</code> labels you write <code>LOW</code>, not <code>Level.LOW</code>, and the old-style switch falls through.</p>')}`
      },
      {
        id: 'annotations', title: 'Annotations',
        html: `<p>An annotation is a <b>label with data</b> attached to code. It does nothing by itself. Something must read it: the compiler, a build tool, or a framework at run time.</p>
<div class="table-wrap"><table><tr><th>Built-in</th><th>Meaning</th></tr>
<tr><td><code>@Override</code></td><td>compile error if nothing is overridden</td></tr>
<tr><td><code>@Deprecated(since, forRemoval)</code></td><td>warns users of this element</td></tr>
<tr><td><code>@SuppressWarnings("unchecked")</code></td><td>silences a warning; use on the smallest possible piece of code, with a comment</td></tr>
<tr><td><code>@FunctionalInterface</code></td><td>compile error unless there is exactly one abstract method</td></tr>
<tr><td><code>@SafeVarargs</code></td><td>promises that a generic varargs method is safe</td></tr></table></div>
<p><b>Meta-annotations</b> describe your own annotation: <code>@Retention</code> (SOURCE: dropped by the compiler; CLASS: in the class file, the default; RUNTIME: visible to reflection), <code>@Target</code> (where it may be written), <code>@Inherited</code>, <code>@Documented</code>, <code>@Repeatable</code>.</p>
<div data-widget="quiz" data-id="jm10c"></div>
<p>This is a tiny version of how JUnit finds your tests and how Spring finds your components:</p>
${run('m10-annot', code`
import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface Check {
    String value();                 // "value" may be written without its name
    int times() default 1;
}
class MathChecks {
    @Check("adding") public void add() { if (1 + 1 != 2) throw new AssertionError(); }
    @Check(value = "dividing", times = 2) public void div() { int x = 1 / 0; }
    public void notACheck() { }
}
public class Main {
    public static void main(String[] args) throws Exception {
        Object target = new MathChecks();
        Method[] ms = MathChecks.class.getDeclaredMethods();
        Arrays.sort(ms, Comparator.comparing(Method::getName));     // reflection gives no fixed order
        for (Method m : ms) {
            Check c = m.getAnnotation(Check.class);
            if (c == null) continue;
            for (int i = 1; i <= c.times(); i++) {
                try { m.invoke(target); System.out.println("PASS " + c.value()); }
                catch (InvocationTargetException e) { System.out.println("FAIL " + c.value() + " #" + i + ": " + e.getCause().getMessage()); }
            }
        }
    }
}`, { note: '<p>Annotation members look like methods without parameters. Allowed types: primitives, String, Class, enums, other annotations, and arrays of these. Values must be constants.</p>' })}`
      },
      {
        id: 'relations', title: 'Association, aggregation, composition',
        html: `<div class="table-wrap"><table><tr><th>Relation</th><th>Meaning</th><th>In code</th><th>Example</th></tr>
<tr><td><b>Dependency</b></td><td>uses it briefly</td><td>a parameter or local variable</td><td>Printer uses a Document</td></tr>
<tr><td><b>Association</b></td><td>knows it</td><td>a field</td><td>Student – Teacher</td></tr>
<tr><td><b>Aggregation</b> ◇</td><td>has it, but it lives on its own</td><td>a field set from <b>outside</b></td><td>Department – Teacher</td></tr>
<tr><td><b>Composition</b> ◆</td><td>owns it; it has no life of its own</td><td>created <b>inside</b>, never handed out</td><td>House – Room</td></tr></table></div>
${c(`class Department {                          // aggregation
    private final List<Teacher> teachers = new ArrayList<>();
    void hire(Teacher t) { teachers.add(t); }     // created elsewhere, may be in two departments
}
class House {                               // composition
    private final List<Room> rooms = new ArrayList<>();
    House(int n) { for (int i = 1; i <= n; i++) rooms.add(new Room(i)); }  // created and kept here
}`)}
<div data-widget="quiz" data-id="jm10d"></div>
<p>Java has no keyword for these. The compiler sees only a field. They are design intentions, shown in UML as an empty (◇) or filled (◆) diamond on the side of the whole.</p>`
      },
      {
        id: 'solid', title: 'SOLID, with code',
        html: `<div class="table-wrap"><table><tr><th></th><th>Principle</th><th>In plain words</th><th>Smell that it is broken</th></tr>
<tr><td><b>S</b></td><td>Single responsibility</td><td>a class has one reason to change</td><td>“and” in its description; <code>OrderManagerUtil</code> with 2000 lines</td></tr>
<tr><td><b>O</b></td><td>Open/closed</td><td>add behaviour by adding code, not by editing tested code</td><td>every new type needs another <code>else if</code> in five places</td></tr>
<tr><td><b>L</b></td><td>Liskov substitution</td><td>a subclass must work wherever the parent is expected</td><td>an override that throws <code>UnsupportedOperationException</code></td></tr>
<tr><td><b>I</b></td><td>Interface segregation</td><td>many small interfaces, not one big one</td><td>empty methods written only to satisfy an interface</td></tr>
<tr><td><b>D</b></td><td>Dependency inversion</td><td>depend on abstractions, and receive them from outside</td><td><code>new MySqlDatabase()</code> inside business logic; hard to test</td></tr></table></div>
<h3>Before</h3>
${c(`class OrderService {
    double checkout(double amount, String type) {
        if (type.equals("STUDENT")) amount *= 0.8;          // O: edit this for every new discount
        else if (type.equals("VIP")) amount *= 0.7;
        new MySqlDatabase().save(amount);                   // D: cannot test without a database
        new EmailSender().send("You paid " + amount);       // S: prices, storage and email in one class
        return amount;
    }
}`)}
<h3>After</h3>
${run('m10-solid', code`
import java.util.*;

interface Discount { double apply(double amount); }          // O: a new discount is a new class or lambda
interface OrderStore { void save(double amount); }           // I: small interfaces
interface Notifier { void send(String msg); }

class OrderService {
    private final OrderStore store; private final Notifier notifier;
    OrderService(OrderStore store, Notifier notifier) {      // D: given from outside ("dependency injection")
        this.store = store; this.notifier = notifier;
    }
    double checkout(double amount, Discount d) {             // S: only coordinates
        double pay = d.apply(amount);
        store.save(pay);
        notifier.send("You paid " + pay);
        return pay;
    }
}
public class Main {
    public static void main(String[] args) {
        List<Double> fakeDb = new ArrayList<>();             // a test needs no real database
        OrderService s = new OrderService(fakeDb::add, m -> System.out.println("mail: " + m));
        s.checkout(100, a -> a * 0.75);
        s.checkout(100, a -> a >= 50 ? a - 10 : a);
        System.out.println("saved " + fakeDb);
    }
}`)}
${predict('m10-lsp', code`
class Rect {
    protected int w, h;
    void setW(int w) { this.w = w; }
    void setH(int h) { this.h = h; }
    int area() { return w * h; }
}
class Square extends Rect {
    @Override void setW(int s) { w = h = s; }
    @Override void setH(int s) { w = h = s; }
}
public class Main {
    static void test(Rect r) {
        r.setW(5);
        r.setH(4);
        System.out.println(r.area() == 20 ? "as expected" : "surprise: " + r.area());
    }
    public static void main(String[] args) { test(new Rect()); test(new Square()); }
}`, '<p>In mathematics a square is a rectangle. In code, a Rect promises that width and height change independently, and Square breaks that promise. The type system accepts it, but callers get wrong results. Fixes: make both immutable, or have both implement <code>Shape</code> without one extending the other.</p>')}
${trap('Do not worship SOLID', `<p>An interface with one implementation, created “just in case”, is only extra reading. Apply a principle when it solves a problem you have: a change that keeps hurting, or code you cannot test. Saying this in an interview shows judgement.</p>`)}`
      },
      {
        id: 'drills', title: '🎯 Drills: predict the output', html: `<p>Write the output on paper first. Then open the answer.</p>
${predict('m10-d1', code`
public class Main {
    int x = 1;
    class Inner {
        int x = 2;
        void show(int x) { System.out.println(x + " " + this.x + " " + Main.this.x); }
    }
    static class Nested { int x = 7; }
    public static void main(String[] args) {
        Main m = new Main();
        Main.Inner in = m.new Inner();
        m.x = 10;
        in.show(3);
        System.out.println(new Nested().x);
    }
}`, '<p>Three variables named x. The parameter wins, <code>this.x</code> is the inner object’s, <code>Main.this.x</code> the outer object’s, read at the moment of the call (10). An inner object needs an outer one to exist; a static nested class does not.</p>')}
${predict('m10-d2', code`
public class Main {
    enum Level {
        LOW(1), HIGH(5) { @Override String mark() { return "!"; } };
        static int made = 0;
        final int w;
        Level(int w) { this.w = w; }
        String mark() { return "."; }
    }
    public static void main(String[] args) {
        System.out.println(Level.HIGH.mark() + Level.LOW.mark() + " " + Level.HIGH.compareTo(Level.LOW));
        System.out.println((Level.HIGH.getClass() == Level.class) + " " + (Level.HIGH.getDeclaringClass() == Level.class));
        System.out.println(Level.valueOf("LOW") == Level.LOW);
        try { Level.valueOf("low"); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
    }
}`, '<p><code>compareTo</code> compares the positions, not your field w. A constant with its own body is an object of a small subclass, so <code>getClass()</code> differs; use <code>getDeclaringClass()</code>. <code>valueOf</code> is case-sensitive.</p>')}
${predict('m10-d3', code`
import java.util.*;

public class Main {
    interface Greeter { String greet(); }
    public static void main(String[] args) {
        List<Greeter> l = new ArrayList<>();
        for (String n : List.of("a", "b")) {
            l.add(new Greeter() {
                int calls = 0;
                public String greet() { return n + ++calls; }
            });
        }
        System.out.println(l.get(0).greet() + l.get(0).greet() + l.get(1).greet());
    }
}`, '<p>Each round creates a new object with its own <code>calls</code> and its own copy of n. The loop variable of a for-each loop is a new variable in every round, so it is effectively final.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Inner class vs static nested class?', `<p>An inner object is tied to an outer object through a hidden reference, can use its instance members, and is created with <code>outer.new Inner()</code>. A static nested class has no such link and is created with <code>new Outer.Nested()</code>. Prefer static unless you need the outer object: it saves memory and avoids leaks. Both can access the outer class’s private members.</p>`, ['Can an inner class have static members? (Since Java 16, yes. Before that only constants.)', 'Give a JDK example. (Map.Entry is nested; ArrayList’s iterator is an inner class.)'])}
${iq('Anonymous class vs lambda?', `<p>A lambda works only for a functional interface, has no own <code>this</code> and no fields, and is created through <code>invokedynamic</code> without a class file. An anonymous class can extend a class, implement interfaces with several methods, hold state, and has its own <code>this</code>.</p>`)}
${iq('Why must captured local variables be effectively final?', `<p>The local variable lives on the stack and disappears when the method returns, but the object may live on. So the value is <b>copied</b> into it. If either copy could change, the two would differ silently. Java forbids that. Fields are not affected, because they are reached through the captured <code>this</code>.</p>`)}
${iq('What can enums do in Java that they cannot in C?', `<p>They are full classes: fields, constructors, methods, interfaces, a different body per constant, type safety, <code>values()</code>, and use in switch, EnumMap and EnumSet. In C they are integers.</p>`, ['Can an enum extend a class? (No, it already extends Enum. It can implement interfaces.)', 'Can you create an enum object with new? (No.)', 'Why is an enum the best singleton?', 'Can an enum constructor be public? (No, only private.)'])}
${iq('How do annotations work? How would you process one?', `<p>They are metadata. Source-level ones are used by the compiler or by annotation processors that generate code during the build (Lombok, MapStruct). Runtime ones are read by reflection: scan classes, call <code>getAnnotation</code>, act on it. That is how JUnit, Spring and JPA work.</p>`)}
${iq('Association vs aggregation vs composition?', `<p>Association: objects know each other. Aggregation: “has a”, where the part lives independently (Department–Teacher). Composition: “owns a”, where the part dies with the whole (House–Room). In Java: is the part passed in, or created inside?</p>`)}
${iq('Explain SOLID. Which one do you find most useful?', `<p>Give one line and one example for each (see the table), then a personal choice with a reason. For example: dependency inversion, because passing in an interface let me test the service with a fake. A concrete story beats a perfect definition.</p>`, ['How does Spring relate to D? (It creates the objects and injects them.)', 'Which principle does Square/Rectangle break? (L.)', 'Which one does a switch on type break? (O.)'])}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m10-p-iter', 'A Range you can use in for-each', `<p>Write <code>Range</code> so <code>for (int i : new Range(1, 10, 3))</code> works. It must allow two loops at the same time over the same Range.</p>`, code`
import java.util.*;

class Range implements Iterable<Integer> {
    private final int from, to, step;
    Range(int from, int to, int step) {
        if (step <= 0) throw new IllegalArgumentException("step must be positive");
        this.from = from; this.to = to; this.step = step;
    }
    @Override public Iterator<Integer> iterator() { return new It(); }
    private class It implements Iterator<Integer> {     // inner: uses to and step of its Range
        private int next = from;
        @Override public boolean hasNext() { return next < to; }
        @Override public Integer next() {
            if (!hasNext()) throw new NoSuchElementException();
            int r = next;
            next += step;
            return r;
        }
    }
}
public class Main {
    public static void main(String[] args) {
        Range r = new Range(1, 10, 3);
        for (int i : r) System.out.print(i + " ");
        System.out.println();
        for (int a : r) for (int b : r) System.out.print(a * b + " ");
        System.out.println();
        for (int i : new Range(5, 5, 1)) System.out.println("never");
    }
}`, { num: 'P1', sub: 'inner class, Iterable and Iterator', level: 'medium', hint: '<p>for-each calls <code>iterator()</code> once per loop. Where must the current position be stored?</p>', explain: '<p>The position belongs to the <b>iterator</b>, not to the Range. That is why the nested loops work: each loop gets its own object. This is the best use of an inner class, and exactly how ArrayList does it.</p>' })}
${prob('m10-p-traffic', 'State machine with an enum', `<p>An order goes NEW → PAID → SHIPPED → DELIVERED. It can be CANCELLED from NEW or PAID only. Reject illegal moves. Put the rules in the enum.</p>`, code`
import java.util.*;

enum Status {
    NEW, PAID, SHIPPED, DELIVERED, CANCELLED;
    private static final Map<Status, Set<Status>> NEXT = new EnumMap<>(Status.class);
    static {                                         // constants exist by now, so they can be used
        NEXT.put(NEW, EnumSet.of(PAID, CANCELLED));
        NEXT.put(PAID, EnumSet.of(SHIPPED, CANCELLED));
        NEXT.put(SHIPPED, EnumSet.of(DELIVERED));
    }
    Set<Status> next() { return NEXT.getOrDefault(this, EnumSet.noneOf(Status.class)); }
    boolean isFinal() { return next().isEmpty(); }
}
class Order {
    private Status status = Status.NEW;
    void moveTo(Status s) {
        if (!status.next().contains(s)) throw new IllegalStateException(status + " -> " + s + " not allowed");
        System.out.println(status + " -> " + s);
        status = s;
    }
    Status status() { return status; }
}
public class Main {
    public static void main(String[] args) {
        Order o = new Order();
        o.moveTo(Status.PAID);
        o.moveTo(Status.SHIPPED);
        try { o.moveTo(Status.CANCELLED); } catch (IllegalStateException e) { System.out.println(e.getMessage()); }
        o.moveTo(Status.DELIVERED);
        System.out.println(o.status().isFinal() + " " + Status.NEW.next());
    }
}`, { num: 'P2', sub: 'enum with rules, EnumMap, EnumSet', level: 'medium', explain: '<p>A constructor like <code>NEW(PAID)</code> would be an illegal forward reference, because PAID does not exist yet when NEW is created. The static block runs after all constants are made. All the rules sit in one table you can read at a glance.</p>' })}
${prob('m10-p-plugin', 'Open/closed: shipping costs without if-else', `<p>Rewrite a method with <code>if ("STANDARD") … else if ("EXPRESS") …</code> so that a new method of shipping can be <b>registered</b> without editing the calculator.</p>`, code`
import java.util.*;
import java.util.function.DoubleUnaryOperator;

class ShippingCalculator {
    private final Map<String, DoubleUnaryOperator> rules = new TreeMap<>(String.CASE_INSENSITIVE_ORDER);
    ShippingCalculator register(String name, DoubleUnaryOperator costPerKg) {
        if (rules.putIfAbsent(name, costPerKg) != null) throw new IllegalArgumentException("duplicate " + name);
        return this;
    }
    double cost(String name, double kg) {
        DoubleUnaryOperator r = rules.get(name);
        if (r == null) throw new IllegalArgumentException("unknown " + name + ", known: " + rules.keySet());
        return r.applyAsDouble(kg);
    }
}
public class Main {
    public static void main(String[] args) {
        ShippingCalculator c = new ShippingCalculator()
            .register("standard", kg -> 50 + 10 * kg)
            .register("express", kg -> 120 + 20 * kg);
        System.out.println(c.cost("Standard", 2) + " " + c.cost("express", 2));
        c.register("drone", kg -> kg > 2 ? Double.POSITIVE_INFINITY : 300);
        System.out.println(c.cost("drone", 1));
        try { c.cost("camel", 1); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
    }
}`, { num: 'P3', sub: 'registry of strategies', level: 'medium', explain: '<p>The calculator is closed for editing and open for new rules. The error message lists the known names, a small thing that saves people time. For a <b>fixed</b> set of options an enum with a method is simpler. Use a registry when others may add options.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Name the four kinds of nested classes, and create an object of each.</li>
<li>Explain the hidden <code>this$0</code> and the leak it can cause.</li>
<li>Say what <code>this</code> means in an anonymous class and in a lambda.</li>
<li>Write an enum with a field, a constructor, and an abstract method per constant.</li>
<li>Give two reasons not to store <code>ordinal()</code>.</li>
<li>Write an annotation and read it with reflection, with the right retention.</li>
<li>Tell aggregation from composition by looking at who creates the part.</li>
<li>Explain each SOLID letter with a small code example, and when not to apply it.</li></ul>
<p>That completes the OOP phase. Next: exceptions.</p>
${J.doneButton('jm-10')}`
      }
    ]
  });
})();

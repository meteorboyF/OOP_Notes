// Java Mastery · Module 8: the four pillars.
(function () {
  const { code, page, T } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;
  const S = (l, n, ...o) => ({ l, n, o });

  Qz.jm8a = { q: '<p>The parent has <code>protected Number get() throws IOException</code>. Which override in the child is <b>illegal</b>?</p>', opts: ['<code>public Integer get()</code>', '<code>protected Number get() throws FileNotFoundException</code>', '<code>Number get()</code>', '<code>public Double get() throws RuntimeException</code>'], ans: 2, why: '<p>No modifier means package-private, which is <b>weaker</b> than protected, and an override may never reduce access. The others are fine: access may grow, the return type may become a subtype, checked exceptions may become narrower or disappear, and unchecked exceptions are always allowed.</p>' };
  Qz.jm8b = { q: '<p><code>Animal a = new Dog();</code> Dog overrides <code>speak()</code> and adds <code>fetch()</code>. Which line fails to <b>compile</b>?</p>', opts: ['<code>a.speak();</code>', '<code>a.fetch();</code>', '<code>((Dog) a).fetch();</code>', '<code>Object o = a;</code>'], ans: 1, why: '<p>The compiler only knows the declared type Animal, which has no <code>fetch</code>. <b>The reference type decides what you may call. The object type decides which version runs.</b></p>' };
  Qz.jm8c = { q: '<p>Two interfaces both have <code>default void log()</code>. A class implements both and does not write <code>log()</code>. What happens?</p>', opts: ['the first one in the list wins', 'both run', 'compile error', 'a runtime error when called'], ans: 2, why: '<p>The class must override <code>log()</code> to settle the conflict. Inside it can pick one with <code>First.super.log();</code>.</p>' };
  Qz.jm8d = { q: '<p>A parent <b>class</b> and an <b>interface</b> both supply a body for <code>public String name()</code>. The child writes nothing. Which one is used?</p>', opts: ['the class', 'the interface default', 'compile error', 'whichever comes first'], ans: 0, why: '<p>Classes always win over interface defaults. That rule let Java 8 add default methods to old interfaces without changing the behaviour of existing classes.</p>' };

  T('jm8-dispatch', {
    code: code`
class Animal {
    String name() { return "animal"; }
    void meet(Animal a) { System.out.println(name() + " meets animal"); }
}
class Dog extends Animal {
    String name() { return "dog"; }
    void meet(Animal a) { System.out.println(name() + " sniffs " + a.name()); }
    void meet(Dog d) { System.out.println(name() + " plays with dog"); }
}
public class Main {
    public static void main(String[] args) {
        Animal x = new Dog();
        Dog d = new Dog();
        x.meet(d);
        d.meet(d);
        d.meet(x);
    }
}`,
    expect: 'dog sniffs dog\ndog plays with dog\ndog sniffs dog',
    steps: [
      S('Animal x = new Dog();', 'Declared type Animal, real object Dog.', ['call', 'main()'], ['new', 'o1', 'Dog', {}], ['v', 'x (Animal)', '@o1']),
      S('Dog d = new Dog();', 'Declared type Dog.', ['new', 'o2', 'Dog', {}], ['v', 'd (Dog)', '@o2']),
      S('x.meet(d);', '<b>Step 1, compiler:</b> x is declared Animal, and Animal has only <code>meet(Animal)</code>. So the signature <code>meet(Animal)</code> is fixed now. <code>meet(Dog)</code> is not even considered.'),
      S('System.out.println(name() + " sniffs " + a.name());', '<b>Step 2, JVM:</b> the object is a Dog, and Dog overrides <code>meet(Animal)</code>, so that version runs. The calls to <code>name()</code> are dispatched the same way.', ['p', 'dog sniffs dog']),
      S('d.meet(d);', 'Compiler: d is declared Dog, which has both versions. The argument is declared Dog, so the more specific <code>meet(Dog)</code> is chosen.'),
      S('System.out.println(name() + " plays with dog");', '', ['p', 'dog plays with dog']),
      S('d.meet(x);', 'Compiler: the argument <code>x</code> is declared <b>Animal</b>, so only <code>meet(Animal)</code> fits, although the object really is a Dog. <b>Arguments never dispatch at run time.</b>'),
      S('System.out.println(name() + " sniffs " + a.name());', '', ['p', 'dog sniffs dog'])
    ]
  });

  page('jm-08', {
    title: 'Module 8 · The four pillars',
    intro: `<p>Everyone can recite “encapsulation, inheritance, polymorphism, abstraction”. Interviewers look for what is behind the words: the exact overriding rules, what is decided at compile time and what at run time, and when <b>not</b> to use inheritance. Your course notes on <a href="#/learn/oop">inheritance</a> and <a href="#/learn/abstract-interface">abstract classes and interfaces</a> cover the exam side. This module goes deeper.</p>
${note('By the end you can explain', `<ul><li>encapsulation beyond “private fields plus getters”</li><li>what a child class inherits, and what it does not</li><li>every overriding rule, and the difference from overloading and hiding</li><li>static vs dynamic binding, and how the JVM finds the method</li><li>upcasting, downcasting, <code>instanceof</code> with patterns</li><li>abstract class vs interface in modern Java, and default-method conflicts</li><li>when composition is better than inheritance</li></ul>`)}`,
    sections: [
      {
        id: 'encap', title: 'Encapsulation: protecting the rules',
        html: `<div class="table-wrap"><table><tr><th>Pillar</th><th>One sentence</th><th>Java tools</th></tr>
<tr><td><b>Encapsulation</b></td><td>an object protects its own data so it can never be in an invalid state</td><td>private, packages, methods that check</td></tr>
<tr><td><b>Inheritance</b></td><td>a class is a special kind of another and reuses its behaviour</td><td>extends, super</td></tr>
<tr><td><b>Polymorphism</b></td><td>one call, different behaviour depending on the real object</td><td>overriding, interfaces</td></tr>
<tr><td><b>Abstraction</b></td><td>users see <i>what</i> something does, not <i>how</i></td><td>abstract classes, interfaces</td></tr></table></div>
<p>A private field with a public getter <b>and</b> setter that checks nothing is hardly better than a public field. Real encapsulation offers <b>operations</b> (<code>deposit</code>, <code>withdraw</code>) that keep the object’s rules true, not raw access (<code>setBalance</code>).</p>
${predict('m8-leak', code`
import java.util.*;

class Team {
    private final List<String> members = new ArrayList<>();
    private final int[] scores = {1, 2, 3};
    void add(String m) { if (members.size() < 2) members.add(m); }
    List<String> getMembers() { return members; }
    int[] getScores() { return scores; }
    List<String> view() { return Collections.unmodifiableList(members); }
}
public class Main {
    public static void main(String[] args) {
        Team t = new Team();
        t.add("A"); t.add("B"); t.add("C");
        t.getMembers().add("D");
        t.getScores()[0] = 99;
        System.out.println(t.getMembers() + " " + t.getScores()[0]);
        try { t.view().add("E"); } catch (UnsupportedOperationException e) { System.out.println("refused"); }
        List<String> v = t.view();
        t.getMembers().clear();
        System.out.println(v);
    }
}`, '<p>The limit of 2 is bypassed: the getter hands out the <b>internal list itself</b>. <code>private final</code> protects the variable, not the object it points to. Return a copy (<code>List.copyOf(members)</code>), or a read-only view. The last line shows the difference: a view reflects later changes, a copy does not.</p>')}`
      },
      {
        id: 'inherit', title: 'Inheritance: what the child gets',
        html: `<div class="table-wrap"><table><tr><th>Member of the parent</th><th>In the child</th></tr>
<tr><td>public, protected members</td><td>inherited</td></tr>
<tr><td>package-private members</td><td>inherited only if the child is in the same package</td></tr>
<tr><td><b>private</b> members</td><td>not inherited, so not accessible by name. But the private <b>fields still exist inside</b> every child object, and inherited methods use them.</td></tr>
<tr><td>constructors</td><td>not inherited, but called through <code>super(...)</code></td></tr>
<tr><td>static members</td><td>accessible through the child name; they can be hidden, not overridden</td></tr></table></div>
<ul><li>A class extends exactly <b>one</b> class (<code>Object</code> if you write nothing) and implements any number of interfaces.</li>
<li>Why no multiple class inheritance? The <b>diamond problem</b>: if B and C both inherit from A and change it, which version and which copy of A’s fields does a class D with both parents get?</li>
<li><code>final</code> classes cannot be extended. <code>sealed</code> classes list who may (Module 18).</li></ul>
<h3>Overriding, overloading, hiding</h3>
<div class="table-wrap"><table><tr><th></th><th>Overriding</th><th>Overloading</th><th>Hiding</th></tr>
<tr><td>What</td><td>child redefines an inherited instance method</td><td>same name, different parameters</td><td>child declares a static method or a field with the same name</td></tr>
<tr><td>Parameters</td><td>identical</td><td>must differ</td><td>identical (methods)</td></tr>
<tr><td>Return type</td><td>same or a subtype</td><td>anything</td><td>same or a subtype (methods)</td></tr>
<tr><td>Decided by</td><td><b>object type</b>, at run time</td><td><b>declared types</b>, at compile time</td><td><b>declared type</b>, at compile time</td></tr>
<tr><td>Also called</td><td>runtime polymorphism</td><td>compile-time polymorphism</td><td></td></tr></table></div>`
      },
      {
        id: 'rules', title: 'The overriding rules',
        html: `<ol><li>Same name and same parameter types (after generics are erased).</li>
<li>Return type: identical for primitives and void; for references the same or a <b>subtype</b> (“covariant return”).</li>
<li>Access: the same or <b>wider</b>. private &lt; package &lt; protected &lt; public.</li>
<li><b>Checked</b> exceptions: the same, narrower, fewer, or none. Unchecked: anything.</li>
<li><code>final</code>, <code>static</code> and <code>private</code> methods cannot be overridden. Constructors cannot either.</li>
<li>An instance method cannot replace a static one, or the other way round: compile error.</li></ol>
<p><b>One idea explains rules 2–4:</b> code that holds a parent reference was compiled against the parent’s promise. The child may promise <i>more</i>, never less. This is the <b>Liskov Substitution Principle</b>.</p>
<div data-widget="quiz" data-id="jm8a"></div>
${tip('Always write @Override', `<p>It changes nothing at run time, but the compiler then checks that you really override something. Without it, <code>equals(Student s)</code>, <code>tostring()</code> or a wrong parameter type silently creates a <b>new</b> method that is never called.</p>`)}
${predict('m8-notoverride', code`
class Animal {
    private String secret() { return "animal secret"; }
    String reveal() { return secret(); }
    static String kind() { return "animal"; }
    String eat(Object food) { return "eats anything"; }
}
class Cat extends Animal {
    String secret() { return "cat secret"; }
    static String kind() { return "cat"; }
    String eat(String food) { return "eats " + food; }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Cat();
        System.out.println(a.reveal());
        System.out.println(a.kind() + " " + Cat.kind());
        System.out.println(a.eat("fish"));
        System.out.println(((Cat) a).eat("fish"));
    }
}`, '<p>Three methods that look overridden and are not. <code>secret</code> is private in Animal, so Cat’s is a new, unrelated method. <code>kind</code> is static, so it is hidden: the declared type decides. <code>eat(String)</code> has a different parameter, so it is an <b>overload</b> that is invisible through an Animal reference. Adding <code>@Override</code> to any of the three would be a compile error.</p>')}
${predict('m8-weaker', code`
class A { public void run() { } }
class B extends A {
    void run() { }
}
public class Main { public static void main(String[] args) { new B().run(); } }`, '<p>javac’s next line gives the reason: “attempting to assign weaker access privileges; was public”. This is also the most common error when implementing an interface: interface methods are public, so the implementation must say <code>public</code>.</p>', { ce: true })}
${run('m8-covariant', code`
class Shape {
    Shape copy() { return new Shape(); }
    void save() throws java.io.IOException { System.out.println("saving shape"); }
}
class Circle extends Shape {
    int r = 3;
    @Override Circle copy() { Circle c = new Circle(); c.r = r; return c; }   // subtype
    @Override public void save() { System.out.println("saving circle"); }     // wider access, no exception
}
public class Main {
    public static void main(String[] args) {
        Circle c = new Circle().copy();       // no cast needed
        c.save();                             // no try/catch needed: Circle.save promises nothing
        System.out.println(c.r);
        Shape s = c;
        try { s.save(); }                     // the compiler checks Shape's promise
        catch (java.io.IOException e) { System.out.println("never here"); }
    }
}`, { note: '<p>For covariant returns the compiler also creates a hidden <b>bridge method</b> <code>Shape copy()</code> in Circle that calls the real one, because the JVM matches methods by exact return type. The same trick makes generics work with overriding.</p>' })}`
      },
      {
        id: 'binding', title: 'Static and dynamic binding',
        html: `<p>Every method call is decided in <b>two steps</b>. Mixing them up is the reason most polymorphism questions go wrong.</p>
<ol><li><b>Compiler:</b> looks at the <b>declared</b> types of the reference and the arguments, and fixes one <b>signature</b>, such as <code>meet(Animal)</code>.</li>
<li><b>JVM:</b> looks at the <b>real class of the object</b> before the dot, and runs the most specific override of <b>that signature</b>.</li></ol>
<div data-trace="jm8-dispatch"></div>
<div class="table-wrap"><table><tr><th>Bound at compile time</th><th>Bound at run time</th></tr>
<tr><td>static methods, private methods, constructors, <code>super.m()</code></td><td>all other instance methods (final ones cannot differ)</td></tr>
<tr><td>fields</td><td></td></tr>
<tr><td>which <b>overload</b></td><td>which <b>override</b></td></tr></table></div>
<div data-widget="quiz" data-id="jm8b"></div>
${note('How the JVM finds the method: vtable', `<p>For each class the JVM builds a table of its overridable methods, the <b>vtable</b>. A child’s table starts as a copy of the parent’s; overriding replaces the entry in the <b>same slot</b>, and new methods are added at the end. <code>invokevirtual</code> then takes the object’s class from its header, reads the known slot and jumps: constant time, however deep the hierarchy. Interface calls (<code>invokeinterface</code>) need a small extra lookup. The JIT often goes further: if only one implementation has been loaded, it calls it directly or inlines it, so “virtual calls are slow” is mostly a myth.</p>
<pre class="out diagram">Animal vtable          Dog vtable
 0 toString  (Object)   0 toString  (Object)
 1 name      Animal     1 name      Dog      ◄ replaced, same slot
 2 meet(A)   Animal     2 meet(A)   Dog      ◄ replaced, same slot
                        3 meet(Dog) Dog      ◄ new</pre>`)}`
      },
      {
        id: 'cast', title: 'Upcasting, downcasting, instanceof',
        html: `<ul><li><b>Upcast</b> (child → parent): automatic and always safe. The object does not change; you only see less of it.</li>
<li><b>Downcast</b> (parent → child): needs a cast. It compiles if it <i>could</i> be true and is checked at run time: <code>ClassCastException</code> if it is wrong.</li>
<li>A cast between <b>unrelated classes</b> does not compile. A cast to an <b>interface</b> usually does, because some subclass might implement it (unless the class is final).</li>
<li><code>x instanceof T</code> is false for null. With a pattern (Java 16+): <code>if (a instanceof Dog d &amp;&amp; d.age &gt; 3)</code> tests, casts and names in one step.</li></ul>
${run('m8-cast', code`
import java.util.*;

class Animal { }
class Dog extends Animal { String bark() { return "woof"; } }
class Puppy extends Dog { }
class Cat extends Animal { }
public class Main {
    static String test(Object o) {
        if (!(o instanceof Dog d)) return "not a dog";
        return d.bark() + (d.getClass() == Dog.class ? " exactly Dog" : " a subclass: " + d.getClass().getSimpleName());
    }
    public static void main(String[] args) {
        for (Object o : new Object[]{new Dog(), new Puppy(), new Cat(), null}) System.out.println(test(o));
        Animal a = new Cat();
        try { Dog d = (Dog) a; }
        catch (ClassCastException e) { System.out.println("ClassCastException"); }
        Dog none = (Dog) (Animal) null;            // casting null always works
        System.out.println(none);
        Runnable r = null;
        try { r = (Runnable) a; } catch (ClassCastException e) { System.out.println("compiles, fails at run time"); }
    }
}`, { note: '<p><code>instanceof</code> accepts subclasses; <code>getClass() ==</code> does not. That difference matters when you write <code>equals</code> (Module 9).</p>' })}
${tip('Many instanceof checks are a warning sign', `<p>A chain like <code>if (s instanceof Circle) … else if (s instanceof Square) …</code> must be changed for every new shape. Usually an overridden method <code>s.area()</code> belongs there. The exception is a closed set of types, with sealed interfaces and pattern switch (Module 18).</p>`)}`
      },
      {
        id: 'abstract', title: 'Abstraction: abstract class or interface?',
        html: `<div class="table-wrap"><table><tr><th></th><th>Abstract class</th><th>Interface</th></tr>
<tr><td>How many can a class have?</td><td>one</td><td>many</td></tr>
<tr><td>Instance fields (state)</td><td>yes</td><td>no, only <code>public static final</code> constants</td></tr>
<tr><td>Constructor</td><td>yes, run through <code>super()</code></td><td>no</td></tr>
<tr><td>Methods with a body</td><td>any</td><td><code>default</code>, <code>static</code> (8+), <code>private</code> (9+)</td></tr>
<tr><td>Method access</td><td>any</td><td>public (or private helpers)</td></tr>
<tr><td>Works with lambdas</td><td>no</td><td>yes, with one abstract method</td></tr>
<tr><td>Expresses</td><td>“is a kind of”, with shared state and code</td><td>“can do”, a capability across unrelated classes</td></tr></table></div>
<p><b>How to choose:</b> start with an interface. Use an abstract class when subclasses share <b>fields</b> or a constructor. You can combine both, as the JDK does: <code>List</code> (interface) and <code>AbstractList</code> (abstract class with most of the work done).</p>
<h3>Default methods and conflicts</h3>
<p>Default methods were added in Java 8 so interfaces such as <code>Collection</code> could gain <code>stream()</code> without breaking every existing implementation. The rules, in order:</p>
<ol><li><b>Class wins:</b> a method from a class (even an abstract one) beats any interface default.</li>
<li><b>Most specific interface wins:</b> if B extends A and both have the default, B’s is used.</li>
<li><b>Otherwise you must choose:</b> compile error until the class overrides it. <code>A.super.m()</code> calls a specific one.</li></ol>
<div data-widget="quiz" data-id="jm8c"></div>
<div data-widget="quiz" data-id="jm8d"></div>
${run('m8-default', code`
interface Walker { default String move() { return "walk"; } }
interface Swimmer { default String move() { return "swim"; } }
interface FastSwimmer extends Swimmer { default String move() { return "swim fast"; } }
class Duck implements Walker, Swimmer {
    @Override public String move() { return Walker.super.move() + " and " + Swimmer.super.move(); }
}
class Fish implements Swimmer, FastSwimmer { }              // rule 2: FastSwimmer is more specific
class Robot { public String move() { return "roll"; } }
class RoboDuck extends Robot implements Walker { }          // rule 1: the class wins
public class Main {
    public static void main(String[] args) {
        System.out.println(new Duck().move());
        System.out.println(new Fish().move());
        System.out.println(new RoboDuck().move());
    }
}`)}
${predict('m8-objdefault', code`
interface Named {
    default String toString() { return "named"; }
}
public class Main { public static void main(String[] args) { } }`, '<p>An interface may not give a default for a method of <code>java.lang.Object</code>. Because “class wins”, it could never be used: every class already gets <code>toString</code> from Object.</p>', { ce: true })}`
      },
      {
        id: 'compose', title: 'When inheritance is the wrong tool',
        html: `<p>Inheritance ties the child to the parent’s <b>implementation</b>, not just its public methods. A change in the parent, or a detail you did not know, can break the child. The classic example, from <i>Effective Java</i>:</p>
${predict('m8-fragile', code`
import java.util.*;

class CountingSet<E> extends HashSet<E> {
    int added = 0;
    @Override public boolean add(E e) { added++; return super.add(e); }
    @Override public boolean addAll(Collection<? extends E> c) { added += c.size(); return super.addAll(c); }
}
public class Main {
    public static void main(String[] args) {
        CountingSet<String> s = new CountingSet<>();
        s.addAll(List.of("a", "b", "c"));
        System.out.println(s.size() + " elements, counted " + s.added);
    }
}`, '<p>The inherited <code>addAll</code> calls <code>add</code> for each element, and dynamic dispatch sends those calls to <b>our</b> <code>add</code>. So each element is counted twice. Nothing in the public contract told us that. The fix is <b>composition</b>: hold a <code>Set</code> in a private field and forward the calls.</p>')}
<div class="table-wrap"><table><tr><th>Use inheritance when…</th><th>Use composition when…</th></tr>
<tr><td>the child truly <b>is a</b> parent everywhere the parent is used</td><td>you only want to <b>reuse</b> some code (“has a”)</td></tr>
<tr><td>the parent was designed for extension, or is yours</td><td>the parent is someone else’s concrete class</td></tr>
<tr><td>the relation never changes</td><td>behaviour should be swappable at run time</td></tr></table></div>
<p>Known mistakes in the JDK itself: <code>Stack extends Vector</code> (you can insert into the middle of a stack) and <code>Properties extends Hashtable</code>. The textbook one is <code>Square extends Rectangle</code>: setting the width of a square must change its height, which breaks code written for rectangles.</p>`
      },
      {
        id: 'drills', title: '🎯 Predict-the-output drills',
        html: `${predict('m8-d1', code`
class A {
    void f(Object o) { System.out.println("A-Object"); }
    void f(String s) { System.out.println("A-String"); }
}
class B extends A {
    @Override void f(Object o) { System.out.println("B-Object"); }
    void f(Integer i) { System.out.println("B-Integer"); }
}
public class Main {
    public static void main(String[] args) {
        A a = new B();
        Object s = "text";
        a.f(s);
        a.f("text");
        a.f(5);
        new B().f(5);
    }
}`, '<p>(1) The declared type of s is Object → signature f(Object) → B overrides it. (2) f(String) is chosen; B did not override it → A. (3) a is declared A, which has no f(Integer); 5 is boxed to fit f(Object) → B’s version. (4) Declared type B sees f(Integer).</p>')}
${predict('m8-d2', code`
class P {
    int v = 1;
    int get() { return v; }
    int twice() { return get() * 2; }
}
class Q extends P {
    int v = 10;
    @Override int get() { return v; }
    int parent() { return super.v + super.get(); }
}
public class Main {
    public static void main(String[] args) {
        P p = new Q();
        System.out.println(p.v + " " + p.get() + " " + p.twice());
        System.out.println(((Q) p).v + " " + ((P) (Q) p).v + " " + ((Q) p).parent());
    }
}`, '<p>Fields follow the declared type, methods follow the object. <code>twice</code> is written in P but calls Q’s <code>get()</code>. Casting changes which <b>field</b> you see, but never which method runs. <code>super.v + super.get()</code> = 1 + 1.</p>')}
${predict('m8-d3', code`
abstract class Report {
    Report() { System.out.println("Report ready"); }
    final void print() { header(); body(); footer(); }
    void header() { System.out.println("== report =="); }
    abstract void body();
    void footer() { System.out.println("== end =="); }
}
class Sales extends Report {
    @Override void body() { System.out.println("sales: 42"); }
    @Override void footer() { super.footer(); System.out.println("(sales dept)"); }
}
public class Main {
    public static void main(String[] args) {
        Report r = new Sales();
        r.print();
    }
}`, '<p>An abstract class does have a constructor, which runs for every concrete child. This is the <b>Template Method</b> pattern: the parent fixes the order in a <code>final</code> method, and children fill in the steps.</p>')}
${predict('m8-d4', code`
class Money {
    int amount;
    Money(int a) { amount = a; }
    public boolean equals(Money m) { return m != null && amount == m.amount; }
}
public class Main {
    public static void main(String[] args) {
        Money a = new Money(5), b = new Money(5);
        Object o = b;
        System.out.println(a.equals(b));
        System.out.println(a.equals(o));
        System.out.println(java.util.List.of(a).contains(b));
    }
}`, '<p><code>equals(Money)</code> <b>overloads</b> <code>equals(Object)</code>; it does not override it. With a declared type Object, or inside a collection, Object’s version runs and compares references. The parameter must be <code>Object</code>. <code>@Override</code> would have caught this.</p>')}
${predict('m8-d5', code`
class X { void go() throws Exception { System.out.println("X"); } }
class Y extends X { @Override void go() { System.out.println("Y"); } }
public class Main {
    public static void main(String[] args) {
        Y y = new Y();
        y.go();
        X x = y;
        x.go();
    }
}`, '<p><code>y.go()</code> is fine: Y.go declares nothing. <code>x.go()</code> on line 8 fails: “unreported exception Exception; must be caught or declared to be thrown”. The compiler checks the <b>declared</b> type’s promise, even though Y’s version would run.</p>', { ce: true })}
${predict('m8-d6', code`
interface Shape { double area(); }
public class Main {
    static double total(Shape... shapes) {
        double t = 0;
        for (Shape s : shapes) t += s.area();
        return t;
    }
    public static void main(String[] args) {
        Shape square = () -> 4;
        Shape rect = new Shape() {
            double w = 2, h = 3;
            public double area() { return w * h; }
        };
        System.out.println(total(square, rect, () -> 0.5));
        System.out.println(square instanceof Shape);
        System.out.println(total());
    }
}`, '<p>Polymorphism with no named classes: a lambda and an anonymous class both <i>are</i> Shapes. <code>total</code> works with shapes that did not exist when it was written, which is the point of programming to an interface.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Explain the four pillars with an example.', `<p>Use <b>one</b> example for all four. A payment system: <code>Account</code> keeps its balance private and changes it only through <code>withdraw</code>, which checks the rules (encapsulation). <code>PaymentMethod</code> is an interface with <code>pay(amount)</code>, so checkout does not know the details (abstraction). <code>CardPayment</code> and <code>MobilePayment</code> share code from <code>AbstractPayment</code> (inheritance). Checkout calls <code>method.pay(100)</code> and the right version runs (polymorphism).</p>`, ['Encapsulation vs abstraction? (Encapsulation protects the inside; abstraction decides what to show outside.)'])}
${iq('Can constructors be overridden?', `<p>No. Constructors are not inherited, and a constructor’s name is its class’s name, so a child cannot have a constructor with the parent’s name. They can be <b>overloaded</b>, and a child calls the parent’s with <code>super(...)</code>.</p>`)}
${iq('Can static methods be overridden?', `<p>No, they are <b>hidden</b>. A child may declare the same static method, but the declared type decides at compile time which one runs, so there is no polymorphism. <code>@Override</code> on it is a compile error. Static methods in <b>interfaces</b> are not even inherited: you must call <code>InterfaceName.method()</code>.</p>`)}
${iq('Can private methods be overridden? Final ones?', `<p>Private: no. The child cannot see it, so a method with the same signature is a new one, and the parent’s own code keeps calling its private version. Final: no, trying is a compile error.</p>`)}
${iq('Can an abstract class have a constructor? Can an interface?', `<p>An abstract class: <b>yes</b>. You cannot call it with <code>new</code>, but it runs through <code>super()</code> to initialise the shared fields. An interface: <b>no</b>. It has no instance fields to initialise.</p>`, ['Can an abstract class have no abstract methods? (Yes. It just cannot be instantiated.)', 'Can it be final? (No: abstract needs subclasses, final forbids them.)', 'Can an abstract method be private or static? (No: it must be overridable.)'])}
${iq('What happens if a parent reference points to a child object?', `<p>It is an upcast and always legal. Only members of the declared (parent) type can be called. Overridden instance methods run the child’s version. Fields and static methods come from the parent type. To use child-only members, downcast after an <code>instanceof</code> check.</p>`)}
${iq('Overloading vs overriding?', `<p>Overloading: same name, different parameters, chosen at compile time from the declared argument types. Overriding: same signature in a subclass, chosen at run time from the real object. The return type alone cannot distinguish overloads.</p>`, ['Can main be overloaded? (Yes, but the JVM starts only the standard one.)', 'Can you override and change the return type? (Only to a subtype.)'])}
${iq('Why does Java not support multiple inheritance of classes?', `<p>Because of the diamond problem: two parents may bring different versions of the same method and duplicate state. Interfaces are allowed because they carry no instance state, and conflicts between default methods must be settled explicitly by the class.</p>`)}
${iq('Abstract class vs interface after Java 8?', `<p>The gap is smaller, since interfaces can have default, static and private methods. What remains: only an abstract class can have instance fields, constructors and non-public methods; a class can implement many interfaces but extend one class; and only interfaces work with lambdas. Rule: an interface for a capability or a public contract, an abstract class for shared state and code.</p>`)}
${iq('What is dynamic method dispatch? How is it implemented?', `<p>Choosing the overriding method at run time from the actual object. HotSpot uses a vtable per class: overriding replaces the entry in the same slot, so a call is a constant-time table lookup. The JIT often removes even that by inlining when only one implementation is loaded.</p>`)}
${iq('Why prefer composition over inheritance?', `<p>Inheritance exposes the child to the parent’s implementation details (the double-counting set), fixes the relation at compile time, and uses up the only superclass. Composition depends only on public behaviour, lets you swap the part at run time, and is easier to test. Use inheritance when there is a real “is a” and the child can stand in for the parent everywhere.</p>`, ['What is the Liskov Substitution Principle?', 'Why is Square extends Rectangle a problem?'])}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m8-p-pay', 'Payroll: abstract class + interface + polymorphism', `<p>Employees have a name and an id. <code>Salaried</code> earns a monthly salary, <code>Hourly</code> earns rate × hours, with 1.5× pay above 160 hours, and <code>Manager</code> is Salaried plus a bonus. Some employees are <code>Taxable</code> (10% of pay). Print a payslip for each, and the totals, without any <code>instanceof</code> chain over employee types.</p>`, code`
import java.util.*;

interface Taxable {
    double RATE = 0.10;
    double pay();
    default double tax() { return pay() * RATE; }
}
abstract class Employee {
    private static int next = 1;
    private final int id = next++;
    private final String name;
    protected Employee(String name) { this.name = Objects.requireNonNull(name); }
    public abstract double pay();
    @Override public String toString() {
        return String.format("#%d %-6s %-9s %9.2f", id, name, getClass().getSimpleName(), pay());
    }
}
class Salaried extends Employee implements Taxable {
    private final double salary;
    Salaried(String name, double salary) { super(name); this.salary = salary; }
    @Override public double pay() { return salary; }
}
class Manager extends Salaried {
    private final double bonus;
    Manager(String name, double salary, double bonus) { super(name, salary); this.bonus = bonus; }
    @Override public double pay() { return super.pay() + bonus; }
}
class Hourly extends Employee {
    private final double rate; private final int hours;
    Hourly(String name, double rate, int hours) { super(name); this.rate = rate; this.hours = hours; }
    @Override public double pay() { return rate * (Math.min(hours, 160) + 1.5 * Math.max(0, hours - 160)); }
}
public class Main {
    public static void main(String[] args) {
        List<Employee> staff = List.of(new Salaried("Rafi", 50000), new Manager("Mitu", 70000, 5000), new Hourly("Tania", 200, 170));
        double total = 0, tax = 0;
        for (Employee e : staff) {
            System.out.println(e);
            total += e.pay();
            if (e instanceof Taxable t) tax += t.tax();      // asks for a capability, not a concrete type
        }
        System.out.printf("total %.2f tax %.2f%n", total, tax);
    }
}`, { num: 'P1', sub: 'the classic OOP lab, done well', level: 'basic', explain: '<p>Adding a new kind of employee needs one new class and no change in main. <code>tax()</code> is written once in the interface and uses the right <code>pay()</code> through dispatch, so a Manager is taxed on the bonus too.</p>' })}
${prob('m8-p-set', 'Fix the counting set with composition', `<p>Rewrite <code>CountingSet</code> so the count is right, whatever <code>HashSet</code> does internally, and so that it works with any <code>Set</code>.</p>`, code`
import java.util.*;

class CountingSet<E> {
    private final Set<E> inner;                    // has a, not is a
    private int attempts;
    CountingSet(Set<E> inner) { this.inner = inner; }
    boolean add(E e) { attempts++; return inner.add(e); }
    boolean addAll(Collection<? extends E> c) { attempts += c.size(); return inner.addAll(c); }
    int size() { return inner.size(); }
    int attempts() { return attempts; }
    @Override public String toString() { return inner.toString(); }
}
public class Main {
    public static void main(String[] args) {
        CountingSet<String> h = new CountingSet<>(new LinkedHashSet<>());
        h.addAll(List.of("c", "a", "b"));
        h.add("a");
        System.out.println(h + " size " + h.size() + " attempts " + h.attempts());
        CountingSet<String> t = new CountingSet<>(new TreeSet<>());
        t.addAll(List.of("c", "a", "b"));
        System.out.println(t + " attempts " + t.attempts());
    }
}`, { num: 'P2', sub: 'composition and forwarding', level: 'medium', explain: '<p>When <code>inner.addAll</code> calls <code>add</code>, it calls <b>its own</b> add, not ours, so nothing is counted twice. The same wrapper works with a TreeSet or any other Set. This is the <b>Decorator</b> idea; a full version would implement <code>Set&lt;E&gt;</code> and forward every method.</p>' })}
${prob('m8-p-strategy', 'Swap behaviour at run time', `<p>A <code>Duck</code> can fly and make a sound in different ways, and may <b>change</b> how it flies during its life (a hurt duck cannot fly). Design it without a subclass per combination.</p>`, code`
interface Fly { String fly(); }
interface Sound { String make(); }
class Duck {
    private final String name;
    private Fly fly;
    private final Sound sound;
    Duck(String name, Fly fly, Sound sound) { this.name = name; this.fly = fly; this.sound = sound; }
    void setFly(Fly fly) { this.fly = fly; }
    void show() { System.out.println(name + ": " + fly.fly() + ", " + sound.make()); }
}
public class Main {
    static final Fly WINGS = () -> "flies with wings", CANNOT = () -> "cannot fly";
    static final Sound QUACK = () -> "quack", SQUEAK = () -> "squeak";
    public static void main(String[] args) {
        Duck wild = new Duck("Mallard", WINGS, QUACK), rubber = new Duck("Rubber", CANNOT, SQUEAK);
        wild.show();
        rubber.show();
        wild.setFly(CANNOT);
        wild.show();
    }
}`, { num: 'P3', sub: 'strategy pattern, composition', level: 'medium', hint: '<p>“How it flies” is a thing the duck <b>has</b>.</p>', explain: '<p>With inheritance, f ways to fly and s sounds would need up to f × s classes, and an object can never change its class. With composition you need f + s small parts, combined freely and replaceable at run time.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Explain the four pillars with one example, and encapsulation vs abstraction.</li>
<li>Find the leak in a class with private fields and a getter that returns a list.</li>
<li>Recite the overriding rules and the one idea behind them.</li>
<li>Solve any “which method runs?” question with the two steps: compiler picks the signature, JVM picks the override.</li>
<li>Say what fields, static methods and private methods do with a parent reference.</li>
<li>Apply the three default-method conflict rules.</li>
<li>Choose between an abstract class and an interface, and defend the choice.</li>
<li>Explain the double-counting set and fix it.</li></ul>
<p>The six OOP traps on the <a href="#/mastery">roadmap</a> are all answered here. Tick the ones you can say out loud.</p>
${J.doneButton('jm-08')}`
      }
    ]
  });
})();

// Abstract Class & Interface: CT / final notes. Built from Lecture 5, the two readings and the past finals.
// Every program here is compiled and run by verify/jm.js; outputs live in jm-outputs.js.
(function () {
  const { code, page } = OOP;
  const { run, predict, iq, prob, trap, tip, note, c } = OOP.JM;
  const Qz = OOP.Widgets.quizzes;
  const quiz = id => '<div data-widget="quiz" data-id="' + id + '"></div>';
  const q = (id, text) => '<a href="#/q/' + id + '">' + text + '</a>';

  Qz.ai1 = { q: '<p>Which one is <b>legal</b>?</p>', opts: ['<code>new Animal()</code> where Animal is abstract', '<code>Animal a = new Bird();</code> where Animal is abstract', 'An abstract method with an empty body <code>{ }</code>', 'A normal class containing an abstract method'], ans: 1, why: 'Only creating an object of the abstract class is forbidden. A <b>reference</b> of that type is fine, and is how polymorphism works.' };
  Qz.ai2 = { q: '<p>An abstract class has 3 abstract methods. A normal class extends it and implements 2. What happens?</p>', opts: ['It compiles; calling the third does nothing', 'Runtime error when the third is called', 'Compile error unless the child is also declared abstract', 'Java supplies an empty third method'], ans: 2, why: 'A concrete class must have a body for <b>every</b> inherited abstract method. The two fixes are: write the third method, or mark the child <code>abstract</code>.' };
  Qz.ai3 = { q: '<p><code>interface I { int MAX = 5; }</code>. What is MAX really?</p>', opts: ['<code>private int</code>', '<code>public static final int</code>', '<code>protected int</code>', 'An instance variable each object gets'], ans: 1, why: 'The compiler adds <code>public static final</code>. So it must be initialised, it is shared, and it can never be changed.' };
  Qz.ai4 = { q: '<p>Which header is correct?</p>', opts: ['<code>class X implements A extends B</code>', '<code>class X extends B implements A, C</code>', '<code>interface X implements A</code>', '<code>class X extends B, D</code>'], ans: 1, why: '<b>extends</b> first (one class only), then <b>implements</b> (any number). An interface <b>extends</b> another interface.' };
  Qz.ai5 = { q: '<p>Several unrelated classes (Bird, Airplane, Kite) can all fly, each in its own way, with nothing else in common. Flyable should be…</p>', opts: ['a concrete parent class', 'an abstract class', 'an interface', 'a final class'], ans: 2, why: 'No shared fields or code, and the classes are not related. That is a <b>capability</b>, so an interface. It also leaves each class free to extend its own parent.' };
  Qz.ai6 = { q: '<p><code>Flyable f = new Bird();</code> and Bird has an extra method <code>sing()</code>. What does <code>f.sing()</code> do?</p>', opts: ['Runs Bird.sing()', 'Compile error', 'ClassCastException', 'Prints nothing'], ans: 1, why: 'The compiler looks only at the <b>reference type</b>. Flyable has no sing(). Write <code>((Bird) f).sing()</code>.' };

  page('abstract-interface', {
    title: '🧩 Abstract Class &amp; Interface',
    intro: `<p class="muted">For the CT and the final. It follows Lecture 5, adds what the two readings contribute, and is weighted by what the past papers ask. Every program was compiled and run with Java 21.</p>
<div class="grid cols-3"><a class="card tile" href="#/questions/abstract"><h3>📝 Past questions</h3><p>All final questions on this topic, plus the ones from the mids, solved.</p></a>
<a class="card tile" href="#/practice-abstract"><h3>✍️ Practice problems</h3><p>The course practice sets and Problem Set 07.</p></a>
<a class="card tile" href="#/learn/abstract-interface/mock"><h3>⏱️ Mock CTs</h3><p>Two mocks in the style of the real questions.</p></a></div>`,
    sections: [
      {
        id: 'plan', title: '1. What will be asked, and how to prepare',
        html: `<p>I went through 26 final papers (Summer 2016 to Spring 2026). <b>21 of them</b> ask about this topic, and it has appeared in <b>every final since Fall 2021</b>, nearly always as <b>Question 1</b>. I have no past CT paper for this topic, so the finals and mids are the best guide to the CT.</p>
<div class="table-wrap"><table><tr><th>Question type</th><th>Where it was asked</th></tr>
<tr><td><b>1. Write the concrete class</b>: extends an abstract class and/or implements interfaces</td><td>${q('f261-q1', 'Sp26')}, ${q('f252-q1', 'Su25')}, ${q('f251-q3', 'Sp25')}, ${q('f243-q1', 'Fa24')}, ${q('f242-q1', 'Su24')}, ${q('f241-q1a', 'Sp24')}, ${q('f233-q1a', 'Fa23')}, ${q('f232-q1a', 'Su23')}, ${q('f231-q1', 'Sp23')}, ${q('f213-q1a', 'Fa21')}</td></tr>
<tr><td><b>2. An interface that extends interfaces</b></td><td>${q('f252-q1', 'Su25')}, ${q('f251-q3', 'Sp25')}, ${q('f243-q1', 'Fa24')}, ${q('f242-q1', 'Su24')}, ${q('f222-q1', 'Su22')}, ${q('f213-q1a', 'Fa21')}</td></tr>
<tr><td><b>3. Complete the code to match main and its output</b></td><td>${q('f261-q1', 'Sp26')}, ${q('f253-q1b', 'Fa25 = Fa23, same question')}, ${q('f252-q1', 'Su25')}, ${q('f211-q6', 'Sp21')}, ${q('f181-q2b', 'Sp18')}, ${q('f172-q4', 'Su17')}</td></tr>
<tr><td><b>4. Anonymous inner class</b> from an interface or abstract class</td><td>${q('f231-q6a', 'Sp23')}, ${q('f221-q1b', 'Sp22')}, ${q('f213-q1c', 'Fa21')}, ${q('f191-q1a', 'Sp19')}, ${q('f183-q1b', 'Fa18')}, ${q('f182-q3b', 'Su18')}</td></tr>
<tr><td><b>5. Find and fix the error</b></td><td>${q('f253-q1a', 'Fa25')}, ${q('f211-q4b', 'Sp21')}, ${q('f162-q2b', 'Su16')}; mids ${q('191-q6b', 'Sp19')}, ${q('182-q1d', 'Su18')}</td></tr>
<tr><td><b>6. Short theory</b>: abstraction, abstract vs interface, which one and why</td><td>${q('f231-q1', 'Sp23')}, ${q('f222-q1', 'Su22')}, ${q('f172-q4', 'Su17')}; mids ${q('232-q5a', 'Su23')}, ${q('233-q5', 'Fa23')}</td></tr></table></div>
${tip('If you have little time', `<ol><li>Read sections 3, 4 and 6 (rules) and the <a href="#/learn/abstract-interface/method">5-step method</a>.</li>
<li>Write these on paper without looking: ${q('f261-q1', 'Spring 2026 Q1')}, ${q('f252-q1', 'Summer 2025 Q1')}, ${q('f243-q1', 'Fall 2024 Q1')}, ${q('f233-q1a', 'Fall 2023 Q1(a)')}.</li>
<li>Say the <a href="#/learn/abstract-interface/theory">theory answers</a> out loud.</li><li>Do one <a href="#/learn/abstract-interface/mock">mock CT</a> under time.</li></ol>`)}`
      },
      {
        id: 'abstraction', title: '2. Abstraction',
        html: `<p><b>Abstraction</b> is hiding the implementation details and showing only the functionality to the user. The user knows <b>what</b> an object does, not <b>how</b> it does it.</p>
<p><b>Example from the lecture:</b> a car. You use the steering wheel, the brake and the accelerator. You do not need to know how the engine works.</p>
<p>Java gives two ways to achieve it: <b>abstract classes</b> and <b>interfaces</b>.</p>
<h3>Abstraction vs encapsulation</h3>
<div class="table-wrap"><table><tr><th></th><th>Abstraction</th><th>Encapsulation</th></tr>
<tr><td>Question it answers</td><td><b>What</b> should the object do?</td><td><b>How</b> is it kept safe inside?</td></tr>
<tr><td>Hides</td><td>details and complexity</td><td>the data</td></tr>
<tr><td>Level</td><td>design (a way of thinking about the model)</td><td>implementation</td></tr>
<tr><td>Done with</td><td>abstract classes, interfaces</td><td>private fields and methods, getters/setters</td></tr></table></div>
<p><b>Advantages:</b> less complexity for the user, less repeated code, and you can change the hidden part without breaking the code that uses it. <b>Cost:</b> more classes to write and read, so it is not worth it for something tiny.</p>`
      },
      {
        id: 'abstract', title: '3. Abstract class',
        html: `<p>An <b>abstract class</b> is an incomplete class, declared with <code>abstract</code>. An <b>abstract method</b> has a header and no body. This is the lecture’s Animal example:</p>
${run('fa-animal', code`
abstract class Animal {
    String name, color;
    double weight;
    Animal() { this("unknown"); }
    Animal(String name) { this(name, "no color", 0); }
    Animal(String name, String color, double weight) {
        this.name = name;
        this.color = color;
        this.weight = weight;
    }
    void eat() {                      // concrete: shared by every animal
        System.out.println(name + " eats.");
    }
    abstract void makeSound();        // abstract: each animal must decide
}
class Bird extends Animal {
    Bird() { super("Bird"); }
    @Override
    void makeSound() { System.out.println("Chirp"); }
}
class Tiger extends Animal {
    Tiger() { super("Tiger"); }
    @Override
    void makeSound() { System.out.println("Roar"); }
}
public class Main {
    public static void main(String[] args) {
        Animal b = new Bird();        // abstract type as a reference
        Animal t = new Tiger();
        b.eat();
        t.eat();
        b.makeSound();
        t.makeSound();
    }
}`)}
<h3>The rules</h3><ol>
<li>It <b>cannot be instantiated</b>: <code>new Animal()</code> is a compile error. <code>Animal a;</code> and <code>Animal[] zoo = new Animal[5];</code> are fine, because they create references, not Animal objects.</li>
<li>It can have <b>zero or more</b> abstract methods. But one abstract method forces the class to be abstract.</li>
<li>It <b>can</b> have instance variables, constructors, static methods and concrete methods, even a <code>main</code>.</li>
<li>The first <b>concrete</b> child must implement <b>all</b> inherited abstract methods, or be declared abstract itself.</li>
<li>An abstract method ends with <code>;</code> and has no braces. <code>void m() {}</code> has a body (an empty one), so it is not abstract.</li></ol>
${quiz('ai1')}
<h3>Why have one?</h3><ul>
<li>To keep common attributes and behaviour in one place.</li><li>To <b>force</b> children to override certain methods.</li>
<li>To stop people creating objects that make no sense (what does a plain “Animal” sound like?).</li><li>To serve as a common reference type.</li></ul>
<h3>If it can’t be instantiated, why does it have a constructor?</h3>
<p>To initialise its own fields when a <b>child</b> object is created. The child’s constructor always calls a parent constructor first, through <code>super(...)</code>.</p>
${predict('fa-ctor', code`
abstract class Shape {
    Shape() { System.out.println("Shape constructor"); }
    void print() { System.out.println("area = " + area()); }
    abstract double area();
}
class Circle extends Shape {
    double r;
    Circle(double r) {
        System.out.println("Circle constructor");
        this.r = r;
    }
    double area() { return 3 * r * r; }
}
public class Main {
    public static void main(String[] args) {
        Shape s = new Circle(2);
        s.print();
    }
}`, '<p>No <code>super()</code> is written, so Java adds it as the first line: Shape’s constructor runs first. <code>print()</code> is written once in Shape and calls the abstract <code>area()</code>; the object is a Circle, so Circle’s version runs.</p>')}
<h3>What you may not combine with <code>abstract</code></h3>
<div class="table-wrap"><table><tr><th>Illegal</th><th>Why</th></tr>
<tr><td><code>abstract final</code></td><td>abstract means it must be extended/overridden; final means it can’t be</td></tr>
<tr><td><code>private abstract</code> method</td><td>a child can’t see it, so it can’t override it</td></tr>
<tr><td><code>static abstract</code> method</td><td>static methods are not overridden, and could be called with no object</td></tr>
<tr><td><code>abstract</code> constructor</td><td>constructors are not inherited</td></tr></table></div>
<h3>Drill: does it compile?</h3>
${predict('fa-ce-missing', code`
abstract class Vehicle {
    abstract void start();
    abstract void stop();
}
class Car extends Vehicle {
    void start() { System.out.println("start"); }
}
public class Main {
    public static void main(String[] args) {
        Vehicle v = new Car();
        v.start();
    }
}`, '<p>Car owes <code>stop()</code>. It does not matter that main never calls it. Two fixes: implement stop(), or write <code>abstract class Car</code> (and then main can’t create a Car). Choosing the second fix was exactly ' + q('f253-q1a', 'Fall 2025 Q1(a)') + '.</p>', { ce: true })}
${quiz('ai2')}
${predict('fa-ce-super', code`
abstract class Processor {
    String id;
    Processor(String id) { this.id = id; }
    abstract void process();
}
class Adder extends Processor {
    void process() { System.out.println("Adding"); }
}
public class Main {
    public static void main(String[] args) {
        new Adder().process();
    }
}`, '<p>Every abstract method is implemented, but Processor has no no-arg constructor, so the hidden <code>super()</code> fails. Adder needs <code>Adder(String id) { super(id); }</code>. Papers do not remind you about this: see ' + q('f251-q3', 'Spring 2025 Q3') + '.</p>', { ce: true })}
<h3>Step through one</h3><div data-trace="op-abstract"></div>`
      },
      {
        id: 'interface', title: '4. Interface',
        html: `<p>An <b>interface</b> is a contract: it lists what a class must be able to do. A class that writes <code>implements</code> signs the contract. The lecture’s example:</p>
${run('fa-flyable', code`
interface Flyable {
    String media = "Sky";             // public static final
    void fly();                       // public abstract
    boolean needFuel();
}
interface Floatable {
    boolean canFloat();
}
class Bird implements Flyable {
    public void fly() { System.out.println("Bird can fly in the " + media); }
    public boolean needFuel() { return false; }
}
class Airplane implements Flyable, Floatable {      // two contracts
    public void fly() { System.out.println("Plane can fly in the " + Flyable.media); }
    public boolean needFuel() { return true; }
    public boolean canFloat() { return false; }
}
public class Main {
    static void test(Flyable f) {                   // accepts ANYTHING that can fly
        f.fly();
        System.out.println("needs fuel: " + f.needFuel());
    }
    public static void main(String[] args) {
        test(new Airplane());
        test(new Bird());
    }
}`)}
<h3>What the compiler adds for you</h3>
<div class="table-wrap"><table><tr><th>You write</th><th>Java reads</th><th>So…</th></tr>
<tr><td><code>int MAX = 10;</code></td><td><code>public static final int MAX = 10;</code></td><td>must be initialised; can’t be changed; use as <code>I.MAX</code></td></tr>
<tr><td><code>void fly();</code></td><td><code>public abstract void fly();</code></td><td>the implementation <b>must be written <code>public</code></b></td></tr></table></div>
${trap('An easy mark to lose', '<p>Leaving out <code>public</code> when implementing an interface method. A method with no modifier has default access, which is weaker than public, and an override may never be weaker.</p>')}
${predict('fa-ce-public', code`
interface Printable {
    void print();
}
class Page implements Printable {
    void print() { System.out.println("page"); }
}
public class Main {
    public static void main(String[] args) {
        new Page().print();
    }
}`, '<p>Fix: <code>public void print()</code>.</p>', { ce: true })}
${predict('fa-ce-const', code`
interface Config {
    int LIMIT = 10;
}
class App implements Config {
    void raise() { LIMIT = 20; }
}
public class Main {
    public static void main(String[] args) {
        new App().raise();
    }
}`, '<p>LIMIT is final. ' + q('f222-q1', 'Summer 2022 Q1(A)') + ' asked for exactly this fact.</p>', { ce: true })}
${quiz('ai3')}
<h3>The rules</h3><ol>
<li>An interface <b>cannot be instantiated</b>, and it has <b>no constructors</b> and <b>no instance variables</b>.</li>
<li>A class can implement <b>many</b> interfaces: <code>class A implements X, Y, Z</code>.</li>
<li>With both, <b>extends comes before implements</b>: <code>class Player extends Character implements FastMovable</code>.</li>
<li>An interface can <b>extend</b> one or more interfaces: <code>interface Hockey extends Sports, Event</code>. The implementing class then owes <b>all</b> the methods from the whole chain.</li>
<li>If a parent class implements an interface, its children implement it automatically.</li>
<li>An abstract class may implement an interface and leave its methods for its children.</li>
<li>An interface is a <b>type</b>: use it for variables, parameters, return types and arrays.</li></ol>
<div class="callout note"><b class="t">extends or implements? Same kind → extends</b>class → class: <b>extends</b> (one) · interface → interface: <b>extends</b> (many) · class → interface: <b>implements</b> (many) · interface → class: <b>impossible</b></div>
${quiz('ai4')}
<h3>A chain: who owes what?</h3>
${predict('fa-chain', code`
interface A { int a(); }
interface B extends A { int b(); }
abstract class C implements B {
    public int a() { return 1; }          // C pays part of the debt
    abstract int c();
}
class D extends C {
    public int b() { return 2; }
    int c() { return 3; }
}
public class Main {
    public static void main(String[] args) {
        A x = new D();
        System.out.println(x.a());
        System.out.println(((B) x).b());
        System.out.println(((C) x).c());
        System.out.println(x instanceof B);
    }
}`, '<p>D owes only b() and c(), because C already implemented a(). x has type A, so only a() is callable without a cast. One object has many types: D, C, B and A.</p>')}
${quiz('ai6')}
<h3>Two interfaces with the same method</h3>
${predict('fa-same', code`
interface Printable { void print(); }
interface Showable { void print(); }
class Report implements Printable, Showable {
    public void print() { System.out.println("one body serves both"); }
}
public class Main {
    public static void main(String[] args) {
        Printable p = new Report();
        Showable s = new Report();
        p.print();
        s.print();
    }
}`, '<p>No ambiguity: neither interface has a body, so there is nothing to choose between. This is why Java allows several interfaces but not several parent classes, where two different bodies could be inherited.</p>')}
${trap('Same name and parameters, different return type', '<p>That does clash here, and one class can’t implement both. ' + q('f261-q1', 'Spring 2026 Q1') + ' hid this trap.</p>')}
${predict('fa-ce-clash', code`
interface FastMovable { void move(); }
interface SlowMovable { String move(); }
class Player implements FastMovable, SlowMovable {
    public void move() { System.out.println("moves"); }
}
public class Main {
    public static void main(String[] args) {
        new Player().move();
    }
}`, '<p>Overloading needs different <b>parameters</b>; the return type alone is not enough. So Player can satisfy one of them only.</p>', { ce: true })}`
      },
      {
        id: 'java8', title: '5. Default, static and private methods (Java 8+)',
        html: `${note('The slide and the reading disagree', '<p>Lecture 5 says an interface has <b>no concrete methods</b>. That was true before Java 8. The reading “Interface in Java” adds that since Java 8 an interface can have <code>default</code> and <code>static</code> methods with bodies, and since Java 9 <code>private</code> ones. <b>In the CT</b>, write: “Interface methods are abstract by default; from Java 8 an interface can also have default and static methods.” That fits both.</p>')}
${run('fa-default', code`
interface Playable {
    void play();                                   // must be implemented
    default void stop() {                          // inherited; may be overridden
        log("stopped");
    }
    static void info() {                           // called on the interface itself
        System.out.println("Playable devices");
    }
    private void log(String s) {                   // Java 9: helper for default methods
        System.out.println("[log] " + s);
    }
}
class Guitar implements Playable {
    public void play() { System.out.println("Strum"); }
}
public class Main {
    public static void main(String[] args) {
        Guitar g = new Guitar();
        g.play();
        g.stop();
        Playable.info();
    }
}`)}
<ul><li><b>Why default methods exist:</b> to add a method to an old interface without breaking every class that already implements it.</li>
<li><code>g.info()</code> does not compile: static interface methods are not inherited.</li>
<li>Default methods still have no instance variables to work with. That stays the big difference from an abstract class.</li></ul>
${predict('fa-diamond', code`
interface Camera { default void start() { System.out.println("camera on"); } }
interface Phone  { default void start() { System.out.println("phone on"); } }
class Smartphone implements Camera, Phone {
    public void start() {
        Camera.super.start();
        Phone.super.start();
    }
}
public class Main {
    public static void main(String[] args) {
        new Smartphone().start();
    }
}`, '<p>Two <b>default</b> methods with the same signature do conflict, so Smartphone must override start(). <code>InterfaceName.super.method()</code> picks a specific one. Without the override it does not compile.</p>')}
<h3>Two more terms from the reading</h3><ul>
<li><b>Marker (tagged) interface:</b> an empty interface, such as <code>Serializable</code>, <code>Cloneable</code> or <code>Remote</code>. It gives the JVM or a library information about the class.</li>
<li><b>Nested interface:</b> an interface declared inside another interface or a class.</li></ul>`
      },
      {
        id: 'compare', title: '6. Abstract class vs interface, and which to choose',
        html: `<div class="table-wrap"><table><tr><th></th><th>Abstract class</th><th>Interface</th></tr>
<tr><td>Keyword used by the child</td><td><code>extends</code></td><td><code>implements</code></td></tr>
<tr><td>How many can a class have</td><td>one</td><td>many</td></tr>
<tr><td>Variables</td><td>any kind</td><td>only <code>public static final</code></td></tr>
<tr><td>Constructor</td><td>yes</td><td>no</td></tr>
<tr><td>Methods</td><td>abstract and concrete</td><td>abstract; default/static from Java 8</td></tr>
<tr><td>Access of methods</td><td>any (abstract ones not private)</td><td>public by default</td></tr>
<tr><td>Can be instantiated</td><td>no</td><td>no</td></tr>
<tr><td>Can it extend/implement</td><td>extends one class, implements interfaces</td><td>extends interfaces only</td></tr>
<tr><td>Relationship</td><td>closely related classes (<b>is a</b>)</td><td>a capability (<b>can do</b>), even for unrelated classes</td></tr></table></div>
<h3>Which one? The lecture’s rule</h3>
<div class="table-wrap"><table><tr><th>Situation for a parent A</th><th>Make A…</th></tr>
<tr><td>All children share the same implementation</td><td>a <b>concrete class</b></td></tr>
<tr><td>Some methods are shared, but at least one can’t be</td><td>an <b>abstract class</b></td></tr>
<tr><td>Every method is implemented differently, and there are no common attributes</td><td>an <b>interface</b></td></tr></table></div>
<h3>Why does Java need interfaces?</h3><ul>
<li>A class can extend only <b>one</b> class. Interfaces give a safe form of multiple inheritance.</li>
<li><b>Unrelated</b> classes can share a method (a Bird and an Airplane both fly).</li>
<li>They set a standard and give <b>loose coupling</b>: <code>draw(Shape s)</code> works with shapes written next year.</li></ul>
<h3>Using both together</h3><p>Shared state in the abstract class, extra abilities as interfaces. These headers all come from past finals:</p>
${c(`class Player   extends Character  implements FastMovable
class Adder    extends Processor  implements AdvancedComputable
class Tiger    extends Animal     implements SecondInterface
class Concrete extends Abs        implements Inf1, Inf2`)}
${quiz('ai5')}`
      },
      {
        id: 'anonymous', title: '7. Anonymous inner classes',
        html: `<p>Not on the Lecture 5 slides, but asked in the finals together with this topic (last in Spring 2023). An <b>anonymous inner class</b> has no name: you write its body right where you create its single object.</p>
${run('fa-anon', code`
interface Vehicle { void fuelType(); }
abstract class Animal { abstract void makeSound(); }
public class Main {
    public static void main(String[] args) {
        Vehicle cng = new Vehicle() {        // class that IMPLEMENTS Vehicle
            @Override
            public void fuelType() { System.out.println("Uses LPG"); }
        };                                   // <-- semicolon!
        Animal bird = new Animal() {         // class that EXTENDS Animal
            @Override
            void makeSound() { System.out.println("Chirp"); }
        };
        cng.fuelType();
        bird.makeSound();
    }
}`)}
<p><b>“But you can’t write <code>new</code> with an interface!”</b> You still aren’t creating an interface object. The object belongs to an unnamed class that implements it.</p>
<h3>Recipe: “rewrite using an anonymous class”</h3><ol>
<li>Delete the named class (<code>Apple</code>).</li><li>Change the variable’s type to the interface or abstract class (<code>Fruit a</code>).</li>
<li>Write <code>new Fruit() { </code>paste the old class body<code> };</code></li><li>Check: <code>public</code> on the method, and <code>;</code> after the last brace.</li></ol>
<ul><li>It can’t have a constructor (it has no name). Arguments in <code>new Parent(100) {…}</code> go to the parent’s constructor.</li>
<li>Extra methods you add can’t be called through the parent-type reference: ${q('f162-q2b', 'Summer 2016 Q2(b)')}, ${q('f211-q4b', 'Spring 2021 Q4(B)')}.</li>
<li>Need several objects? Use a named (local) class instead: ${q('f181-q2a', 'Spring 2018 Q2(a)')}.</li></ul>`
      },
      {
        id: 'method', title: '8. The 5-step method for “write the class” questions',
        html: `<p>This is the type asked most often. Use the same steps every time:</p><ol>
<li><b>Read main first.</b> <code>Character p = new Player("X")</code> → Player extends Character and has a String constructor. <code>FastMovable p = new Player(..)</code> → it implements FastMovable.</li>
<li><b>Write the header.</b> <code>class X extends OneClass implements I1, I2</code>.</li>
<li><b>Constructor.</b> Does the parent have a no-arg constructor? If not, write yours with <code>super(...)</code>.</li>
<li><b>List the debt.</b> Go up <i>every</i> branch: abstract class, interfaces, and the interfaces they extend. Cross out methods that already have a body. Write the rest with the <b>exact</b> name, parameters and return type.</li>
<li><b>Check:</b> <code>public</code> on interface methods? A <code>return</code> in every non-void method? Does it <i>return</i> text or <i>print</i> it, as main expects?</li></ol>
<h3>The method applied to Summer 2024 Q1 (10 marks)</h3>
<pre class="out diagram">FirstInterface   myMethod_1, _2, _3           3
      ^ extends
SecondInterface  myOtherMethod_1, _2, _3    + 3
      ^ implements
    Tiger  --extends--&gt;  Animal
                         4 abstract         + 4
                         sleep(): has body  + 0
                                            ----
                         Tiger must write    10</pre>
${trap('Checklist: mistakes these questions invite', `<ul><li><code>public</code> missing on an interface method.</li><li><code>super(...)</code> missing.</li><li>Methods inherited through an <b>extended</b> interface forgotten.</li>
<li><code>implements</code> between two interfaces.</li><li><code>int</code> methods that only print, with no return (${q('f231-q1', 'Spring 2023')}).</li><li><code>u ^ v</code> used as power (${q('f243-q1', 'Fall 2024')}).</li>
<li>Private parent fields used directly in the child (${q('f253-q1b', 'Fall 2025')}).</li><li><code>static</code> missing on a helper method that main calls.</li></ul>`)}
${tip('If the paper itself has a mistake', '<p>Summer 2024’s main calls methods that do not exist, and Summer 2017 misspells <code>getPerimeter</code>. Write your assumption in one line and continue.</p>')}`
      },
      {
        id: 'theory', title: '9. Theory questions with model answers',
        html: `<p>Answer aloud first, then open. Questions with a paper named were asked there; the others are common variations.</p>
${iq('What is abstraction? How is it achieved in Java? <small>(Spring 2023 final)</small>', '<p>Abstraction is hiding implementation details and showing only the functionality to the user. In Java it is achieved with abstract classes and interfaces. Example: <code>abstract class Shape { abstract double area(); }</code>.</p>')}
${iq('Differences between an abstract class and an interface? <small>(Summer 2022 final)</small>', '<p>Give three or four: a class extends one abstract class but implements many interfaces; an abstract class can have instance variables and constructors, an interface can’t; interface fields are public static final; interface methods are public abstract by default, while an abstract class can mix abstract and concrete methods.</p>')}
${iq('What happens if you change an interface field? <small>(Summer 2022 final)</small>', '<p>Compile error. Interface fields are implicitly public static final, so they can’t be assigned after initialisation.</p>')}
${iq('Can a class be both abstract and final? <small>(Summer 2023 mid)</small>', '<p>No. An abstract class must be extended to be useful; a final class can’t be extended.</p>')}
${iq('Can an abstract class have no abstract methods? <small>(Spring 2019 mid)</small>', '<p>Yes. It is then used to prevent instantiation and to act as a common parent type.</p>')}
${iq('Can a non-abstract class have an abstract method? Why not? <small>(Fall 2023, Summer 2023 mids)</small>', '<p>No. The method has no body, so an object of that class could be asked to run a method with no code. Declaring the class abstract guarantees no such object exists.</p>')}
${iq('Why does an abstract class have a constructor if it can’t be instantiated?', '<p>To initialise its fields when a child object is created. The child’s constructor calls it through <code>super(...)</code>.</p>')}
${iq('Can an abstract method be private, static or final? <small>(Spring 2018 mid asked about private)</small>', '<p>No. All three prevent overriding, and an abstract method exists only to be overridden.</p>')}
${iq('Why must an interface method be implemented as public?', '<p>It is public in the interface, and an overriding method can’t have weaker access.</p>')}
${iq('How does Java support multiple inheritance?', '<p>Through interfaces: a class can implement several, and an interface can extend several. It is not allowed with classes, because two parents could supply different bodies for the same method (the diamond problem).</p>')}
${iq('A class extends an abstract class but does not implement one method. What are the options? <small>(Fall 2025 final)</small>', '<p>As it stands it is a compile error. Either implement the method or declare the class abstract.</p>')}
${iq('Abstract class or interface for Shape2D? Justify. <small>(Summer 2017 final)</small>', '<p>Abstract class: the shapes are closely related (each <b>is a</b> 2D shape) and can share state and concrete code. An interface is better for a capability such as Drawable, which unrelated classes may also have.</p>')}
${iq('Difference between abstraction and encapsulation?', '<p>Abstraction hides complexity at design level (what an object does). Encapsulation hides data at implementation level, with private members and controlled access.</p>')}
${iq('What is a marker interface?', '<p>An interface with no members, for example Serializable or Cloneable. It marks a class as having some property.</p>')}`
      },
      {
        id: 'mock', title: '10. Mock CTs',
        html: `<p>I wrote these in the style of the past papers; they are not real CT questions. Allow about 25 minutes for each, on paper, then open the solutions.</p>
<h3>Mock 1 (10 marks)</h3>
${iq('Q1 [2]. Write two differences between an abstract class and an interface. What is the effect of <code>int x = 5;</code> inside an interface?', '<p>Any two rows of the table in section 6. x becomes <code>public static final</code>: a shared constant that can’t be changed.</p>')}
${prob('fa-mock1a', 'Q2 [5]. SmartLamp', `<p>Write interface <code>Controllable</code> that inherits Switchable and Dimmable, and class <code>SmartLamp</code>, so that main gives the output. Do not change the given code. A new lamp has brightness 100.</p>
${c(`interface Switchable { void turnOn(); }
interface Dimmable { int dim(int percent); }
abstract class Device {
    protected String name;
    Device(String name) { this.name = name; }
    abstract String status();
}
public class Main {
    public static void main(String[] args) {
        Device d = new SmartLamp("Desk lamp");
        System.out.println(d.status());
        Controllable c = new SmartLamp("Bed lamp");
        c.turnOn();
        System.out.println(c.dim(30));
    }
}`)}<p>Expected output:</p><pre class="out">Desk lamp is ready
Bed lamp is on
70</pre>`, code`
interface Switchable { void turnOn(); }
interface Dimmable { int dim(int percent); }
interface Controllable extends Switchable, Dimmable { }
abstract class Device {
    protected String name;
    Device(String name) { this.name = name; }
    abstract String status();
}
class SmartLamp extends Device implements Controllable {
    private int level = 100;
    SmartLamp(String name) { super(name); }
    @Override
    String status() { return name + " is ready"; }
    @Override
    public void turnOn() { System.out.println(name + " is on"); }
    @Override
    public int dim(int percent) {
        level = level - percent;
        return level;
    }
}
public class Main {
    public static void main(String[] args) {
        Device d = new SmartLamp("Desk lamp");
        System.out.println(d.status());
        Controllable c = new SmartLamp("Bed lamp");
        c.turnOn();
        System.out.println(c.dim(30));
    }
}`, { num: 'Q2', sub: 'Types 1, 2 and 3 together', level: 'medium', hint: 'status() and dim() return; turnOn() prints.', explain: '<p>Three debts: status (Device), turnOn and dim (through Controllable).</p>' })}
${prob('fa-mock1b', 'Q3 [3]. Anonymous class', '<p>Given <code>interface Greeting { void greet(String name); }</code>, create two objects with anonymous inner classes so that calling <code>greet("Rafi")</code> on them prints “Hello Rafi” and “Salam Rafi”.</p>', code`
interface Greeting { void greet(String name); }
public class Main {
    public static void main(String[] args) {
        Greeting english = new Greeting() {
            @Override
            public void greet(String name) { System.out.println("Hello " + name); }
        };
        Greeting bangla = new Greeting() {
            @Override
            public void greet(String name) { System.out.println("Salam " + name); }
        };
        english.greet("Rafi");
        bangla.greet("Rafi");
    }
}`, { num: 'Q3', sub: 'Type 4', level: 'basic' })}
<h3>Mock 2 (10 marks)</h3>
${prob('fa-mock2a', 'Q1 [3]. Find and fix the errors', `<p>Find <b>four</b> errors and fix them.</p>
${c(`interface Payable {
    double pay();
}
class Employee {
    String name;
    Employee(String name) { this.name = name; }
    abstract double salary();
}
class Manager implements Payable extends Employee {
    double salary() { return 50000; }
    double pay() { return salary(); }
}`)}`, code`
interface Payable {
    double pay();
}
abstract class Employee {                               // 1: has an abstract method
    String name;
    Employee(String name) { this.name = name; }
    abstract double salary();
}
class Manager extends Employee implements Payable {     // 2: extends first
    Manager(String name) { super(name); }               // 3: no no-arg parent constructor
    double salary() { return 50000; }
    public double pay() { return salary(); }            // 4: must be public
}
public class Main {
    public static void main(String[] args) {
        Payable p = new Manager("Nila");
        System.out.println(p.pay());
    }
}`, { num: 'Q1', sub: 'Type 5', level: 'medium', hint: 'One in the class header of Employee, one in the header of Manager, one missing member, one modifier.' })}
${prob('fa-mock2b', 'Q2 [7]. Delivery charges', `<p>All deliveries have a weight (kg) and a tracking code, and print a receipt in the same way: <code>CODE: total TOTAL</code>, where the total is the charge plus 5% VAT. The charge differs: <b>Regular</b> costs 20 per kg; <b>Express</b> costs 50 per kg plus a flat 100. Only Express deliveries can be tracked live (<code>void track()</code> prints “Tracking CODE”).</p>
<p>(a) Which types should be a class, an abstract class or an interface? Justify in one line each. (b) Write the code. (c) In main, print the receipts of a 2 kg Regular and a 2 kg Express using one array, and track those that can be tracked.</p>`, code`
interface Trackable {
    void track();
}
abstract class Delivery {
    protected String code;
    protected double weight;
    Delivery(String code, double weight) {
        this.code = code;
        this.weight = weight;
    }
    abstract double charge();
    void printReceipt() {
        double total = charge() + charge() * 5 / 100;
        System.out.println(code + ": total " + total);
    }
}
class Regular extends Delivery {
    Regular(String code, double weight) { super(code, weight); }
    @Override
    double charge() { return 20 * weight; }
}
class Express extends Delivery implements Trackable {
    Express(String code, double weight) { super(code, weight); }
    @Override
    double charge() { return 50 * weight + 100; }
    @Override
    public void track() { System.out.println("Tracking " + code); }
}
public class Main {
    public static void main(String[] args) {
        Delivery[] all = { new Regular("R1", 2), new Express("E1", 2) };
        for (Delivery d : all) {
            d.printReceipt();
            if (d instanceof Trackable) {
                ((Trackable) d).track();
            }
        }
    }
}`, { num: 'Q2', sub: 'Types 1 and 6: design + code', level: 'advanced', hint: 'Shared fields and one shared method, but one method that differs: which row of the “which one?” table is that?', explain: '<p>(a) <b>Delivery: abstract class</b>, because it has shared fields and printReceipt(), but charge() can’t be written there. <b>Trackable: interface</b>, because it is a capability only some deliveries have. <b>Regular, Express: concrete classes</b>, because we create objects of them.</p><p>Compare with ' + q('f233-q1a', 'Fall 2023 Q1(a)') + ', which has the same design.</p>' })}`
      }
    ]
  });
})();

// Abstract class, interface and anonymous-class questions from the FINAL papers (2016–2026).
// Q() files them under the "abstract" topic together with the ones from the mid papers.
(function () {
  const { Q, code } = OOP;
  const S = (l, n, ...o) => ({ l, n, o });
  const F = q => Q(Object.assign({ exam: 'final' }, q));

  // ================================================================ 2026
  F({
    id: 'f261-q1', paper: 'F261', qno: '1', marks: 8, sub: ['interface', 'abstract', 'polymorphism'], type: 'code',
    title: 'Write the missing Player class (one interface is a trap)',
    prompt: '<p>Only one class is missing. Write it so the program prints the given output.</p>',
    given: code`
interface FastMovable {
    void move();
}
interface SlowMovable {
    String move();
}
abstract class Character {
    String name;
    Character(String name) {
        this.name = name;
    }
    abstract void move();
}
// a class is missing, write it correctly

public class Main {
    public static void main(String[] args) {
        Player p1 = new Player("Bokul");
        Character p2 = new Player("Chameli");
        FastMovable p3 = new Player("Dahlia");
        p1.move();
        p2.move();
        p3.move();
    }
}`,
    givenOut: 'Bokul moves\nChameli moves\nDahlia moves',
    run: code`
interface FastMovable {
    void move();
}
interface SlowMovable {
    String move();
}
abstract class Character {
    String name;
    Character(String name) {
        this.name = name;
    }
    abstract void move();
}
class Player extends Character implements FastMovable {
    Player(String name) {
        super(name);
    }
    @Override
    public void move() {
        System.out.println(name + " moves");
    }
}
public class Main {
    public static void main(String[] args) {
        Player p1 = new Player("Bokul");
        Character p2 = new Player("Chameli");
        FastMovable p3 = new Player("Dahlia");
        p1.move();
        p2.move();
        p3.move();
    }
}`,
    answer: {
      code: code`
class Player extends Character implements FastMovable {   // NOT SlowMovable
    Player(String name) {
        super(name);              // Character has no no-arg constructor
    }
    @Override
    public void move() {          // public, because FastMovable's move() is public
        System.out.println(name + " moves");
    }
}`,
      output: 'Bokul moves\nChameli moves\nDahlia moves',
      html: `<p>Read <code>main</code> to find what the class must be:</p><ol>
<li><code>new Player("Bokul")</code> → a constructor taking a String.</li>
<li><code>Character p2 = new Player(...)</code> → Player <b>extends Character</b>.</li>
<li><code>FastMovable p3 = new Player(...)</code> → Player <b>implements FastMovable</b>.</li>
<li>Nothing uses SlowMovable, so leave it out. You could not add it anyway: its <code>String move()</code> and FastMovable’s <code>void move()</code> have the same signature with different return types, and one class cannot have both.</li></ol>`
    },
    traps: ['<code>implements FastMovable, SlowMovable</code> does not compile: the return types clash.', 'Character declares <code>abstract void move()</code> with default access, but the interface version is public. The override must satisfy both, so it must be <b>public</b>.', 'No <code>super(name)</code> → error, because Character has no no-arg constructor.'],
    tips: ['Every left-hand type in <code>main</code> tells you what to extend or implement. Do that step first, then write the methods.'],
    trace: {
      intro: 'Three references of three different types, all pointing to Player objects. Watch which move() runs.',
      code: code`
interface FastMovable {
    void move();
}
abstract class Character {
    String name;
    Character(String name) {
        this.name = name;
    }
    abstract void move();
}
class Player extends Character implements FastMovable {
    Player(String name) {
        super(name);
    }
    public void move() {
        System.out.println(name + " moves");
    }
}
public class Main {
    public static void main(String[] args) {
        Player p1 = new Player("Bokul");
        Character p2 = new Player("Chameli");
        FastMovable p3 = new Player("Dahlia");
        p1.move();
        p2.move();
        p3.move();
    }
}`,
      steps: [
        S('public static void main', 'main starts.', ['call', 'main()']),
        S('Player p1 = new Player("Bokul");', 'A Player object is created. It contains the <code>name</code> field inherited from Character.', ['new', 'a', 'Player', { name: 'null' }], ['call', 'Player(String name)', { this: '@a', name: '"Bokul"' }]),
        S('super(name);', 'The abstract class’s constructor runs. No Character <b>object</b> is created: this is still the same Player.', ['call', 'Character(String name)', { this: '@a', name: '"Bokul"' }]),
        S('this.name = name;', '', ['f', 'a', 'name', '"Bokul"']),
        S('Player p1 = new Player("Bokul");', '', ['ret'], ['ret'], ['v', 'p1', '@a']),
        S('Character p2 = new Player("Chameli");', 'A reference of an <b>abstract class</b> type. Allowed: only <code>new Character(...)</code> is forbidden.', ['new', 'b', 'Player', { name: '"Chameli"' }], ['v', 'p2', '@b']),
        S('FastMovable p3 = new Player("Dahlia");', 'A reference of an <b>interface</b> type. Allowed because Player implements FastMovable.', ['new', 'c', 'Player', { name: '"Dahlia"' }], ['v', 'p3', '@c']),
        S('p1.move();', '', ['call', 'Player.move()', { this: '@a' }]),
        S('System.out.println(name + " moves");', '', ['p', 'Bokul moves']),
        S('p2.move();', 'Compiler: does <b>Character</b> have move()? Yes. JVM: the object is a <b>Player</b>, so Player.move() runs.', ['ret'], ['call', 'Player.move()', { this: '@b' }]),
        S('System.out.println(name + " moves");', '', ['p', 'Chameli moves']),
        S('p3.move();', 'Compiler: does <b>FastMovable</b> have move()? Yes. The object is again a Player.', ['ret'], ['call', 'Player.move()', { this: '@c' }]),
        S('System.out.println(name + " moves");', '', ['p', 'Dahlia moves'])
      ]
    }
  });

  // ================================================================ 2025
  F({
    id: 'f253-q1a', paper: 'F253', qno: '1(a)', marks: 2, sub: ['abstract', 'interface'], type: 'fix',
    title: 'Find the error, but you may not write code inside any class',
    prompt: '<p>Find the errors (if any) and correct them <b>without writing any code inside any class or interface</b>.</p>',
    given: code`
abstract class abs {
    abstract public void m1();
    public void m2() {}
}
interface I1 {
    public void m3();
    public void m4();
}
interface I2 {
    public void m5();
    public void m6();
}
class Abstraction extends abs implements I1, I2 {
    public void m1() {}
    public void m2() {}
    public void m3() {}
    public void m4() {}
    public void m5() {}
}`,
    run: code`
abstract class abs {
    abstract public void m1();
    public void m2() {}
}
interface I1 {
    public void m3();
    public void m4();
}
interface I2 {
    public void m5();
    public void m6();
}
abstract class Abstraction extends abs implements I1, I2 {   // the fix: abstract
    public void m1() {}
    public void m2() {}
    public void m3() {}
    public void m4() {}
    public void m5() {}
}
// only to test it: a concrete child supplies the missing m6()
class Child extends Abstraction {
    public void m6() { System.out.println("m6"); }
}
public class Main {
    public static void main(String[] args) {
        Abstraction a = new Child();
        a.m6();
    }
}`,
    answer: {
      code: code`
abstract class Abstraction extends abs implements I1, I2 {   // add "abstract"
    // body unchanged
}`,
      codeTitle: 'The fix (one word)',
      output: 'm6',
      html: '<p><b>Error:</b> Abstraction does not implement <code>m6()</code> from I2, so it is not complete, yet it is declared as a normal class. Normally you would write m6(), but the question forbids code inside the class. The other legal fix is to declare the class <b>abstract</b>: an abstract class may leave inherited methods unimplemented. (The output above is from the small test program, not part of the answer.)</p>'
    },
    traps: ['<code>abstract public void</code> looks odd but is legal: modifiers can come in any order.', 'Overriding the concrete <code>m2()</code> is allowed too, so it is not an error.'],
    tips: ['For “find the error” questions, list every required method (m1, m3, m4, m5, m6) and tick them off against the class.']
  });

  const SHAPE_RUN = code`
interface Shape {
    double getArea();
}
class Rectangle implements Shape {
    private double length, width;
    public Rectangle(double length, double width) {
        this.length = length;
        this.width = width;
    }
    @Override
    public double getArea() {
        return length * width;
    }
}
class Square extends Rectangle {
    public Square(double side) {
        super(side, side);
    }
}
public class ShapeTest {
    static void draw(Shape s) {
        System.out.println("drawing over " + s.getArea() + " area");
    }
    public static void main(String[] args) {
        Shape r = new Rectangle(5, 6);
        Shape s = new Square(3);
        draw(r);
        draw(s);
    }
}`;
  const SHAPE_GIVEN = code`
public interface Shape {
    double getArea();
}
class Rectangle implements Shape {
    private double length, width;
    public Rectangle(double length, double width) {
        this.length = length;
        this.width = width;
    }
    @Override
    public double getArea() {
        return length * width;
    }
}
class Square extends Rectangle {
    // Write your code here
}
public class ShapeTest {
    // Write code for draw method here
    public static void main(String[] args) {
        Shape r = new Rectangle(5, 6);
        Shape s = new Square(3);
        draw(r);
        draw(s);
    }
}`;
  const SHAPE_ANS = code`
class Square extends Rectangle {
    public Square(double side) {
        super(side, side);        // a square is a rectangle with equal sides
    }
}
// in ShapeTest:
static void draw(Shape s) {       // static: called from main without an object
    System.out.println("drawing over " + s.getArea() + " area");
}`;
  F({
    id: 'f253-q1b', paper: 'F253', qno: '1(b)', marks: 4, sub: ['interface', 'polymorphism', 'inheritance'], type: 'code',
    title: 'Shape interface: complete Square and write draw(Shape) (repeated question)',
    prompt: '<p>Complete the Square class, and implement <code>draw</code> in ShapeTest so the output is produced. <b>The same question was asked in Fall 2023 Q1(b).</b></p>',
    given: SHAPE_GIVEN, givenOut: 'drawing over 30.0 area\ndrawing over 9.0 area', run: SHAPE_RUN,
    answer: {
      code: SHAPE_ANS, output: 'drawing over 30.0 area\ndrawing over 9.0 area',
      html: '<p><b>Square:</b> length and width are private in Rectangle, so the only way to set them is <code>super(side, side)</code>. getArea() is inherited, and Square is automatically a Shape because its parent implements Shape.</p><p><b>draw:</b> the parameter type is the interface, so one method handles Rectangle, Square and any future shape.</p>'
    },
    traps: ['Writing <code>this.length = side;</code> in Square: length is <b>private</b> in Rectangle.', 'Forgetting <code>static</code> on draw: main is static and calls draw directly.', 'Writing two draw methods (one per class). One <code>draw(Shape s)</code> is the point of the question.'],
    trace: {
      intro: 'One draw(Shape) method, two different objects.',
      code: SHAPE_RUN,
      steps: [
        S('public static void main', '', ['call', 'main()']),
        S('Shape r = new Rectangle(5, 6);', 'The ints 5 and 6 widen to double.', ['new', 'r', 'Rectangle', { length: '5.0', width: '6.0' }], ['v', 'r', '@r']),
        S('Shape s = new Square(3);', 'Square’s constructor is called with 3.', ['new', 's', 'Square', { length: '0.0', width: '0.0' }], ['call', 'Square(double side)', { this: '@s', side: '3.0' }]),
        S('super(side, side);', 'Rectangle’s constructor fills its own private fields.', ['call', 'Rectangle(double length, double width)', { this: '@s', length: '3.0', width: '3.0' }]),
        S('this.length = length;', '', ['f', 's', 'length', '3.0']),
        S('this.width = width;', '', ['f', 's', 'width', '3.0']),
        S('Shape s = new Square(3);', '', ['ret'], ['ret'], ['v', 's', '@s']),
        S('draw(r);', 'The reference is copied into the parameter s, whose type is the interface.', ['call', 'draw(Shape s)', { s: '@r' }]),
        S('System.out.println("drawing over "', '<code>s.getArea()</code>: Shape has it, so it compiles; the object is a Rectangle: 5 × 6.', ['p', 'drawing over 30.0 area']),
        S('draw(s);', 'Same method, now with the Square.', ['ret'], ['call', 'draw(Shape s)', { s: '@s' }]),
        S('System.out.println("drawing over "', 'Square inherits getArea(): 3 × 3.', ['p', 'drawing over 9.0 area'])
      ]
    }
  });

  F({
    id: 'f252-q1', paper: 'F252', qno: '1', marks: 6, sub: ['interface', 'abstract'], type: 'code',
    title: 'FountainPen: interface extending two interfaces + abstract parent',
    prompt: '<p>Do not modify any given line. (a) Write the interface <code>WritableAndRefillable</code>, which has the functionality for both writing and refilling. (b) Write the necessary code in AbstractFountainPen and FountainPen only (either or both).</p>',
    given: code`
interface Writable {
    String write();
}
interface Refillable {
    void refill(String color);
}
abstract class AbstractFountainPen {   // Do not modify this line
}
class FountainPen extends AbstractFountainPen implements WritableAndRefillable {
    FountainPen(String s) {
        super(s);
    }
}
public class Main {
    public static void main(String[] args) {
        Refillable matador = new FountainPen("Matador");
        Writable pentonic = new FountainPen("Pentonic");
        matador.refill("Blue");
        System.out.println(pentonic.write());
    }
}`,
    givenOut: 'Refilling Matador with color Blue\nWriting with Pentonic',
    run: code`
interface Writable {
    String write();
}
interface Refillable {
    void refill(String color);
}
interface WritableAndRefillable extends Writable, Refillable {
}
abstract class AbstractFountainPen {
    protected String name;
    AbstractFountainPen(String name) {
        this.name = name;
    }
}
class FountainPen extends AbstractFountainPen implements WritableAndRefillable {
    FountainPen(String s) {
        super(s);
    }
    @Override
    public String write() {
        return "Writing with " + name;
    }
    @Override
    public void refill(String color) {
        System.out.println("Refilling " + name + " with color " + color);
    }
}
public class Main {
    public static void main(String[] args) {
        Refillable matador = new FountainPen("Matador");
        Writable pentonic = new FountainPen("Pentonic");
        matador.refill("Blue");
        System.out.println(pentonic.write());
    }
}`,
    answer: {
      code: code`
// (a) an interface EXTENDS interfaces, and may extend several
interface WritableAndRefillable extends Writable, Refillable {
}

// (b)
abstract class AbstractFountainPen {
    protected String name;
    AbstractFountainPen(String name) {     // required by super(s) in FountainPen
        this.name = name;
    }
}
class FountainPen extends AbstractFountainPen implements WritableAndRefillable {
    FountainPen(String s) {
        super(s);
    }
    @Override
    public String write() {                // RETURNS text; main prints it
        return "Writing with " + name;
    }
    @Override
    public void refill(String color) {     // PRINTS
        System.out.println("Refilling " + name + " with color " + color);
    }
}`,
      output: 'Refilling Matador with color Blue\nWriting with Pentonic',
      html: '<p>The given <code>super(s)</code> tells you AbstractFountainPen needs a constructor taking a String. The body of (a) stays empty: both methods are inherited.</p><p><b>Alternative:</b> put write() and refill() in AbstractFountainPen as public methods. FountainPen inherits them, and an inherited public method satisfies the interface, even though the abstract class never mentions it.</p>'
    },
    traps: ['<code>interface X implements Writable, Refillable</code> is wrong. Interface to interface is always <b>extends</b>.', '<code>write()</code> returns a String and must not print; otherwise the text appears twice or in the wrong place.']
  });

  F({
    id: 'f251-q3', paper: 'F251', qno: '3', marks: 5, sub: ['interface', 'abstract'], type: 'code',
    title: 'AdvancedComputable extends Computable; Adder extends Processor',
    prompt: '<p>Write an interface <code>AdvancedComputable</code> that inherits Computable and has its own method <code>max</code> (returns int). Then write class <code>Adder</code> that inherits from AdvancedComputable and Processor, and (i) finds the sum of a and b, (ii) returns the maximum of a and b, (iii) prints “Processing Addition” when processing.</p>',
    given: code`
interface Computable {
    int compute(int a, int b);
}
abstract class Processor {
    protected String id;
    public Processor(String id) {
        this.id = id;
    }
    public abstract void process();
    public void printId() {
        System.out.println("Processor ID: " + id);
    }
}`,
    run: code`
interface Computable {
    int compute(int a, int b);
}
abstract class Processor {
    protected String id;
    public Processor(String id) {
        this.id = id;
    }
    public abstract void process();
    public void printId() {
        System.out.println("Processor ID: " + id);
    }
}
interface AdvancedComputable extends Computable {
    int max(int a, int b);
}
class Adder extends Processor implements AdvancedComputable {
    public Adder(String id) {
        super(id);
    }
    @Override
    public int compute(int a, int b) {
        return a + b;
    }
    @Override
    public int max(int a, int b) {
        return a > b ? a : b;
    }
    @Override
    public void process() {
        System.out.println("Processing Addition");
    }
}
public class Main {
    public static void main(String[] args) {
        Adder ad = new Adder("P-01");
        ad.printId();
        ad.process();
        System.out.println(ad.compute(12, 30));
        System.out.println(ad.max(12, 30));
    }
}`,
    answer: {
      code: code`
interface AdvancedComputable extends Computable {
    int max(int a, int b);
}
class Adder extends Processor implements AdvancedComputable {
    public Adder(String id) {
        super(id);                      // Processor has only Processor(String)
    }
    @Override
    public int compute(int a, int b) {  // from Computable, through AdvancedComputable
        return a + b;
    }
    @Override
    public int max(int a, int b) {
        return a > b ? a : b;
    }
    @Override
    public void process() {             // from the abstract class
        System.out.println("Processing Addition");
    }
}`,
      output: 'Processor ID: P-01\nProcessing Addition\n42\n30',
      html: '<p>The question gives no main; the output is from a small test. Adder needs three methods: one from each interface level and one from the abstract class.</p>'
    },
    traps: ['The constructor is not mentioned in the question, but without it Adder does not compile.', 'The sum method must keep the name <code>compute</code>. A new method called <code>sum</code> does not implement the interface.']
  });

  // ================================================================ 2024
  F({
    id: 'f243-q1', paper: 'F243', qno: '1', marks: 5, sub: ['interface', 'abstract'], type: 'code',
    title: 'A → B → abstract C → concrete D with calculations',
    prompt: '<p>Write the non-abstract class D. a() = u + v; b() = u × v; x() = remainder of u ÷ v; y() = u<sup>v</sup>; p() runs all four and displays the results. Use the necessary fields and set methods. Write main and display the results for u = 4, v = 10.</p>',
    given: code`
interface A {
    int a();
    int b();
}
interface B extends A {
    int x();
    int y();
}
abstract class C implements B {
    public abstract void p();
}
public class D extends C {
    // Write your code here
}`,
    run: code`
interface A {
    int a();
    int b();
}
interface B extends A {
    int x();
    int y();
}
abstract class C implements B {
    public abstract void p();
}
public class D extends C {
    private int u, v;
    public void setU(int u) { this.u = u; }
    public void setV(int v) { this.v = v; }

    @Override
    public int a() { return u + v; }
    @Override
    public int b() { return u * v; }
    @Override
    public int x() { return u % v; }
    @Override
    public int y() {
        int result = 1;
        for (int i = 0; i < v; i++) result *= u;
        return result;
    }
    @Override
    public void p() {
        System.out.println("a = " + a());
        System.out.println("b = " + b());
        System.out.println("x = " + x());
        System.out.println("y = " + y());
    }
    public static void main(String[] args) {
        D d = new D();
        d.setU(4);
        d.setV(10);
        d.p();
    }
}`,
    answer: {
      output: 'a = 14\nb = 40\nx = 4\ny = 1048576',
      html: '<p>D must implement <b>five</b> methods: a, b (from A), x, y (from B) and p (from C). C is abstract, so it was allowed to leave the first four for D.</p><p><code>4 % 10</code> is 4, because 10 does not fit into 4 at all.</p>'
    },
    traps: ['<code>u ^ v</code> is <b>XOR</b> in Java, not power (4 ^ 10 = 14). Use a loop or <code>(int) Math.pow(u, v)</code>.', 'The question asks for “set methods”: skipping setU/setV loses marks.', 'All five methods must be <b>public</b>.'],
    tips: ['Draw the chain A → B → C → D and write each level’s methods next to it. The last concrete class owes everything that is still unticked.']
  });

  F({
    id: 'f242-q1', paper: 'F242', qno: '1', marks: 10, sub: ['interface', 'abstract'], type: 'code',
    title: 'Tiger: ten method bodies from an interface chain and an abstract class',
    prompt: '<p>Write the Tiger class with the necessary methods. Display the name of each method within every method.</p>',
    given: code`
interface FirstInterface {
    public void myMethod_1();
    public void myMethod_2();
    public void myMethod_3();
}
interface SecondInterface extends FirstInterface {
    public void myOtherMethod_1();
    public void myOtherMethod_2();
    public void myOtherMethod_3();
}
abstract class Animal {
    public abstract void animalSound();
    public abstract void animalEat();
    public abstract void animalJump();
    public abstract void animalSpeed();
    public void sleep() {
        System.out.println("Zzzzzz");
    }
}
class Tiger extends Animal implements SecondInterface {
    // Write the necessary code here
}
class Main {
    public static void main(String[] args) {
        Tiger myObj = new Tiger();
        myObj.myMethod();
        myObj.myOtherMethod();
    }
}`,
    run: code`
interface FirstInterface {
    public void myMethod_1();
    public void myMethod_2();
    public void myMethod_3();
}
interface SecondInterface extends FirstInterface {
    public void myOtherMethod_1();
    public void myOtherMethod_2();
    public void myOtherMethod_3();
}
abstract class Animal {
    public abstract void animalSound();
    public abstract void animalEat();
    public abstract void animalJump();
    public abstract void animalSpeed();
    public void sleep() {
        System.out.println("Zzzzzz");
    }
}
class Tiger extends Animal implements SecondInterface {
    // 3 from FirstInterface (inherited by SecondInterface)
    public void myMethod_1() { System.out.println("myMethod_1"); }
    public void myMethod_2() { System.out.println("myMethod_2"); }
    public void myMethod_3() { System.out.println("myMethod_3"); }
    // 3 from SecondInterface
    public void myOtherMethod_1() { System.out.println("myOtherMethod_1"); }
    public void myOtherMethod_2() { System.out.println("myOtherMethod_2"); }
    public void myOtherMethod_3() { System.out.println("myOtherMethod_3"); }
    // 4 from the abstract class Animal
    public void animalSound() { System.out.println("animalSound"); }
    public void animalEat()   { System.out.println("animalEat"); }
    public void animalJump()  { System.out.println("animalJump"); }
    public void animalSpeed() { System.out.println("animalSpeed"); }
    // main calls these two, but no type declares them
    public void myMethod()      { System.out.println("myMethod"); }
    public void myOtherMethod() { System.out.println("myOtherMethod"); }
}
class Main {
    public static void main(String[] args) {
        Tiger myObj = new Tiger();
        myObj.myMethod();
        myObj.myOtherMethod();
    }
}`,
    answer: {
      output: 'myMethod\nmyOtherMethod',
      html: '<p>Required: 3 + 3 + 4 = <b>10</b> methods. <code>sleep()</code> already has a body, so it is inherited and must not be counted.</p><p><b>Problem in the paper:</b> main calls <code>myMethod()</code> and <code>myOtherMethod()</code>, which no interface or class declares. It is probably a typo for <code>myMethod_1()</code> and <code>myOtherMethod_1()</code>. Adding the two extra methods, as above, makes the given main compile whichever was meant. Mention it in one line in your script.</p>'
    },
    traps: ['Implementing only SecondInterface’s own three methods. It <b>extends</b> FirstInterface, so all six are owed.', 'Leaving out <code>public</code>.']
  });

  F({
    id: 'f241-q1a', paper: 'F241', qno: '1(a)', marks: 5, sub: ['interface', 'abstract'], type: 'code',
    title: 'Inf1, Inf2, Abs and Concrete: write everything from a description',
    prompt: '<p>Write interface Inf1 with m1() and m2(), interface Inf2 with m3(), and abstract class Abs with one abstract method m4(). Then write a concrete class Concrete that inherits both interfaces and the abstract class. Print the name of the method in each method body.</p>',
    run: code`
interface Inf1 {
    void m1();
    void m2();
}
interface Inf2 {
    void m3();
}
abstract class Abs {
    abstract void m4();
}
class Concrete extends Abs implements Inf1, Inf2 {   // extends first, then implements
    @Override
    public void m1() { System.out.println("m1"); }
    @Override
    public void m2() { System.out.println("m2"); }
    @Override
    public void m3() { System.out.println("m3"); }
    @Override
    void m4() { System.out.println("m4"); }
}
public class Main {
    public static void main(String[] args) {
        Concrete c = new Concrete();
        c.m1();
        c.m2();
        c.m3();
        c.m4();
    }
}`,
    answer: {
      output: 'm1\nm2\nm3\nm4',
      html: '<p>m1–m3 must be <code>public</code> because interface methods are public. m4 was declared with default access in Abs, so default access is enough (public is allowed too, and is the safe habit).</p>'
    },
    traps: ['<code>implements Inf1, Inf2 extends Abs</code> does not compile: <b>extends comes first</b>.', 'In the abstract class the word <code>abstract</code> is required on m4. In an interface it is optional.'],
    tips: ['If the question gives no return type, <code>void</code> is the natural choice when the body only prints.']
  });

  // ================================================================ 2023
  F({
    id: 'f233-q1a', paper: 'F233', qno: '1(a)', marks: 4, sub: ['abstract', 'interface', 'inheritance'], type: 'code',
    title: 'Payment: abstract class calling its own abstract getCharge()',
    prompt: '<p>Complete Payment and write CashPay, CreditCardPay and CheckPay. (I) No charge for cash. (II) 2.5% charge for credit card. (III) Flat 10 taka charge for check. (IV) 15.6% VAT for all types. (V) give() prints the amount to be given including charge and VAT.</p>',
    given: code`
public interface Transaction {
    public void give();
    public void receive();
}
public abstract class Payment implements Transaction {
    double amount;
    String currency = "BDT";
    @Override
    public void give() {
        // Write code here
        System.out.println(currency + " " + amount + " is paid");
    }
    @Override
    public void receive() {
        System.out.println("[Nothing to receive]");
    }
    public abstract double getCharge();
    public double getTax() {
        // Write code here
    }
}`,
    run: code`
interface Transaction {
    public void give();
    public void receive();
}
abstract class Payment implements Transaction {
    double amount;
    String currency = "BDT";
    Payment(double amount) {
        this.amount = amount;
    }
    @Override
    public void give() {
        double tax = getTax();              // compute both from the ORIGINAL amount
        double charge = getCharge();        // runs the child's version
        amount = amount + charge + tax;
        System.out.println(currency + " " + amount + " is paid");
    }
    @Override
    public void receive() {
        System.out.println("[Nothing to receive]");
    }
    public abstract double getCharge();
    public double getTax() {
        return amount * 15.6 / 100;
    }
}
class CashPay extends Payment {
    CashPay(double amount) { super(amount); }
    @Override
    public double getCharge() { return 0; }
}
class CreditCardPay extends Payment {
    CreditCardPay(double amount) { super(amount); }
    @Override
    public double getCharge() { return amount * 2.5 / 100; }
}
class CheckPay extends Payment {
    CheckPay(double amount) { super(amount); }
    @Override
    public double getCharge() { return 10; }
}
public class Main {
    public static void main(String[] args) {
        Transaction[] all = { new CashPay(1000), new CreditCardPay(1000), new CheckPay(1000) };
        for (Transaction t : all) t.give();
        all[0].receive();
    }
}`,
    answer: {
      output: 'BDT 1156.0 is paid\nBDT 1181.0 is paid\nBDT 1166.0 is paid\n[Nothing to receive]',
      html: '<p>The parts that are <b>the same</b> for all payments (VAT, give, receive) are written once in the abstract class. The part that <b>differs</b> (the charge) is abstract. give() calls getCharge() without knowing which child it is; the object decides. This design is called the <i>template method</i> pattern.</p><p><b>Assumption to state:</b> VAT is taken on the original amount, not on amount + charge. The question does not say which.</p>'
    },
    traps: ['Payment is abstract but still needs a constructor (or a setter), otherwise amount stays 0.0.', 'The given print line uses <code>amount</code>, so amount must hold the total before that line. Compute tax and charge <b>before</b> changing it.', 'Calling give() twice on one object would charge twice, because it updates amount.']
  });

  F({
    id: 'f233-q1b', paper: 'F233', qno: '1(b)', marks: 4, sub: ['interface', 'polymorphism'], type: 'code',
    title: 'Shape interface: Square and draw(Shape)',
    prompt: '<p>Complete the Square class and the draw method so the output is produced. This exact question came back in Fall 2025 Q1(b), where the step-by-step visualiser is.</p>',
    given: SHAPE_GIVEN, givenOut: 'drawing over 30.0 area\ndrawing over 9.0 area', run: SHAPE_RUN,
    answer: { code: SHAPE_ANS, output: 'drawing over 30.0 area\ndrawing over 9.0 area' }
  });

  F({
    id: 'f232-q1a', paper: 'F232', qno: '1(a)', marks: 5, sub: ['interface', 'abstract'], type: 'code',
    title: 'UG_SuperStudent: a Student who is both TA and RA',
    prompt: `<p>Abstract class <b>Student</b>: firstName, lastName, studentID (String), age (int); <code>void register()</code> not yet defined; <code>void display()</code> defined, prints all attributes. Interface <b>TA</b>: <code>String ROLE = "teaching assistant"</code>; <code>void assistProfessor()</code>. Interface <b>RA</b>: <code>String role = "research assistant"</code>; <code>void conductResearch()</code>.</p>
<p>Implement <b>only</b> the class UG_SuperStudent (extends the abstract class, implements both interfaces) with attributes professor, research (String), salary (int), and override display() to print all information. For the abstract functions a single print line is enough. No constructors needed.</p>`,
    run: code`
abstract class Student {
    String firstName, lastName, studentID;
    int age;
    abstract void register();
    void display() {
        System.out.println(firstName + " " + lastName + ", " + studentID + ", " + age);
    }
}
interface TA {
    String ROLE = "teaching assistant";
    void assistProfessor();
}
interface RA {
    String role = "research assistant";
    void conductResearch();
}
class UG_SuperStudent extends Student implements TA, RA {
    String professor;
    String research;
    int salary;

    @Override
    void register() {
        System.out.println("Registered to: OOP, Algorithms");
    }
    @Override
    public void assistProfessor() {
        System.out.println("Assisting " + professor);
    }
    @Override
    public void conductResearch() {
        System.out.println("Working on " + research);
    }
    @Override
    void display() {
        super.display();                       // the inherited attributes
        System.out.println("Roles: " + ROLE + ", " + role);
        System.out.println("Professor: " + professor + ", Research: " + research + ", Salary: " + salary);
    }
}
public class Main {
    public static void main(String[] args) {
        UG_SuperStudent s = new UG_SuperStudent();
        s.firstName = "Mina"; s.lastName = "Akter"; s.studentID = "011"; s.age = 21;
        s.professor = "Dr. Rahman"; s.research = "Graph AI"; s.salary = 15000;
        s.register();
        s.assistProfessor();
        s.conductResearch();
        s.display();
    }
}`,
    answer: {
      code: code`
class UG_SuperStudent extends Student implements TA, RA {
    String professor;
    String research;
    int salary;

    @Override
    void register() { System.out.println("Registered to: OOP, Algorithms"); }
    @Override
    public void assistProfessor() { System.out.println("Assisting " + professor); }
    @Override
    public void conductResearch() { System.out.println("Working on " + research); }
    @Override
    void display() {
        super.display();                       // reuse the parent's printing
        System.out.println("Roles: " + ROLE + ", " + role);
        System.out.println("Professor: " + professor + ", Research: " + research + ", Salary: " + salary);
    }
}`,
      output: 'Registered to: OOP, Algorithms\nAssisting Dr. Rahman\nWorking on Graph AI\nMina Akter, 011, 21\nRoles: teaching assistant, research assistant\nProfessor: Dr. Rahman, Research: Graph AI, Salary: 15000',
      html: '<p>“Yet to be defined” is the paper’s way of saying <b>abstract</b>. There are three such methods: register, assistProfessor, conductResearch.</p>'
    },
    traps: ['ROLE and role are different names (Java is case-sensitive), so both constants can be used. If both interfaces called it ROLE, plain <code>ROLE</code> would be ambiguous and you would write <code>TA.ROLE</code>.', 'You cannot assign to ROLE or role: they are final.']
  });

  F({
    id: 'f231-q1', paper: 'F231', qno: '1', marks: 10, sub: ['abstract', 'interface'], type: 'code',
    title: 'What is abstraction? + interfaces A, B → abstract C → concrete D',
    prompt: '<p>(a) What is abstraction in OOP? Give an example of an abstract class. <b>[2]</b></p><p>(b) Interface A has p, q; interface B has x, y; abstract class C has one abstract method z and inherits A and B; concrete class D inherits C. Write all of them. The concrete methods print their own name; all are public and return int. <b>[8]</b></p>',
    run: code`
interface A {
    int p();
    int q();
}
interface B {
    int x();
    int y();
}
abstract class C implements A, B {
    public abstract int z();
}
class D extends C {
    @Override
    public int p() { System.out.println("p"); return 0; }
    @Override
    public int q() { System.out.println("q"); return 0; }
    @Override
    public int x() { System.out.println("x"); return 0; }
    @Override
    public int y() { System.out.println("y"); return 0; }
    @Override
    public int z() { System.out.println("z"); return 0; }
}
public class Main {
    public static void main(String[] args) {
        C c = new D();
        c.p(); c.q(); c.x(); c.y(); c.z();
    }
}`,
    answer: {
      output: 'p\nq\nx\ny\nz',
      html: `<p><b>(a)</b> Abstraction means hiding the implementation details and showing the user only the functionality: <i>what</i> an object does, not <i>how</i>. In Java it is achieved with abstract classes and interfaces. Example:</p>
${OOP.codeBlock(`abstract class Shape {
    abstract double area();      // what every shape can do; how is left to the subclass
}`)}
<p><b>(b)</b> C is abstract, so it does not have to mention p, q, x, y at all. D, the first concrete class, owes all five.</p>`
    },
    traps: ['Return type is <b>int</b>: every body needs a <code>return</code>. Printing alone does not compile.', 'C <b>implements</b> A and B (class → interface), D <b>extends</b> C (class → class).']
  });

  F({
    id: 'f231-q6a', paper: 'F231', qno: '6(a)', marks: 5, sub: ['anonymous', 'interface'], type: 'code',
    title: 'Inner class object from main; replace SampleClass with an anonymous class',
    prompt: '<p>(i) Create an object of Inner from the Outer class and print its variables. (ii) Rewrite the code using an anonymous inner class.</p>',
    given: code`
interface Sample {
    int x = 10;
    void sample();
}
public class Outer {
    public static void main(String[] args) {
        // code 1: create object of class Inner from Outer class
        SampleClass s = new SampleClass();
        s.sample();
        // code 2: write anonymous inner class here
        // print a and b
    }
    class Inner {
        int a = 100;
        double b = 10.0;
    }
}
class SampleClass implements Sample {
    @Override
    public void sample() {
        System.out.println("sample is=" + x);
    }
}`,
    run: code`
interface Sample {
    int x = 10;
    void sample();
}
public class Outer {
    public static void main(String[] args) {
        // (i) a non-static inner class needs an Outer object first
        Outer o = new Outer();
        Outer.Inner in = o.new Inner();
        System.out.println(in.a + " " + in.b);

        // (ii) SampleClass is no longer needed
        Sample s = new Sample() {
            @Override
            public void sample() {
                System.out.println("sample is=" + x);
            }
        };
        s.sample();
    }
    class Inner {
        int a = 100;
        double b = 10.0;
    }
}`,
    answer: {
      output: '100 10.0\nsample is=10',
      html: '<p>main is static, so there is no current Outer object; that is why <code>new Inner()</code> alone fails and <code>o.new Inner()</code> is needed. In (ii) the reference type becomes the interface <code>Sample</code>, and x is the constant inherited from it.</p>'
    },
    traps: ['The anonymous class is one statement, so it ends with <code>};</code>']
  });

  // ================================================================ 2022
  F({
    id: 'f222-q1', paper: 'F222', qno: '1(A,B)', marks: 5, sub: ['interface', 'abstract'], type: 'code',
    title: 'Abstract class vs interface; implement I2 so both methods are required',
    prompt: '<p>(A) Difference between abstract class and interface. What happens if we change the value of an interface field after initialisation? <b>[1]</b></p><p>(B) Interface I1 has methodA; I2 has methodB. Write class InterfaceTest that implements the second interface <b>in such a way that both methods</b> are implemented in it. <b>[4]</b></p>',
    run: code`
interface I1 {
    void methodA();
}
interface I2 extends I1 {
    void methodB();
}
class InterfaceTest implements I2 {
    @Override
    public void methodA() { System.out.println("methodA"); }
    @Override
    public void methodB() { System.out.println("methodB"); }
}
public class Main {
    public static void main(String[] args) {
        InterfaceTest t = new InterfaceTest();
        t.methodA();
        t.methodB();
    }
}`,
    answer: {
      output: 'methodA\nmethodB',
      html: `<p><b>(A)</b> An abstract class can have instance variables, constructors and concrete methods, and a class can extend only one. An interface has only constants and (by default) public abstract methods, no constructor, and a class can implement many. Interface fields are implicitly <code>public static final</code>, so changing one is a <b>compile error</b>: “cannot assign a value to final variable”.</p>
<p><b>(B)</b> The class implements only I2, yet must provide methodA too. That works only if <b>I2 extends I1</b>.</p>`
    },
    traps: ['Writing <code>implements I1, I2</code> runs, but misses the point: the question says to implement the second interface only.']
  });

  F({
    id: 'f221-q1b', paper: 'F221', qno: '1(B)', marks: 4, sub: ['anonymous', 'interface'], type: 'code',
    title: 'Two Vehicle objects from anonymous classes',
    prompt: '<p>Create and assign an object of Vehicle using an anonymous inner class on lines 6 and 7, so that lines 9 and 10 print “Uses LPG” and “Uses Jet Fuel”.</p>',
    given: code`
interface Vehicle {
    void fuelType();
}
public class Spring {
    public static void main(String[] args) {
        Vehicle cng;       // Write suitable anonymous class
        Vehicle airplane;  // Write suitable anonymous class

        cng.fuelType();       // should print "Uses LPG"
        airplane.fuelType();  // should print "Uses Jet Fuel"
    }
}`,
    run: code`
interface Vehicle {
    void fuelType();
}
public class Spring {
    public static void main(String[] args) {
        Vehicle cng = new Vehicle() {
            @Override
            public void fuelType() {
                System.out.println("Uses LPG");
            }
        };
        Vehicle airplane = new Vehicle() {
            @Override
            public void fuelType() {
                System.out.println("Uses Jet Fuel");
            }
        };

        cng.fuelType();
        airplane.fuelType();
    }
}`,
    answer: { output: 'Uses LPG\nUses Jet Fuel', html: '<p><code>new Vehicle() { … }</code> does not create an object of the interface. It creates an object of an unnamed class that implements Vehicle.</p>' },
    traps: ['Missing <code>public</code> on fuelType, and the missing <code>;</code> after the closing brace, are the two usual mark losers.']
  });

  // ================================================================ 2021
  F({
    id: 'f213-q1a', paper: 'F213', qno: '1(A)', marks: 3, sub: ['interface'], type: 'code',
    title: 'P3 inherits P1 and P2; Concrete overrides with the right signatures',
    prompt: '<p>(i) Write interface P3 inheriting both P1 and P2. (ii) Write a concrete class Concrete inheriting from P3 and overriding the required methods with the proper access specifier, return type and parameters.</p>',
    given: code`
interface P1 {
    double h2(int x);
}
interface P2 {
    String k1();
    void k2();
}`,
    run: code`
interface P1 {
    double h2(int x);
}
interface P2 {
    String k1();
    void k2();
}
interface P3 extends P1, P2 {
}
class Concrete implements P3 {
    @Override
    public double h2(int x) { return x * 2.0; }
    @Override
    public String k1() { return "k1"; }
    @Override
    public void k2() { System.out.println("k2"); }
}
public class Main {
    public static void main(String[] args) {
        Concrete c = new Concrete();
        System.out.println(c.h2(5));
        System.out.println(c.k1());
        c.k2();
    }
}`,
    answer: {
      code: code`
interface P3 extends P1, P2 {
}
class Concrete implements P3 {
    @Override
    public double h2(int x) { return x * 2.0; }   // any double
    @Override
    public String k1() { return "k1"; }           // any String
    @Override
    public void k2() { System.out.println("k2"); }
}`,
      output: '10.0\nk1\nk2',
      html: '<p>The bodies are free; marks are for the signatures: <code>public</code>, the same return type, the same parameter list, and a <code>return</code> where one is needed.</p>'
    }
  });

  F({
    id: 'f213-q1c', paper: 'F213', qno: '1(C)', marks: 3, sub: ['anonymous', 'interface'], type: 'code',
    title: 'Person engineer and doctor as anonymous classes',
    prompt: '<p>Create and assign an object of Person using an anonymous inner class for both variables, so the comments on the last two calls are true.</p>',
    given: code`
interface Person {
    void introduce();
}
public class AnnonEx {
    public static void main(String[] args) {
        Person engineer; // Write your codes
        Person doctor;   // Write your codes

        engineer.introduce(); // should print "Hello, I'm an Engineer"
        doctor.introduce();   // should print "Hello, I'm a Doctor"
    }
}`,
    run: code`
interface Person {
    void introduce();
}
public class AnnonEx {
    public static void main(String[] args) {
        Person engineer = new Person() {
            @Override
            public void introduce() {
                System.out.println("Hello, I'm an Engineer");
            }
        };
        Person doctor = new Person() {
            @Override
            public void introduce() {
                System.out.println("Hello, I'm a Doctor");
            }
        };

        engineer.introduce();
        doctor.introduce();
    }
}`,
    answer: { output: "Hello, I'm an Engineer\nHello, I'm a Doctor", html: '<p>The same pattern as Spring 2022 Q1(B). Learn the shape once: <code>Type name = new Type() { public … method() { … } };</code></p>' }
  });

  F({
    id: 'f211-q6', paper: 'F211', qno: '6', marks: 7.5, sub: ['abstract', 'polymorphism', 'inheritance'], type: 'code',
    title: 'Human → Doctor, Engineer → CSEngineer, CivilEngineer from main alone',
    prompt: '<p>Define the necessary classes so that the output is generated from this code.</p>',
    given: code`
public class Final {
    public static void main(String[] args) {
        Human neurologist = new Doctor();
        Human cs1 = new CSEngineer();
        Human civil1 = new CivilEngineer();
        Engineer cs2 = new CSEngineer();
        Engineer civil2 = new CivilEngineer();

        neurologist.study();
        cs1.study();
        civil1.study();
        cs2.study();
        civil2.study();

        System.out.println("");

        neurologist.work();
        cs1.work();
        civil1.work();
        cs2.work();
        civil2.work();
    }
}`,
    givenOut: 'Studying Human Anatomy\nSolving ODE/PDE\nSolving ODE/PDE\nSolving ODE/PDE\nSolving ODE/PDE\n\nDissecting Human Body\nCoding in Java\nDesigning Structures\nCoding in Java\nDesigning Structures',
    run: code`
abstract class Human {
    abstract void study();
    abstract void work();
}
class Doctor extends Human {
    @Override
    void study() { System.out.println("Studying Human Anatomy"); }
    @Override
    void work() { System.out.println("Dissecting Human Body"); }
}
abstract class Engineer extends Human {
    @Override
    void study() { System.out.println("Solving ODE/PDE"); }   // shared by all engineers
    // work() stays abstract: every engineer works differently
}
class CSEngineer extends Engineer {
    @Override
    void work() { System.out.println("Coding in Java"); }
}
class CivilEngineer extends Engineer {
    @Override
    void work() { System.out.println("Designing Structures"); }
}
public class Final {
    public static void main(String[] args) {
        Human neurologist = new Doctor();
        Human cs1 = new CSEngineer();
        Human civil1 = new CivilEngineer();
        Engineer cs2 = new CSEngineer();
        Engineer civil2 = new CivilEngineer();

        neurologist.study();
        cs1.study();
        civil1.study();
        cs2.study();
        civil2.study();

        System.out.println("");

        neurologist.work();
        cs1.work();
        civil1.work();
        cs2.work();
        civil2.work();
    }
}`,
    answer: {
      output: 'Studying Human Anatomy\nSolving ODE/PDE\nSolving ODE/PDE\nSolving ODE/PDE\nSolving ODE/PDE\n\nDissecting Human Body\nCoding in Java\nDesigning Structures\nCoding in Java\nDesigning Structures',
      html: '<p>The declarations give the hierarchy: Doctor is a Human; CSEngineer is both a Human and an Engineer, so Engineer extends Human. All engineers print the same line for study(), so it belongs once in Engineer. They differ in work(), so that stays abstract. Nobody creates a plain Human or Engineer, so both are abstract.</p>'
    },
    traps: ['Copying study() into both CSEngineer and CivilEngineer works, but shows poor abstraction.', 'work() must be declared in Human, because it is called through Human references.']
  });

  F({
    id: 'f211-q4b', paper: 'F211', qno: '4(B)', marks: 3, sub: ['anonymous', 'inheritance'], type: 'fix',
    title: 'Anonymous subclass of BankAccount: three errors',
    prompt: '<p>Point out the three errors and give the reason for each.</p>',
    given: code`
class BankAccount {
    double balance;
    BankAccount(double balance) {
        this.balance = balance;
    }
    void updateBalance(double newBalance) {
        balance += newBalance;
    }
}
public class MainClass {
    public static void main(String[] args) {
        BankAccount account = new BankAccount() {
            void updateBalance() {
                System.out.println("The balance has been updated");
            }
        };
        account.updateBalance("0");
        account.updateBalance(0);
        account.updateBalance();
    }
}`,
    run: code`
class BankAccount {
    double balance;
    BankAccount(double balance) {
        this.balance = balance;
    }
    void updateBalance(double newBalance) {
        balance += newBalance;
    }
    void updateBalance() { }                              // fix 3
}
public class MainClass {
    public static void main(String[] args) {
        BankAccount account = new BankAccount(100) {      // fix 1
            void updateBalance() {
                System.out.println("The balance has been updated");
            }
        };
        account.updateBalance(0.0);                       // fix 2
        account.updateBalance(0);
        account.updateBalance();
    }
}`,
    answer: {
      output: 'The balance has been updated',
      html: `<ol><li><code>new BankAccount() {…}</code>: BankAccount has only a constructor taking a double. An anonymous class passes its arguments to the parent’s constructor, so write <code>new BankAccount(100) {…}</code>.</li>
<li><code>account.updateBalance("0")</code>: a String cannot be converted to double.</li>
<li><code>account.updateBalance()</code>: the reference type is BankAccount, which has no version without parameters. The anonymous class added a <b>new overload</b>, which cannot be called through the parent reference.</li></ol>
<p><code>account.updateBalance(0)</code> is fine: int widens to double.</p>`
    }
  });

  // ================================================================ 2019 and earlier
  F({
    id: 'f193-q4a', paper: 'F193', qno: '4(a)', marks: 2, sub: ['anonymous'], type: 'code',
    title: 'Anonymous subclass of a normal class: “Adnan is studying”',
    prompt: '<p>Complete the code using an anonymous inner class so it gives the output.</p>',
    given: code`
class Student {
    public void study() {
        System.out.println("Student is studying");
    }
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.study();
        Student adnan = /* your code here */
        adnan.study();
    }
}`,
    givenOut: 'Student is studying\nAdnan is studying',
    run: code`
class Student {
    public void study() {
        System.out.println("Student is studying");
    }
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.study();
        Student adnan = new Student() {
            @Override
            public void study() {
                System.out.println("Adnan is studying");
            }
        };
        adnan.study();
    }
}`,
    answer: { output: 'Student is studying\nAdnan is studying', html: '<p>Anonymous classes work with normal classes, abstract classes and interfaces. Here the unnamed class <b>extends</b> Student and overrides study() for this one object only.</p>' }
  });

  F({
    id: 'f191-q1a', paper: 'F191', qno: '1(a)', marks: 4, sub: ['anonymous', 'abstract', 'overloading'], type: 'code',
    title: 'Anonymous class for abstract A with overloaded abstract methods',
    prompt: '<p>Create an object with reference type A using an anonymous inner class.</p>',
    given: code`
abstract class A {
    public void printSum(int a, int b) {
        System.out.println(a + b);
    }
    public abstract void printSum(int a, int b, int c);
    public abstract void printSum(int a, int b, int c, int d);
}`,
    run: code`
abstract class A {
    public void printSum(int a, int b) {
        System.out.println(a + b);
    }
    public abstract void printSum(int a, int b, int c);
    public abstract void printSum(int a, int b, int c, int d);
}
public class Main {
    public static void main(String[] args) {
        A obj = new A() {
            @Override
            public void printSum(int a, int b, int c) {
                System.out.println(a + b + c);
            }
            @Override
            public void printSum(int a, int b, int c, int d) {
                System.out.println(a + b + c + d);
            }
        };
        obj.printSum(1, 2);
        obj.printSum(1, 2, 3);
        obj.printSum(1, 2, 3, 4);
    }
}`,
    answer: { output: '3\n6\n10', html: '<p>Two methods are abstract, so both need bodies. The two-parameter version is concrete and is inherited.</p>' },
    traps: ['The three methods are overloads: implementing one does not implement the others.']
  });

  F({
    id: 'f183-q1b', paper: 'F183', qno: '1(b)', marks: 4, sub: ['anonymous', 'interface'], type: 'code',
    title: 'Rewrite Fruit / Apple with an anonymous inner class',
    prompt: '<p>Rewrite this program using an anonymous inner class.</p>',
    given: code`
interface Fruit {
    int quantity = 10;
    void isRipe();
}
class Apple implements Fruit {
    public void isRipe() {
        System.out.println("Apples are ripe");
    }
}
public class Test {
    public static void main(String[] args) {
        Apple a = new Apple();
        a.isRipe();
    }
}`,
    run: code`
interface Fruit {
    int quantity = 10;
    void isRipe();
}
public class Test {
    public static void main(String[] args) {
        Fruit a = new Fruit() {          // Apple disappears; the type is Fruit
            @Override
            public void isRipe() {
                System.out.println("Apples are ripe");
            }
        };
        a.isRipe();
    }
}`,
    answer: { output: 'Apples are ripe', html: '<p>Recipe for “rewrite using an anonymous class”: delete the named class, change the variable’s type to the interface, and paste the class body after <code>new Fruit()</code>. End with <code>};</code>.</p>' }
  });

  F({
    id: 'f182-q3b', paper: 'F182', qno: '3(b) OR', marks: 5, sub: ['anonymous', 'abstract'], type: 'code',
    title: 'Rewrite Animal / Bird with an anonymous inner class',
    prompt: '<p>Rewrite this program using an anonymous inner class.</p>',
    given: code`
abstract class Animal {
    public abstract void makeSound();
}
class Bird extends Animal {
    public void makeSound() {
        System.out.println("Chirp");
    }
}
public class Test {
    public static void main(String[] args) {
        Bird obj = new Bird();
        obj.makeSound();
    }
}`,
    run: code`
abstract class Animal {
    public abstract void makeSound();
}
public class Test {
    public static void main(String[] args) {
        Animal obj = new Animal() {
            @Override
            public void makeSound() {
                System.out.println("Chirp");
            }
        };
        obj.makeSound();
    }
}`,
    answer: { output: 'Chirp', html: '<p><code>new Animal() {…}</code> is legal even though Animal is abstract, because the object belongs to the unnamed <b>subclass</b>, which is complete.</p>' }
  });

  F({
    id: 'f181-q2a', paper: 'F181', qno: '2(a)', marks: 2, sub: ['anonymous'], type: 'code',
    title: 'Local class or anonymous class when you need several objects?',
    prompt: '<p>You need objects of a class <code>B extends C</code> inside <code>meth()</code> only, but you need <b>several</b> of them. Will you make B a local class or an anonymous class? Explain and complete the code.</p>',
    given: code`
class A {
    void meth() {
        // Use class here
    }
}
class C {
}`,
    run: code`
class C {
}
class A {
    void meth() {
        class B extends C {              // local class: visible only inside meth()
            public String toString() { return "an object of B"; }
        }
        B b1 = new B();
        B b2 = new B();
        C b3 = new B();
        System.out.println(b1 + ", " + b2 + ", " + b3);
    }
}
public class Main {
    public static void main(String[] args) {
        new A().meth();
    }
}`,
    answer: {
      output: 'an object of B, an object of B, an object of B',
      html: '<p><b>A local class.</b> An anonymous class has no name, so its body would have to be written again for each separate object you create. A local class is written once, has a name, can be instantiated many times, and is still hidden from the rest of the program.</p>'
    }
  });

  F({
    id: 'f181-q2b', paper: 'F181', qno: '2(b)', marks: 6, sub: ['abstract', 'interface', 'polymorphism'], type: 'code',
    title: 'Area → abstract Shape2D → Triangle, Rectangle + compare()',
    prompt: '<p>Shape2D implements the interface Area (one method, getArea()) and is extended by Triangle and Rectangle. Add a method <code>compare</code> to Main that takes any two shapes and gives the one with the larger area, or “Same area”. Do not change main.</p>',
    given: code`
class Main {
    public static void main(String[] args) {
        Triangle t = new Triangle(10, 5);
        System.out.println("Triangle area: " + t.getArea());   // Triangle area: 25
        Rectangle r = new Rectangle(10, 3);
        System.out.println("Rectangle area: " + r.getArea());  // Rectangle area: 30
        System.out.println(compare(t, r));  // Rectangle
        t = new Triangle(10, 10);
        System.out.println(compare(r, t));  // Triangle
        System.out.println(compare(r, r));  // Same area
        System.out.println(compare(t, t));  // Same area
    }
}`,
    run: code`
interface Area {
    int getArea();
}
abstract class Shape2D implements Area {
    protected int a, b;
    Shape2D(int a, int b) {
        this.a = a;
        this.b = b;
    }
    abstract String getName();
    // getArea() is not written here: Shape2D is abstract, so its children owe it
}
class Triangle extends Shape2D {
    Triangle(int base, int height) { super(base, height); }
    @Override
    public int getArea() { return a * b / 2; }
    @Override
    String getName() { return "Triangle"; }
}
class Rectangle extends Shape2D {
    Rectangle(int length, int width) { super(length, width); }
    @Override
    public int getArea() { return a * b; }
    @Override
    String getName() { return "Rectangle"; }
}
class Main {
    static String compare(Shape2D s1, Shape2D s2) {
        if (s1.getArea() > s2.getArea()) return s1.getName();
        if (s2.getArea() > s1.getArea()) return s2.getName();
        return "Same area";
    }
    public static void main(String[] args) {
        Triangle t = new Triangle(10, 5);
        System.out.println("Triangle area: " + t.getArea());
        Rectangle r = new Rectangle(10, 3);
        System.out.println("Rectangle area: " + r.getArea());
        System.out.println(compare(t, r));
        t = new Triangle(10, 10);
        System.out.println(compare(r, t));
        System.out.println(compare(r, r));
        System.out.println(compare(t, t));
    }
}`,
    answer: {
      output: 'Triangle area: 25\nRectangle area: 30\nRectangle\nTriangle\nSame area\nSame area',
      html: '<p>main prints <code>compare(...)</code>, so compare must be <b>static</b> and <b>return a String</b>, although the text says it “prints”. Follow the code, not the wording.</p><p>The expected output shows <code>25</code>, not <code>25.0</code>, so getArea() returns int here. For real use double is better (5 × 5 / 2 would lose the .5).</p>'
    },
    tips: ['<code>s.getClass().getSimpleName()</code> also gives “Triangle” or “Rectangle” without a getName() method.']
  });

  F({
    id: 'f172-q4', paper: 'F172', qno: '4', marks: 8, sub: ['abstract', 'interface', 'polymorphism'], type: 'code',
    title: 'Shape2D: abstract class or interface? Circle, Quadrilateral, Rectangle, Square',
    prompt: `<p>Circle (radius) and Quadrilateral (dim1, dim2) both implement <b>Drawable</b> (<code>void draw()</code>) and get a new parent <b>Shape2D</b> with abstract getArea() and getPerimeter(). Rectangle and Square extend Quadrilateral.</p>
<ol type="i"><li>Should Shape2D be an abstract class or an interface? Why?</li><li>Should Quadrilateral be abstract? Why?</li><li>Write the complete code, with parameterised constructors.</li></ol>`,
    given: code`
public static void main(String[] args) {
    Quadrilateral q1 = new Rectangle(10, 5);
    Quadrilateral q2 = new Square(8);
    Shape2D shape = new Circle(5);
    System.out.println("Area: " + shape.getArea());
    shape = q1;
    System.out.println("Area: " + shape.getArea());
    shape = q2;
    System.out.println("Area: " + shape.getArea());
    System.out.println("Perimeter: " + q2.perimiter());
    Drawable d = q2;
    d.draw();
}`,
    givenOut: 'Area: 78.54\nArea: 50.0\nArea: 64.0\nPerimeter: 32.0\nDrawing Square',
    run: code`
interface Drawable {
    void draw();
}
abstract class Shape2D {
    abstract double getArea();
    abstract double getPerimeter();
}
class Circle extends Shape2D implements Drawable {
    double radius;
    Circle(double radius) { this.radius = radius; }
    @Override
    double getArea() { return Math.round(Math.PI * radius * radius * 100) / 100.0; }   // 2 decimals
    @Override
    double getPerimeter() { return 2 * Math.PI * radius; }
    @Override
    public void draw() { System.out.println("Drawing Circle"); }
}
abstract class Quadrilateral extends Shape2D implements Drawable {
    double dim1, dim2;
    Quadrilateral(double dim1, double dim2) {
        this.dim1 = dim1;
        this.dim2 = dim2;
    }
}
class Rectangle extends Quadrilateral {
    Rectangle(double length, double width) { super(length, width); }
    @Override
    double getArea() { return dim1 * dim2; }
    @Override
    double getPerimeter() { return 2 * (dim1 + dim2); }
    @Override
    public void draw() { System.out.println("Drawing Rectangle"); }
}
class Square extends Quadrilateral {
    Square(double side) { super(side, side); }
    @Override
    double getArea() { return dim1 * dim1; }
    @Override
    double getPerimeter() { return 4 * dim1; }
    @Override
    public void draw() { System.out.println("Drawing Square"); }
}
public class Main {
    public static void main(String[] args) {
        Quadrilateral q1 = new Rectangle(10, 5);
        Quadrilateral q2 = new Square(8);
        Shape2D shape = new Circle(5);
        System.out.println("Area: " + shape.getArea());
        shape = q1;
        System.out.println("Area: " + shape.getArea());
        shape = q2;
        System.out.println("Area: " + shape.getArea());
        System.out.println("Perimeter: " + q2.getPerimeter());   // the paper wrote perimiter()
        Drawable d = q2;
        d.draw();
    }
}`,
    answer: {
      output: 'Area: 78.54\nArea: 50.0\nArea: 64.0\nPerimeter: 32.0\nDrawing Square',
      html: `<p><b>(i) Abstract class.</b> Circle and Quadrilateral are closely related: each <b>is a</b> 2D shape, so Shape2D is a real parent. It can later hold shared state such as a colour, plus concrete methods. (An interface would also compile, since both methods are abstract. Give the reason, not just the word.)</p>
<p><b>(ii) Yes.</b> With only dim1 and dim2 we cannot calculate the area of a general quadrilateral, so getArea() and draw() cannot be written there. It is also too general to create objects of.</p>
<p><b>Paper typo:</b> main calls <code>q2.perimiter()</code> while the text names the method getPerimeter(). The solution uses getPerimeter().</p>`
    },
    traps: ['π × 25 = 78.5398…, but the output shows 78.54: round it.', '<code>Drawable d = q2;</code> compiles only if Quadrilateral itself (the reference type) implements Drawable.']
  });

  F({
    id: 'f162-q2b', paper: 'F162', qno: '2(b)', marks: 2, sub: ['anonymous', 'interface'], type: 'fix',
    title: 'Calling a method the interface does not have',
    prompt: '<p>What is wrong with the following code? Fix it.</p>',
    given: code`
public class Nobody {
    public static void main(String[] args) {
        Somebody person = new Somebody() {
            String name = "nobody";
            public void printName() {
                System.out.println("I am " + name);
            }
            public void printName(String name) {
                System.out.println("I am " + name);
            }
        };
        person.printName("nobody");
    }
}
interface Somebody {
    public void printName();
}`,
    run: code`
public class Nobody {
    public static void main(String[] args) {
        Somebody person = new Somebody() {
            String name = "nobody";
            public void printName() {
                System.out.println("I am " + name);
            }
            public void printName(String name) {
                System.out.println("I am " + name);
            }
        };
        person.printName("nobody");
    }
}
interface Somebody {
    public void printName();
    public void printName(String name);     // the fix
}`,
    answer: {
      output: 'I am nobody',
      html: '<p>person has type <b>Somebody</b>, and Somebody only declares <code>printName()</code>. The compiler checks the reference type, so <code>printName("nobody")</code> is an error even though the object has such a method. Fix: declare it in the interface (above), or call <code>person.printName()</code>.</p>'
    },
    tips: ['Extra fields and extra methods inside an anonymous class are allowed, but nobody outside can reach them through the interface reference.']
  });
})();

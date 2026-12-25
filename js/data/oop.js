// Inheritance & Polymorphism theory page (Lecture 4 + abstract classes and interfaces),
// its visualiser traces and quizzes. Every trace's `expect` is checked against real Java by
// verify/run.sh + verify/check-traces.js (the programs live in verify/demo_<trace id>/).
(function () {
  const { code, T, page, highlight } = OOP;
  const S = (l, n, ...o) => ({ l, n, o });
  const Qz = OOP.Widgets.quizzes;
  const c = (src) => highlight(src);
  const LEC = '<span class="badge lec">📘 Lecture 4</span> ';
  const PS = '<span class="badge paper">📝 Past papers &amp; practice sets</span> ';
  const PP = (s) => '<span class="badge paper">📝 ' + s + '</span>';

  // ================================================================== traces

  T('op-ctor-args', {
    code: code`
class A {
    { System.out.println("A: instance block"); }
    A() { System.out.println("A()"); }
    A(String msg) { System.out.println("A(String): " + msg); }
}
class B extends A {
    B() { System.out.println("B()"); }
    B(String msg) {
        super(msg);
        System.out.println("B(String): " + msg);
    }
}
class C extends B {
    { System.out.println("C: instance block"); }
    C(String msg) {
        System.out.println("C(String): " + msg);
    }
    C() {
        this("hi");
        System.out.println("C()");
    }
}
public class Main {
    public static void main(String[] args) {
        new C();
        new B("x");
    }
}`,
    expect: 'A: instance block\nA()\nB()\nC: instance block\nC(String): hi\nC()\nA: instance block\nA(String): x\nB(String): x',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('new C();', 'One object. It has a part for A, a part for B and a part for C (no fields here). Start in C().', ['new', 'c', 'C', {}], ['call', 'C()', { this: '@c' }]),
      S('this("hi");', '<b>this(...) comes first</b>: jump to C(String) before anything else.', ['call', 'C(String msg)', { this: '@c', msg: '"hi"' }]),
      S('C(String msg) {', 'C(String) has no <code>this(...)</code> and no <code>super(...)</code>, so Java inserts an invisible <code>super();</code>: the <b>no-arg</b> B(), <b>not</b> B(String). The message is not passed up.', ['call', 'B()', { this: '@c' }]),
      S('B() { System.out.println("B()"); }', 'B() also starts with an invisible <code>super();</code> → A().', ['call', 'A()', { this: '@c' }]),
      S('{ System.out.println("A: instance block"); }', 'A’s super() goes to Object (prints nothing). Then A’s <b>own</b> instance blocks and field initializers run, then A()’s body.', ['p', 'A: instance block']),
      S('A() { System.out.println("A()"); }', '', ['p', 'A()']),
      S('B() { System.out.println("B()"); }', 'Back in B: B has no instance blocks, so its body runs.', ['ret'], ['p', 'B()']),
      S('{ System.out.println("C: instance block"); }', 'Back in C(String): super() has returned, so now C’s instance block runs, before C(String)’s body. Each class’s blocks run right after <b>its</b> super() returns.', ['ret'], ['p', 'C: instance block']),
      S('System.out.println("C(String): " + msg);', '', ['p', 'C(String): hi']),
      S('System.out.println("C()");', 'Finally back to the constructor that <code>new</code> called.', ['ret'], ['p', 'C()']),
      S('new B("x");', 'Second object. B(String) starts with an <b>explicit</b> <code>super(msg)</code>, so this time A(String) runs.', ['ret'], ['new', 'b', 'B', {}], ['call', 'B(String msg)', { this: '@b', msg: '"x"' }]),
      S('super(msg);', '', ['call', 'A(String msg)', { this: '@b', msg: '"x"' }]),
      S('{ System.out.println("A: instance block"); }', 'A’s instance block runs once per object, whichever A constructor is used.', ['p', 'A: instance block']),
      S('A(String msg) { System.out.println("A(String): "', '', ['p', 'A(String): x']),
      S('System.out.println("B(String): " + msg);', '', ['ret'], ['p', 'B(String): x']),
      S('new B("x");', '', ['ret'])
    ]
  });

  T('op-fields', {
    code: code`
class Parent {
    int i = 10;
    int k;
    Parent(int j) {
        System.out.println("Parent sees i = " + i);
        j = j * 2;
        i = j * 10;
    }
}
class Child extends Parent {
    Child(int j) {
        super(j);
        System.out.println("Child sees i = " + i + ", j = " + j);
        i = i + j;
    }
}
public class Main {
    public static void main(String[] args) {
        Child c = new Child(4);
        System.out.println(c.i + " " + c.k);
    }
}`,
    expect: 'Parent sees i = 10\nChild sees i = 80, j = 4\n84 0',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Child c = new Child(4);', 'A Child object contains the fields it <b>inherits</b>: one <code>i</code> and one <code>k</code>. Child declares none of its own.', ['new', 'o', 'Child', { i: '0', k: '0' }], ['call', 'Child(int j)', { this: '@o', j: '4' }]),
      S('super(j);', 'super(j) passes the <b>value</b> 4 to Parent’s own parameter j.', ['call', 'Parent(int j)', { this: '@o', j: '4' }]),
      S('int i = 10;', 'Parent’s field initializers run as part of the Parent constructor (after its own super() to Object).', ['f', 'o', 'i', '10']),
      S('System.out.println("Parent sees', '', ['p', 'Parent sees i = 10']),
      S('j = j * 2;', 'This changes <b>Parent’s</b> j only. Child’s j in the frame below is still 4.', ['v', 'j', '8']),
      S('i = j * 10;', 'There is only one <code>i</code> in the object, so Child will see 80.', ['f', 'o', 'i', '80']),
      S('System.out.println("Child sees', 'Back in Child: its own j is 4.', ['ret'], ['p', 'Child sees i = 80, j = 4']),
      S('i = i + j;', '', ['f', 'o', 'i', '84']),
      S('System.out.println(c.i', 'k was never assigned by any constructor, so it keeps its default 0. Always track <b>which constructor sets which field</b>.', ['ret'], ['v', 'c', '@o'], ['p', '84 0'])
    ]
  });

  T('op-dispatch', {
    code: code`
class Animal {
    String name;
    Animal(String name) { this.name = name; }
    void show() { System.out.println("Animal show"); }
    void describe() {
        System.out.print("I am " + name + ": ");
        show();
    }
}
class Dino extends Animal {
    Dino(String name) { super(name); }
    void show() { System.out.println("Dino show"); }
}
class TRex extends Dino {
    TRex() { super("TRex"); }
    void show() {
        super.show();
        System.out.println("TRex show");
    }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Animal("Rat");
        Dino d = new TRex();
        a.show();
        d.show();
        a = d;
        a.show();
        a.describe();
    }
}`,
    expect: 'Animal show\nDino show\nTRex show\nDino show\nTRex show\nI am TRex: Dino show\nTRex show',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Animal a = new Animal("Rat");', '', ['new', 'r', 'Animal', { name: '"Rat"' }], ['v', 'a', '@r']),
      S('Dino d = new TRex();', 'TRex() → super("TRex") → Dino("TRex") → Animal("TRex") sets name. The variable is a Dino, the <b>object</b> is a TRex.', ['new', 't', 'TRex', { name: '"TRex"' }], ['v', 'd', '@t']),
      S('a.show();', 'The object is an Animal → Animal’s show().', ['p', 'Animal show']),
      S('d.show();', 'The object is a TRex → <b>TRex’s</b> show(), even though d is declared Dino.', ['call', 'TRex.show()', { this: '@t' }]),
      S('super.show();', '<code>super.show()</code> runs the parent’s (Dino’s) version first…', ['p', 'Dino show']),
      S('System.out.println("TRex show");', '…then TRex adds its own line.', ['p', 'TRex show']),
      S('a = d;', 'Copies the arrow. The TRex object does <b>not</b> become an Animal; it is still a TRex. (The Rat is now garbage.)', ['ret'], ['v', 'a', '@t']),
      S('a.show();', 'a is declared Animal, but the object is a TRex → TRex.show() again.', ['call', 'TRex.show()', { this: '@t' }]),
      S('super.show();', '', ['p', 'Dino show']),
      S('System.out.println("TRex show");', '', ['p', 'TRex show']),
      S('a.describe();', 'describe() is inherited from Animal; TRex doesn’t override it, so Animal’s describe() runs, with <code>this</code> = the TRex.', ['ret'], ['call', 'Animal.describe()', { this: '@t' }]),
      S('System.out.print("I am "', '<code>print</code>, not println: the next output continues on the same line.', ['pr', 'I am TRex: ']),
      S('show();@1', 'The key trick: this line is written in Animal, but <code>show()</code> means <code>this.show()</code>, and <code>this</code> is a TRex. Overridden methods are chosen by the object <b>even when called from parent code</b>.', ['call', 'TRex.show()', { this: '@t' }]),
      S('super.show();', '', ['p', 'Dino show']),
      S('System.out.println("TRex show");', '', ['p', 'TRex show']),
      S('a.describe();', '', ['ret'], ['ret'])
    ]
  });

  T('op-hide', {
    code: code`
class Animal {
    String name = "Animal";
    String getName() { return name; }
    String kind() { return "animal"; }
    static String tag() { return "A"; }
}
class Cat extends Animal {
    String name = "Cat";
    String kind() { return "cat"; }
    static String tag() { return "C"; }
}
class Dog extends Animal {
    Dog() { name = "Dog"; }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Cat();
        Cat c = (Cat) a;
        System.out.println(a.name + " " + c.name);
        System.out.println(a.getName() + " " + a.kind());
        System.out.println(a.tag() + " " + c.tag());
        Animal d = new Dog();
        System.out.println(d.name + " " + d.getName());
    }
}`,
    expect: 'Animal Cat\nAnimal cat\nA C\nDog Dog',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Animal a = new Cat();', 'Cat <b>declares its own</b> <code>name</code>, so a Cat object holds <b>two</b> name fields: Animal’s and Cat’s. The child’s field <b>hides</b> the parent’s; it doesn’t replace it.', ['new', 'cat', 'Cat', { 'Animal.name': '"Animal"', 'Cat.name': '"Cat"' }], ['v', 'a', '@cat']),
      S('Cat c = (Cat) a;', 'A downcast copies the arrow. Same object, now seen as a Cat.', ['v', 'c', '@cat']),
      S('System.out.println(a.name', '<b>Fields are chosen by the declared type</b> of the reference: a is Animal → Animal.name; c is Cat → Cat.name.', ['p', 'Animal Cat']),
      S('System.out.println(a.getName()', 'getName() is written in Animal, so the <code>name</code> inside it is Animal’s field: "Animal". But kind() is an overridden <b>method</b> → chosen by the object → Cat’s "cat".', ['p', 'Animal cat']),
      S('System.out.println(a.tag()', '<b>Static methods are hidden, not overridden</b>: chosen by the declared type, like fields. a is Animal → "A".', ['p', 'A C']),
      S('Animal d = new Dog();', 'Dog declares <b>no</b> new field. Its constructor assigns the <b>inherited</b> name, so there is only one name, and it becomes "Dog".', ['new', 'dog', 'Dog', { name: '"Animal"' }], ['v', 'd', '@dog'], ['f', 'dog', 'name', '"Dog"']),
      S('System.out.println(d.name', 'One field, so everyone sees "Dog". Overwriting (Dog) and hiding (Cat) give different answers: check whether the child <b>re-declares</b> the field.', ['p', 'Dog Dog'])
    ]
  });

  T('op-static-hide', {
    code: code`
class Parent {
    static void show() { System.out.println("Parent static"); }
    void instanceShow() { System.out.println("Parent instance"); }
}
class Child extends Parent {
    static void show() { System.out.println("Child static"); }
    @Override
    void instanceShow() { System.out.println("Child instance"); }
}
public class OverrideTrap {
    public static void main(String[] args) {
        Parent p = new Child();
        Child c = new Child();

        p.show();          // static: looks at the reference type, Parent
        p.instanceShow();  // instance: looks at the object, a Child
        c.show();          // reference type Child
        Parent.show();     // the honest way to write a static call
    }
}`,
    expect: 'Parent static\nChild instance\nChild static\nParent static',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Parent p = new Child();', 'The variable is a Parent, the object is a Child.', ['new', 'o', 'Child', {}], ['v', 'p', '@o']),
      S('Child c = new Child();', '', ['new', 'o2', 'Child', {}], ['v', 'c', '@o2']),
      S('p.show();', '<b>Static</b> method: the compiler turns <code>p.show()</code> into <code>Parent.show()</code> using p’s <b>declared type</b>. The object is never looked at. This is <b>method hiding</b>, decided at compile time.', ['p', 'Parent static']),
      S('p.instanceShow();', '<b>Instance</b> method, overridden: chosen at run time by the <b>object</b>, a Child. This is real polymorphism.', ['p', 'Child instance']),
      S('c.show();', 'Declared type Child → <code>Child.show()</code>.', ['p', 'Child static']),
      S('Parent.show();', 'Writing static calls with the class name makes it obvious which one runs.', ['p', 'Parent static'])
    ]
  });

  T('op-overload', {
    code: code`
class P {
    void m() { System.out.println("P.m()"); }
    void m(double d) { System.out.println("P.m(double) " + d); }
}
class C extends P {
    void m() {
        System.out.println("C.m()");
        super.m(1.5);
    }
    void m(int a, double d) {
        m(d);
        System.out.println("C.m(int, double) " + a);
    }
    void m(String s) { System.out.println("C.m(String) " + s); }
}
public class Main {
    public static void main(String[] args) {
        P p = new C();
        C c = (C) p;
        p.m();
        p.m(7);
        c.m(3, 2.5);
        c.m("hi");
        // p.m("hi");  // compile error: P has no m(String)
    }
}`,
    expect: 'C.m()\nP.m(double) 1.5\nP.m(double) 7.0\nP.m(double) 2.5\nC.m(int, double) 3\nC.m(String) hi',
    steps: [
      S('public static void main', 'C has four m’s: m() <b>overrides</b> P’s; m(double) is <b>inherited</b>; m(int, double) and m(String) are new <b>overloads</b>.', ['call', 'main()']),
      S('P p = new C();', '', ['new', 'o', 'C', {}], ['v', 'p', '@o']),
      S('C c = (C) p;', '', ['v', 'c', '@o']),
      S('p.m();', 'Step 1, compile time: P has m() ✓. Step 2, run time: the object is a C, and C overrides m() → C.m().', ['call', 'C.m()', { this: '@o' }]),
      S('System.out.println("C.m()");', '', ['p', 'C.m()']),
      S('super.m(1.5);', '', ['p', 'P.m(double) 1.5']),
      S('p.m(7);', 'There is no m(int). The compiler <b>widens</b> int → double and picks m(double). Nobody overrides it, so P’s version runs and prints 7.0.', ['ret'], ['p', 'P.m(double) 7.0']),
      S('c.m(3, 2.5);', 'Overloads are picked by <b>argument types</b> at compile time: (int, double) → C.m(int, double).', ['call', 'C.m(int a, double d)', { this: '@o', a: '3', d: '2.5' }]),
      S('m(d);', 'One argument of type double → the inherited m(double).', ['p', 'P.m(double) 2.5']),
      S('System.out.println("C.m(int, double)', '', ['p', 'C.m(int, double) 3']),
      S('c.m("hi");', 'Through a C reference, C’s overloads are visible.', ['ret'], ['p', 'C.m(String) hi']),
      S('// p.m("hi");', 'Through a P reference this would <b>not compile</b>: P has no m(String). The reference type decides what you may call. Fix: <code>((C) p).m("hi")</code>.')
    ]
  });

  T('op-cast', {
    code: code`
class Human {
    void who() { System.out.println("human"); }
}
class Student extends Human {
    void who() { System.out.println("student"); }
    void study() { System.out.println("studying"); }
}
class Grad extends Student {
    void who() { System.out.println("grad"); }
}
public class Main {
    static void test(Human h) {
        h.who();
        if (h instanceof Student) {
            ((Student) h).study();
        }
    }
    public static void main(String[] args) {
        test(new Human());
        test(new Grad());
        Human h = new Student();
        Student s = (Student) h;
        System.out.println(h == s);
        System.out.println(h instanceof Grad);
        // Grad g = (Grad) h;  // compiles, but ClassCastException at run time
    }
}`,
    expect: 'human\ngrad\nstudying\ntrue\nfalse',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('test(new Human());', 'A parameter of the parent type accepts any subclass object. One method serves them all.', ['new', 'h1', 'Human', {}], ['call', 'test(Human h)', { h: '@h1' }]),
      S('h.who();', '', ['p', 'human']),
      S('if (h instanceof Student) {', 'A plain Human is not a Student → skip.'),
      S('test(new Grad());', '', ['ret'], ['new', 'g1', 'Grad', {}], ['call', 'test(Human h)', { h: '@g1' }]),
      S('h.who();', 'The object is a Grad → Grad’s who().', ['p', 'grad']),
      S('if (h instanceof Student) {', '<code>instanceof</code> is true for the class <b>and its subclasses</b>: a Grad IS-A Student.'),
      S('((Student) h).study();', '<code>h.study()</code> would not compile (Human has no study()). The cast lets the compiler see Student’s methods. It is safe because instanceof checked first.', ['p', 'studying']),
      S('Human h = new Student();', '', ['ret'], ['new', 'st', 'Student', {}], ['v', 'h', '@st']),
      S('Student s = (Student) h;', 'A cast <b>creates no object</b> and changes nothing in the object. It only changes what the compiler lets you call.', ['v', 's', '@st']),
      S('System.out.println(h == s);', 'Same object, two references of different types.', ['p', 'true']),
      S('System.out.println(h instanceof Grad);', 'A Student is not a Grad.', ['p', 'false']),
      S('// Grad g = (Grad) h;', 'This would <b>compile</b> (Grad is a subclass of Human, so it might work) and then throw <b>ClassCastException</b> when it runs, because the object is only a Student. Casting between <b>unrelated</b> classes doesn’t even compile.')
    ]
  });

  T('op-abstract', {
    code: code`
abstract class Shape {
    String name;
    Shape(String name) {
        this.name = name;
        System.out.println("Shape(" + name + ")");
    }
    abstract double area();
    void print() {
        System.out.println(name + " area = " + area());
    }
}
interface Scalable {
    void scale(double f);
}
class Circle extends Shape implements Scalable {
    double r;
    Circle(double r) {
        super("Circle");
        this.r = r;
    }
    double area() { return 3 * r * r; }
    public void scale(double f) { r = r * f; }
}
class Rect extends Shape {
    double w, h;
    Rect(double w, double h) {
        super("Rect");
        this.w = w;
        this.h = h;
    }
    double area() { return w * h; }
}
public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Circle(1), new Rect(2, 3) };
        double total = 0;
        for (Shape s : shapes) {
            s.print();
            total += s.area();
        }
        if (shapes[0] instanceof Scalable) {
            ((Scalable) shapes[0]).scale(2);
        }
        shapes[0].print();
        System.out.println("total = " + total);
    }
}`,
    expect: 'Shape(Circle)\nShape(Rect)\nCircle area = 3.0\nRect area = 6.0\nCircle area = 12.0\ntotal = 9.0',
    steps: [
      S('public static void main', '<code>new Shape(...)</code> is not allowed (Shape is abstract), but Shape <b>references</b> and a Shape <b>array</b> are fine.', ['call', 'main()']),
      S('Shape[] shapes = {', 'First element: <code>new Circle(1)</code>.', ['new', 'ci', 'Circle', { name: 'null', r: '0.0' }], ['call', 'Circle(double r)', { this: '@ci', r: '1.0' }]),
      S('super("Circle");', 'An abstract class <b>has a constructor</b>. It runs through super(...), for the Shape part of the Circle.', ['call', 'Shape(String name)', { this: '@ci', name: '"Circle"' }]),
      S('this.name = name;', '', ['f', 'ci', 'name', '"Circle"']),
      S('System.out.println("Shape("', '', ['p', 'Shape(Circle)']),
      S('this.r = r;', '', ['ret'], ['f', 'ci', 'r', '1.0']),
      S('Shape[] shapes = {', 'Second element: <code>new Rect(2, 3)</code>.', ['ret'], ['new', 're', 'Rect', { name: 'null', w: '0.0', h: '0.0' }], ['call', 'Rect(double w, double h)', { this: '@re', w: '2.0', h: '3.0' }]),
      S('super("Rect");', '', ['call', 'Shape(String name)', { this: '@re', name: '"Rect"' }]),
      S('this.name = name;', '', ['f', 're', 'name', '"Rect"']),
      S('System.out.println("Shape("', '', ['p', 'Shape(Rect)']),
      S('this.w = w;', '', ['ret'], ['f', 're', 'w', '2.0']),
      S('this.h = h;', '', ['f', 're', 'h', '3.0']),
      S('Shape[] shapes = {', 'The array holds a Circle and a Rect under one parent type: a <b>heterogeneous</b> array.', ['ret'], ['arr', 'SA', 'Shape', ['@ci', '@re']], ['v', 'shapes', '@SA']),
      S('double total = 0;', '', ['v', 'total', '0.0']),
      S('for (Shape s : shapes) {', '', ['v', 's', '@ci'], ['ptr', 'SA', 's', 0]),
      S('s.print();', 'print() is a concrete method written in Shape…', ['call', 'Shape.print()', { this: '@ci' }]),
      S('System.out.println(name + " area = "', '…and it calls the <b>abstract</b> area(). At run time that means the object’s area(): Circle’s, 3 × 1 × 1. The parent’s code uses the child’s implementation.', ['p', 'Circle area = 3.0']),
      S('total += s.area();', '', ['ret'], ['v', 'total', '3.0']),
      S('for (Shape s : shapes) {', '', ['v', 's', '@re'], ['ptr', 'SA', 's', 1]),
      S('s.print();', '', ['call', 'Shape.print()', { this: '@re' }]),
      S('System.out.println(name + " area = "', 'Same line, now Rect’s area(): 2 × 3.', ['p', 'Rect area = 6.0']),
      S('total += s.area();', '', ['ret'], ['v', 'total', '9.0']),
      S('if (shapes[0] instanceof Scalable) {', '<code>instanceof</code> works with interfaces too. A Circle implements Scalable, a Rect doesn’t.', ['vd', 's'], ['ptr', 'SA', 's', null]),
      S('((Scalable) shapes[0]).scale(2);', 'Shape has no scale(), so cast to the interface type first.', ['call', 'Circle.scale(double f)', { this: '@ci', f: '2.0' }]),
      S('public void scale(double f)', 'The implementation must be <b>public</b>, because interface methods are public.', ['f', 'ci', 'r', '2.0']),
      S('shapes[0].print();', 'r is now 2 → 3 × 2 × 2 = 12.', ['ret'], ['p', 'Circle area = 12.0']),
      S('System.out.println("total = "', '', ['p', 'total = 9.0'])
    ]
  });

  // ================================================================== quizzes
  T('op-upcast', {
    code: code`
class Animal {
    void eat() {
        System.out.println("Animal is eating");
    }

    void makeSound() {
        System.out.println("Generic animal sound");
    }
}

class Dog extends Animal {
    @Override
    void makeSound() {
        System.out.println("Bark!");
    }

    void fetch() {
        System.out.println("Dog is fetching the ball");
    }
}

class Cat extends Animal {
    @Override
    void makeSound() {
        System.out.println("Meow!");
    }
}

public class UpcastDemo {
    // Use Case: Single method handles ANY Animal subtype!
    static void checkup(Animal a) {
        a.eat();          // Calls inherited method
        a.makeSound();    // Runtime polymorphism: runs Dog's or Cat's overridden version!
        // a.fetch();     // COMPILE ERROR: Animal reference doesn't know about fetch()
    }

    public static void main(String[] args) {
        // 1. Explicit variable upcasting (implicit - no cast needed)
        Animal myPet = new Dog();
        myPet.makeSound();               // Prints "Bark!" (actual object is Dog)

        // 2. Real-world use case: Heterogeneous collections/arrays
        Animal[] shelter = { new Dog(), new Cat() };
        for (Animal a : shelter) {
            checkup(a);                  // Upcasts automatically when passed to checkup(Animal)
        }
    }
}`,
    expect: 'Bark!\nAnimal is eating\nBark!\nAnimal is eating\nMeow!',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Animal myPet = new Dog();', '<b>Upcast</b>: a Dog object, an Animal reference. Automatic, no <code>(Animal)</code> needed, because every Dog IS-A Animal. The object is still 100% Dog.', ['new', 'd1', 'Dog', {}], ['v', 'myPet', '@d1']),
      S('myPet.makeSound();', 'The compiler checks that <b>Animal</b> has makeSound(). At run time the JVM follows the arrow to a Dog and runs Dog’s version.', ['p', 'Bark!']),
      S('Animal[] shelter = { new Dog(), new Cat() };', '<b>Use case</b>: one Animal[] holds Dogs and Cats together. Each slot is an Animal reference to a different kind of object.', ['new', 'd2', 'Dog', {}], ['new', 'c', 'Cat', {}], ['arr', 'S', 'Animal', ['@d2', '@c']], ['v', 'shelter', '@S']),
      S('for (Animal a : shelter) {', '', ['v', 'a', '@d2']),
      S('checkup(a);', '<b>Use case</b>: one method, checkup(Animal), accepts every Animal subtype.', ['call', 'checkup(Animal a)', { a: '@d2' }]),
      S('a.eat();', 'Dog doesn’t override eat(), so the inherited Animal version runs.', ['p', 'Animal is eating']),
      S('a.makeSound();', 'Overridden → the object’s version: Dog.', ['p', 'Bark!']),
      S('// a.fetch();', 'What you <b>lose</b>: through an Animal reference only Animal’s methods are visible. fetch() exists only in Dog → compile error.'),
      S('for (Animal a : shelter) {', '', ['ret'], ['v', 'a', '@c']),
      S('checkup(a);', 'The very same line, now with a Cat.', ['call', 'checkup(Animal a)', { a: '@c' }]),
      S('a.eat();', '', ['p', 'Animal is eating']),
      S('a.makeSound();', 'Same line, different object → Cat’s version.', ['p', 'Meow!'], ['ret'])
    ]
  });

  T('op-safecast', {
    code: code`
class Animal {
    void makeSound() { System.out.println("Generic animal sound"); }
}
class Dog extends Animal {
    @Override
    void makeSound() { System.out.println("Bark!"); }
    void fetch() { System.out.println("Dog is fetching the ball"); }
}
class Cat extends Animal {
    @Override
    void makeSound() { System.out.println("Meow!"); }
}

public class SafeCastTest {
    static void processAnimal(Animal a) {
        a.makeSound();
        if (a instanceof Dog) {
            Dog d = (Dog) a;     // guaranteed safe: checked first
            d.fetch();
        }
    }

    public static void main(String[] args) {
        Animal[] zoo = { new Dog(), new Cat() };

        for (Animal animal : zoo) {
            processAnimal(animal);
            System.out.println("---");
        }
    }
}`,
    expect: 'Bark!\nDog is fetching the ball\n---\nMeow!\n---',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Animal[] zoo = { new Dog(), new Cat() };', '', ['new', 'd', 'Dog', {}], ['new', 'c', 'Cat', {}], ['arr', 'Z', 'Animal', ['@d', '@c']], ['v', 'zoo', '@Z']),
      S('for (Animal animal : zoo) {', '', ['v', 'animal', '@d']),
      S('processAnimal(animal);', 'Inside, the method only knows it has “some Animal”.', ['call', 'processAnimal(Animal a)', { a: '@d' }]),
      S('a.makeSound();', '', ['p', 'Bark!']),
      S('if (a instanceof Dog) {', '<code>instanceof</code> looks at the <b>object</b>, not the reference type. The object is a Dog → true.'),
      S('Dog d = (Dog) a;', '<b>Downcast</b>: a new Dog-type reference to the <b>same</b> object. No object is created or changed; Dog’s methods are now unlocked.', ['v', 'd', '@d']),
      S('d.fetch();', '', ['p', 'Dog is fetching the ball']),
      S('System.out.println("---");', '', ['ret'], ['p', '---']),
      S('for (Animal animal : zoo) {', '', ['v', 'animal', '@c']),
      S('processAnimal(animal);', '', ['call', 'processAnimal(Animal a)', { a: '@c' }]),
      S('a.makeSound();', '', ['p', 'Meow!']),
      S('if (a instanceof Dog) {', 'A Cat is not a Dog → false, so the cast is skipped. Without this check, <code>(Dog) a</code> would compile and then throw <b>ClassCastException</b>.'),
      S('System.out.println("---");', '', ['ret'], ['p', '---'])
    ]
  });

  T('op-static-bind', {
    code: code`
class Printer {
    // Method Overloading -> resolved by Static Binding
    void print(int x) {
        System.out.println("Printing int: " + x);
    }

    void print(String s) {
        System.out.println("Printing String: " + s);
    }
}

class Parent {
    String role = "Parent Field";

    static void staticGreet() {
        System.out.println("Hello from Parent (static)");
    }
}

class Child extends Parent {
    String role = "Child Field"; // Hides Parent's 'role' (not overriding!)

    static void staticGreet() {
        System.out.println("Hello from Child (static)"); // Hides Parent's method
    }
}

public class StaticBindingDemo {
    public static void main(String[] args) {
        // 1. Overloading resolved at compile time by argument type
        Printer p = new Printer();
        p.print(42);            // Compiler binds to print(int)
        p.print("Java");        // Compiler binds to print(String)

        // 2. Static methods & variables resolved at compile time by REFERENCE type
        Parent ref = new Child();
        ref.staticGreet();      // Compiler sees reference type 'Parent' -> calls Parent.staticGreet()
        System.out.println(ref.role); // Compiler sees reference type 'Parent' -> reads "Parent Field"
    }
}`,
    expect: 'Printing int: 42\nPrinting String: Java\nHello from Parent (static)\nParent Field',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Printer p = new Printer();', '', ['new', 'pr', 'Printer', {}], ['v', 'p', '@pr']),
      S('p.print(42);', '<b>Static binding</b>: javac sees an int argument and locks in print(int) while compiling.', ['call', 'print(int x)', { this: '@pr', x: '42' }]),
      S('System.out.println("Printing int: "', '', ['p', 'Printing int: 42']),
      S('p.print("Java");', 'A String argument → print(String), also fixed at compile time.', ['ret'], ['call', 'print(String s)', { this: '@pr', s: '"Java"' }]),
      S('System.out.println("Printing String: "', '', ['p', 'Printing String: Java']),
      S('Parent ref = new Child();', 'The object is a Child and holds <b>two</b> role fields: Parent’s and Child’s.', ['ret'], ['new', 'o', 'Child', { 'Parent.role': '"Parent Field"', 'Child.role': '"Child Field"' }], ['v', 'ref', '@o']),
      S('ref.staticGreet();', 'static methods aren’t overridden, only hidden. javac uses the <b>reference type</b> (Parent) and never looks at the object.', ['p', 'Hello from Parent (static)']),
      S('System.out.println(ref.role);', 'Fields are statically bound too: reference type Parent → Parent’s role.', ['p', 'Parent Field'])
    ]
  });

  T('op-dynamic-bind', {
    code: code`
class Shape {
    void draw() {
        System.out.println("Drawing a generic shape");
    }
}

class Circle extends Shape {
    @Override
    void draw() {
        System.out.println("Drawing a Circle");
    }
}

class Square extends Shape {
    @Override
    void draw() {
        System.out.println("Drawing a Square");
    }
}

public class DynamicBindingDemo {
    public static void main(String[] args) {
        Shape s;                // Single reference variable of type Shape

        s = new Circle();       // Actual object in heap = Circle
        s.draw();               // JVM checks actual object -> runs Circle.draw()

        s = new Square();       // Actual object in heap = Square
        s.draw();               // JVM checks actual object -> runs Square.draw()
    }
}`,
    expect: 'Drawing a Circle\nDrawing a Square',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('s = new Circle();', '', ['new', 'c', 'Circle', {}], ['v', 's', '@c']),
      S('s.draw();', 'Compile time: “does <b>Shape</b> have draw()? Yes.” javac does not pick a body. Run time: the JVM follows s to a Circle → Circle.draw().', ['p', 'Drawing a Circle']),
      S('s = new Square();', 'Same variable, new object. The Circle is now unreachable.', ['new', 'q', 'Square', {}], ['v', 's', '@q']),
      S('s.draw();@2', 'The <b>same kind of line</b>, but s now points to a Square → Square.draw(). That is <b>dynamic binding</b>.', ['p', 'Drawing a Square'])
    ]
  });

  T('op-binding-trap', {
    code: code`
class Vehicle {
    int speed = 60;                         // Field -> Static binding (Reference type)

    static void category() {                // static method -> Static binding (Reference type)
        System.out.println("General Vehicle");
    }

    void start() {                          // Instance method -> Dynamic binding (Actual object)
        System.out.println("Vehicle starting");
    }
}

class Car extends Vehicle {
    int speed = 120;

    static void category() {
        System.out.println("Passenger Car");
    }

    @Override
    void start() {
        System.out.println("Car engine roaring");
    }
}

public class BindingExamTrap {
    public static void main(String[] args) {
        Vehicle v = new Car();              // Reference = Vehicle | Actual Object = Car

        v.start();                          // Dynamic binding -> Car's method
        v.category();                       // Static binding  -> Vehicle's static method
        System.out.println(v.speed);        // Static binding  -> Vehicle's field
    }
}`,
    expect: 'Car engine roaring\nGeneral Vehicle\n60',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Vehicle v = new Car();', 'Write both types down: <b>reference = Vehicle</b>, <b>object = Car</b>. The Car holds two speed fields.', ['new', 'o', 'Car', { 'Vehicle.speed': '60', 'Car.speed': '120' }], ['v', 'v', '@o']),
      S('v.start();', 'Overridden instance method → <b>dynamic</b> binding → the object decides: Car.', ['p', 'Car engine roaring']),
      S('v.category();', 'static method → <b>static</b> binding → the reference type decides: Vehicle.', ['p', 'General Vehicle']),
      S('System.out.println(v.speed);', 'Field → <b>static</b> binding → Vehicle’s speed, 60 (not 120).', ['p', '60'])
    ]
  });

  Qz.p9 = { q: '<p><code>Animal a = null;</code> What does <code>a instanceof Dog</code> do?</p>', opts: ['true', 'false', 'NullPointerException', 'Compile error'], ans: 1, why: '<p><code>null instanceof</code> anything is always <b>false</b>, with no crash. That is why an instanceof check also protects you from null.</p>' };
  Qz.p10 = { q: '<p><code>Dog d = (Dog) new String("hi");</code> (Dog extends Animal). What happens?</p>', opts: ['Works', 'Compile error', 'ClassCastException at run time', 'd becomes null'], ans: 1, why: '<p>String and Dog are <b>unrelated</b>: no String can ever be a Dog, so the compiler rejects it (“incompatible types”). Only casts within one hierarchy compile and wait until run time to be checked.</p>' };
  Qz.p11 = { q: '<p>Which call uses <b>dynamic</b> binding? (<code>Vehicle v = new Car();</code>, Car overrides start() and hides the static category().)</p>', opts: ['<code>v.category()</code>', '<code>v.start()</code>', '<code>v.speed</code>', '<code>v.start(5)</code> picking between overloads start() and start(int)'], ans: 1, why: '<p>Only overridden <b>instance</b> methods are bound at run time. static methods, fields, and the choice between overloads are fixed by the compiler from the reference and argument types.</p>' };
  Qz.p1 = { q: '<p>B has <code>B()</code> and <code>B(String msg)</code>. C extends B and has <code>C(String msg) { System.out.println(msg); }</code>. Which B constructor does <code>new C("Hi")</code> run?</p>', opts: ['B(String msg), with "Hi"', 'B()', 'Neither', 'Both'], ans: 1, why: '<p>No <code>super(...)</code> written ⇒ the compiler inserts <code>super();</code>, the <b>no-arg</b> parent constructor. Arguments are never passed up by themselves ' + PP('Summer 2018 Q3(b)') + '.</p>' };
  Qz.p2 = { q: '<p>Parent has <code>void show()</code> and <code>void describe() { show(); }</code>. Child overrides only show(). What does <code>new Child().describe()</code> run?</p>', opts: ['Parent’s show(), because describe() is in Parent', 'Child’s show()', 'Compile error', 'Both'], ans: 1, why: '<p><code>show()</code> inside describe() means <code>this.show()</code>, and <code>this</code> is a Child. Overridden methods are chosen by the object, even when the call is written in the parent.</p>' };
  Qz.p3 = { q: '<p>Child declares <code>String name = "Cat";</code> while Parent has <code>String name = "Animal";</code>. With <code>Parent p = new Child();</code>, what is <code>p.name</code>?</p>', opts: ['"Cat"', '"Animal"', 'null', 'Compile error'], ans: 1, why: '<p>Fields are not overridden. The child’s field hides the parent’s, and the <b>reference type</b> picks which one you read ' + PP('Fall 2023 Q1(b)') + '.</p>' };
  Qz.p4 = { q: '<p><code>Animal a = new Animal(); Dog d = (Dog) a;</code> (Dog extends Animal). What happens?</p>', opts: ['Works', 'Compile error', 'ClassCastException at run time', 'd becomes null'], ans: 2, why: '<p>It compiles because Dog and Animal are related, but the object is only an Animal, so the cast fails when it runs ' + PP('Summer 2025 Q5') + '. Guard with <code>instanceof</code>.</p>' };
  Qz.p5 = { q: '<p>Parent has <code>void m(double d)</code>. The child adds <code>void m(int a, double d)</code>. With <code>Parent p = new Child();</code>, which line compiles?</p>', opts: ['<code>p.m(7)</code>', '<code>p.m(3, 2.5)</code>', 'Both', 'Neither'], ans: 0, why: '<p><code>p.m(7)</code> widens 7 to 7.0 and calls m(double). <code>p.m(3, 2.5)</code> needs a method that only Child has, and p is declared Parent ' + PP('Spring 2019 Q3(a)') + '.</p>' };
  Qz.p6 = { q: '<p>Parent: <code>public boolean honk()</code>. Which child method is a legal override?</p>', opts: ['<code>public void honk()</code>', '<code>protected boolean honk()</code>', '<code>public boolean honk()</code>', '<code>public static boolean honk()</code>'], ans: 2, why: '<p>Same name, parameters and return type, and access equal or wider. A different return type ' + PP('Fall 2024 Q2') + ', narrower access, or static all fail to compile.</p>' };
  Qz.p7 = { q: '<p>Which can be declared together?</p>', opts: ['<code>abstract final class X</code>', '<code>private abstract void m();</code>', '<code>abstract class X</code> with no abstract methods', '<code>abstract void m() { }</code>'], ans: 2, why: '<p>An abstract class may have zero abstract methods ' + PP('Spring 2019 Q3(b)') + '. abstract + final, abstract + private and an abstract method with a body are all compile errors ' + PP('Spring 2019 Q6(b), Summer 2023 Q5(a)') + '.</p>' };
  Qz.p8 = { q: '<p><code>interface I { void m(); }</code> and <code>class C implements I { void m() { } }</code>. What happens?</p>', opts: ['Compiles', 'Compile error: m() must be public', 'Compile error: C must be abstract', 'Runtime error'], ans: 1, why: '<p>Interface methods are implicitly <code>public abstract</code>. Leaving out <code>public</code> in C makes the access weaker, which is not allowed ' + PP('Summer 2018 Q1(d)') + '.</p>' };

  // ================================================================== page
  page('oop', {
    title: '🧬 Inheritance &amp; Polymorphism',
    intro: '<p class="muted">Lecture 4 covers the three OOP principles: <b>inheritance</b>, <b>encapsulation</b> and <b>polymorphism</b>. Abstract classes and interfaces aren’t in the mid slides, but they are asked in almost every paper and have their own practice sets, so they are covered here too. The <span class="badge paper">📝 Fall 2023</span> tags mark tricks taken from past mid questions; the last section is a checklist of every trick by question type.</p>',
    sections: [
      {
        id: 'inheritance', title: 'Inheritance: <code>extends</code>', qlinks: 'inheritance',
        html: `<p>${LEC}Inheritance is the process by which one class <b>acquires the properties</b> (fields and methods) of another. It supports hierarchical classification and lets you <b>reuse</b> existing code with little or no change.</p>
${c(`class Parent {
    public int parentVariable = 10;
    public void parentMethod() { System.out.println("Parent Method"); }
}
class Child extends Parent {              // Child IS-A Parent
    public int childVariable = 5;
    public void childMethod() {
        parentMethod();                   // inherited: usable as if written here
        System.out.printf("In Child ParentVariable=%d, ChildVariable=%d", parentVariable, childVariable);
    }
}`)}
<div class="table-wrap"><table><tr><th>The class that is extended</th><th>The class that extends</th></tr><tr><td>superclass, parent, base, ancestor</td><td>subclass, child, derived, extended class</td></tr></table></div>
<h3>What does a child get?</h3>
<div class="table-wrap"><table><tr><th>Parent member</th><th>In the child</th></tr>
<tr><td>public / protected fields and methods</td><td>✅ inherited and usable as if written in the child</td></tr>
<tr><td>default (no modifier) members</td><td>✅ only if the child is in the <b>same package</b></td></tr>
<tr><td>private fields</td><td>exist inside every child object, but the child’s code <b>can’t name them</b>. Use the parent’s getters/setters, or make them protected.</td></tr>
<tr><td>constructors</td><td>❌ not inherited, but always <b>called</b> through <code>super(...)</code></td></tr>
<tr><td>static members</td><td>shared, still one copy for the whole hierarchy</td></tr></table></div>
<p>A child object is <b>one object</b> with room for every field of every class above it. Watch a parent constructor and a child constructor work on the same field:</p>
<div data-trace="op-fields"></div>
<h3>Types of inheritance</h3>
<ul><li><b>Single</b>: one parent → one child.</li><li><b>Multilevel</b>: A → B → C (a child becomes a parent) ${PP('Fall 2025 Q4')}.</li><li><b>Hierarchical</b>: one parent → many children.</li><li><b>Multiple</b> (many parents → one child) and <b>hybrid</b>: <b>not supported</b> for classes in Java. A class extends exactly one class. (It can implement many interfaces; see below.)</li></ul>
<div class="callout trap"><b class="t">Traps seen in the papers</b><ul>
<li>${PP('Fall 2021 Q5(a)')} There is only one field <code>i</code> (declared in Parent). Each constructor has its <b>own</b> parameter j, so doubling j in Parent doesn’t change Child’s j.</li>
<li>${PP('Summer 2019 Q1(b)')} <code>B(int a, int b) { super(a); }</code> never stores b, so the field b stays 0. Track which constructor sets which field.</li>
<li>${PP('Fall 2021 Q4, Spring 2024 Q2')} <code>if (experience &gt; 5)</code> in the child doesn’t compile when experience is private in the parent. Use <code>getExperience()</code>.</li>
<li>${PP('Summer 2020 Q1(a), Fall 2019 Q4(a)')} Across packages, the child sees only public and protected members, and <code>pack1.pack2</code> is a different package from <code>pack1</code>.</li></ul></div>`
      },
      {
        id: 'super', title: 'The <code>super</code> keyword', qlinks: 'inheritance',
        html: `<p>${LEC}<code>super</code> refers to the <b>immediate parent</b> part of the current object. It has three uses:</p>
<ol><li><code>super.field</code>: the parent’s field when the child declares a field with the same name (the child’s field <b>hides</b> the parent’s).</li>
<li><code>super.method()</code>: the parent’s version of an overridden method. Use it to <b>reuse</b> the parent’s output and add to it.</li>
<li><code>super(args)</code>: call a parent constructor (must be the first statement).</li></ol>
<div data-trace="demo-hide"></div>
<h3>Fields are hidden; methods are overridden</h3>
<p>If the child <b>re-declares</b> a field, the object holds two fields with that name. Which one you get depends on the <b>declared type</b> (or the class the code is written in), never on the object. Static methods behave the same way. Only instance methods are chosen by the object.</p>
<div data-trace="op-hide"></div>
<div data-widget="quiz" data-id="p3"></div>
<h3>Static methods are hidden, not overridden</h3>
<p>If a child declares a <b>static</b> method with exactly the same signature as a static method in its parent, that is <b>method hiding</b>, not overriding. The call is fixed at compile time from the <b>reference type</b>, so there is no runtime polymorphism. Compare it with an overridden instance method on the same object:</p>
<div data-trace="op-static-hide"></div>
<div class="callout trap"><b class="t">Rules to remember</b><ul>
<li><code>@Override</code> on a static method is a compile error: there is nothing to override.</li>
<li>A static method can’t hide an instance method, and an instance method can’t override a static one (both are compile errors).</li>
<li>Seen in ${PP('Spring 2023 Q4')}: <code>Parent x = new Child(); x.printDetails();</code> with static printDetails() runs <b>Parent’s</b> version.</li></ul></div>
<div class="callout trap"><b class="t">Traps seen in the papers</b><ul>
<li>${PP('Fall 2023 Q1(b)')} Pokemon re-declares <code>name</code> and <code>color</code>, but <code>showNameColor()</code> is written in Animal, so it prints Animal’s fields: <code>Unknown</code> and <code>null</code>.</li>
<li>${PP('Summer 2025 Q5')} Rectangle’s constructor does <code>this.className = "Rectangle"</code> without re-declaring the field, so it <b>overwrites</b> the inherited one, and even a Shape reference reads "Rectangle".</li>
<li>${PP('Spring 2023 Q4')} Static methods are hidden: <code>Parent x = new Child(); x.printDetails();</code> runs Parent’s static version.</li></ul></div>`
      },
      {
        id: 'ctor-order', title: '<code>super()</code> and constructor order', qlinks: 'ctor-chain',
        html: `<p>${LEC}When an object of a subclass is created, the constructors run <b>in hierarchy order, from the top down</b>.</p>
<div data-trace="demo-chain"></div>
<h3>Rules</h3><ol>
<li><code>super(...)</code> must be the <b>first statement</b> of a constructor. (So a constructor can’t contain both <code>this(...)</code> and <code>super(...)</code>.)</li>
<li>If you write neither, the compiler inserts <code>super();</code>, a call to the parent’s <b>no-arg</b> constructor. Arguments are <b>never</b> passed up automatically.</li>
<li>That only works if the parent has no constructor at all or has a no-arg one. Otherwise it is a compile error (<i>constructor Vehicle in class Vehicle cannot be applied to given types</i>). Fix: call <code>super(args)</code> yourself.</li>
<li>Each class’s field initializers and instance blocks run right <b>after its own super()</b> returns, before its constructor body. So for <code>new C()</code>: A’s blocks, A’s body, B’s blocks, B’s body, C’s blocks, C’s body.</li>
<li>A <code>this(...)</code> call is followed first; the <code>super(...)</code> happens in the constructor at the end of the this-chain.</li></ol>
${c(`class Vehicle {
    Vehicle(String name) { System.out.printf("Vehicle %s is created.\\n", name); }
}
class Bike extends Vehicle {
    Bike() {
        super("Bike");                    // without this line: compile error
        System.out.println("Bike is created.");
    }
}`)}
<p>All five rules in one program: an invisible <code>super()</code> that ignores the message, instance blocks at two levels, a <code>this(...)</code> chain, and an explicit <code>super(msg)</code>.</p>
<div data-trace="op-ctor-args"></div>
<div data-widget="quiz" data-id="p1"></div>
<div data-widget="quiz" data-id="o1"></div>
<div class="callout tip"><b class="t">Exam trick</b>For “write the output” with inheritance: at every <code>new</code>, walk up to the top class, then print constructors on the way <b>down</b>. With a <code>this(...)</code> inside, follow it first (see the Class &amp; Object init-order section). Count the lines: a Magpie (Animal → Bird → Magpie) prints three constructor lines ${PP('Spring 2019 Q1')}.</div>
<div class="callout trap"><b class="t">Traps seen in the papers</b><ul>
<li>${PP('Summer 2018 Q3(b)')} <code>C(String msg)</code> with no <code>super(msg)</code> prints “Inside A”, “Inside B”, then “C: University”: the parents’ <b>no-arg</b> constructors run.</li>
<li>${PP('Fall 2019 Q3(a), Spring 2024 Q2, Fall 2022 Q3')} Parent has only a parameterised constructor ⇒ each child constructor must start with <code>super(args)</code>. Adding a parameterised constructor to the parent also removes its free no-arg one.</li>
<li>${PP('Fall 2024 Q2')} <code>this(brand); this(serial);</code> in one constructor: only one constructor call is allowed, and it must be first.</li>
<li>${PP('Fall 2023 Q1(b)')} A child with <b>no</b> constructor still gets a default one that calls <code>super()</code>, so the parent’s instance block and constructor print for it too.</li>
<li>${PP('Fall 2025 Q4')} In “write the class” questions, pass arguments to <code>super(...)</code> in the order the <b>parent constructor</b> expects, which may differ from the order in main or in the diagram.</li></ul></div>`
      },
      {
        id: 'object', title: 'The Object class',
        html: `<p>${LEC}Every class inherits, directly or indirectly, from <code>java.lang.Object</code>: <code>class Parent { }</code> means <code>class Parent extends Object { }</code>. That’s why every object has these methods:</p>
<ul><li><code>toString()</code>: the String form of the object. <code>println(obj)</code> and <code>"" + obj</code> call it. Override it for readable output. The object’s <b>own</b> version runs, Panda’s or Dinosaur’s, whatever the reference type ${PP('Fall 2017 Q1')}.</li>
<li><code>equals(Object o)</code>: by default it uses <code>==</code> (same object?). Override it to compare contents (see <a href="#/q/181-q4b">Spring 2018 Q4(b)</a>). The parameter must be <code>Object</code>, or you overload instead of override.</li>
<li><code>hashCode()</code>, <code>clone()</code>, <code>getClass()</code>.</li></ul>
${c(`@Override
public String toString() {
    return name + " (" + price + ")";     // used by println(obj)
}`)}`
      },
      {
        id: 'encapsulation', title: 'Encapsulation (recap)', qlinks: 'encapsulation',
        html: `<p>${LEC}Encapsulation <b>binds data and the code that manipulates it</b> and keeps both safe from outside misuse, like a protective wrapper. The class is the unit of encapsulation; access modifiers are the tool: <b>private fields + public getters/setters</b>.</p>
<p><b>Benefits:</b> hide complexity from users, apply logic when a field is updated (validation), easier maintenance, and fields can be read-only or write-only. Full notes: <a href="#/learn/class-object/encapsulation">Class &amp; Object → Encapsulation</a>.</p>
<div class="callout tip"><b class="t">With inheritance ${PP('Summer 2023 Q2, Fall 2021 Q4')}</b>The parent keeps its fields private and offers getters/setters; the child calls <code>super(...)</code> to set them and the getters to read them. A <b>read-only</b> field (like an IMEI) has a getter and no setter.</div>`
      },
      {
        id: 'polymorphism', title: 'Polymorphism: three kinds', qlinks: 'overriding',
        html: `<p>${LEC}<b>Poly</b> = many, <b>morph</b> = forms: “one interface, multiple methods”. The same call behaves differently depending on the object’s type. Java has three forms:</p>
<div class="table-wrap"><table><tr><th></th><th>Method overloading</th><th>Method overriding</th><th>Subclass polymorphism</th></tr>
<tr><td>What</td><td>same name, <b>different parameters</b> (same class or subclass)</td><td>child <b>re-implements</b> a parent method with the same signature</td><td>a <b>parent reference</b> holds a <b>child object</b></td></tr>
<tr><td>Decided</td><td>compile time (static binding)</td><td>run time (dynamic binding)</td><td>run time</td></tr>
<tr><td>Return type</td><td>may differ (not part of the signature)</td><td>must be the same</td><td>–</td></tr>
<tr><td>Example</td><td><code>test()</code>, <code>test(int)</code>, <code>test(double)</code></td><td>Child.display() replaces Parent.display()</td><td><code>Animal a = new Bird();</code></td></tr></table></div>
<h3>Overriding rules</h3><ul>
<li>Same <b>name, parameter list and return type</b> as the parent method.</li>
<li>Access must be <b>equal or wider</b> (public can’t become protected).</li>
<li>Can’t override <code>final</code>, <code>static</code> or <code>private</code> methods. (Static ones are <b>hidden</b>; see <a href="#/q/231-q4">Spring 2023 Q4</a>.)</li>
<li>Use <code>super.method()</code> inside the override to run the parent’s code too.</li>
<li><code>@Override</code> asks the compiler to check that you really override. It is spelt with a capital O: <code>@override</code> doesn’t compile ${PP('Summer 2023 Q4')}.</li></ul>
<div data-widget="quiz" data-id="o3"></div>
<div data-widget="quiz" data-id="p6"></div>
<h3>Overloading and overriding in the same class</h3>
<p>A favourite output question ${PP('Spring 2022 Q3(a), repeated as Fall 2022 Q5')}: one class both overrides and overloads a method name. Answer each call in two steps: (1) which <b>signature</b>? decided at compile time from the reference type and the argument types, with widening (int → double) if needed; (2) which <b>version</b> of that signature? decided at run time by the object.</p>
<div data-trace="op-overload"></div>
<div data-widget="quiz" data-id="p5"></div>
<div class="callout trap"><b class="t">Traps seen in the papers</b><ul>
<li>${PP('Summer 2022 Q5(a)')} <code>obj.foo(50)</code> with only <code>foo()</code> and <code>foo(double)</code> → foo(double) prints <code>50.0</code>.</li>
<li>${PP('Spring 2019 Q3(a)')} <code>B obj = new C(); obj.a(5);</code> doesn’t compile when <code>a(int)</code> exists only in C.</li>
<li>${PP('Fall 2024 Q2')} The parent’s <code>honk()</code> returns boolean, so the override must return boolean too.</li>
<li>${PP('Spring 2025 Q3, Spring 2024 Q2')} A <code>final</code> method in the parent can’t be overridden. If you may not edit the parent, delete or rename the child’s method.</li>
<li>${PP('Summer 2022 Q2')} With a <code>Double</code> (capital D) parameter, <code>new Homemade(350, …)</code> doesn’t compile: an int can’t become a Double. Write 350.0.</li></ul></div>`
      },
      {
        id: 'subclass-poly', title: 'Subclass polymorphism, casting &amp; <code>instanceof</code>', qlinks: 'polymorphism',
        html: `<p>${LEC}A parent-class reference can point to a child-class object. Two checks happen:</p>
<ol><li><b>Compile time:</b> the <b>reference type</b> decides which methods you’re <i>allowed</i> to call.</li>
<li><b>Run time:</b> the <b>object type</b> decides which overridden version actually <i>runs</i>.</li></ol>
<div data-trace="demo-poly"></div>
<div data-widget="quiz" data-id="o2"></div>
<h3>Which method runs? Follow the object</h3>
<p>Re-assigning references, <code>super.method()</code> inside an override, and an inherited parent method that calls an overridden one: all in one trace.</p>
<div data-trace="op-dispatch"></div>
<div data-widget="quiz" data-id="p2"></div>
<h3>Upcasting &amp; downcasting</h3>
<div class="callout note"><b class="t">The golden rule of casting</b>Casting <b>never changes the object</b> on the heap. It only changes the <b>remote control</b> (the reference variable) you hold to use that object.</div>
<h4>1. Upcasting (child → parent)</h4>
<p>Assigning a subclass object to a superclass reference. Every Dog IS-A Animal, so Java does it <b>automatically</b>: no cast in parentheses needed.</p>
<div class="table-wrap"><table><tr><th>You gain (polymorphism)</th><th>You lose</th></tr>
<tr><td>Treat different subclasses the same way: Dogs, Cats and Birds together in one <code>Animal[]</code>, or any of them passed to one method <code>feed(Animal a)</code>. Overridden methods still run the object’s own version.</td><td>Through the Animal reference you can only call methods and read fields declared in <b>Animal</b>. Child-only methods (<code>fetch()</code>) are hidden from the compiler.</td></tr></table></div>
<div data-trace="op-upcast"></div>

<h4>2. Downcasting (parent → child)</h4>
<p>Converting a parent reference back to a child reference. Not every Animal is a Dog (it might be a Cat), so Java needs an <b>explicit</b> cast <code>(Dog)</code>: you tell the compiler “trust me, this reference really points to a Dog at run time”.</p>
<p><b>Use case:</b> you received an object through a general parent parameter or a parent array (via upcasting), and now you need a subclass-only method such as <code>fetch()</code>.</p>
${c(`public class DowncastDemo {
    public static void main(String[] args) {
        Animal a1 = new Dog();           // Upcast: actual object in memory is Dog
        Dog d1 = (Dog) a1;               // ✅ SAFE DOWNCAST: a1 really is a Dog
        d1.fetch();                      // Unlocked Dog-specific method!

        Animal a2 = new Cat();           // Upcast: actual object in memory is Cat
        // Dog d2 = (Dog) a2;            // 💥 COMPILES FINE, CRASHES AT RUNTIME!
                                         // Throws: ClassCastException: Cat cannot be cast to Dog
    }
}
// Output: Dog is fetching the ball`)}

<h4>3. Safe downcasting with <code>instanceof</code></h4>
<p>Before downcasting a parent reference whose object you don’t know, check the object’s real type with <code>instanceof</code>. Then the cast can never throw.</p>
${c(`// Classic syntax (all Java versions)
static void interact(Animal a) {
    a.makeSound();

    // Check actual runtime type before downcasting
    if (a instanceof Dog) {
        Dog d = (Dog) a;     // Guaranteed safe: will never throw ClassCastException
        d.fetch();
    } else if (a instanceof Cat) {
        System.out.println("Cats ignore the ball.");
    }
}`)}
${c(`// Pattern matching (Java 16+): check AND cast in one step
static void interactModern(Animal a) {
    a.makeSound();

    if (a instanceof Dog d) {   // creates 'Dog d' only if the check succeeds
        d.fetch();              // use d directly, no (Dog) a needed
    }
}`)}
<p class="muted">In the exam, the classic form is the safe choice; it works on every Java version.</p>
<div data-trace="op-safecast"></div>
<p>One more trace, with a three-level hierarchy (Human → Student → Grad): <code>instanceof</code> is true for the class <b>and its subclasses</b>, and a cast creates no object.</p>
<div data-trace="op-cast"></div>
${c(`Object object;
Child child = new Child();
object = child;
Parent parent = (Parent) object;   // OK: a Child IS-A Parent
Uncle uncle = (Uncle) object;      // ClassCastException: Child is not an Uncle`)}

<h4>4. Casting traps &amp; rules</h4>
<div class="table-wrap"><table><tr><th>Trap / rule</th><th>Result</th><th>Example</th></tr>
<tr><td>Unrelated classes</td><td><b>Compile error</b></td><td><code>Dog d = (Dog) new String("hi");</code> → incompatible types</td></tr>
<tr><td>Related types, wrong object at run time</td><td><b>ClassCastException</b></td><td><code>Animal a = new Cat(); Dog d = (Dog) a;</code> compiles, then crashes</td></tr>
<tr><td>Downcasting an object that was never a child</td><td><b>ClassCastException</b></td><td><code>Dog d = (Dog) new Animal();</code>: a plain Animal is not a Dog</td></tr>
<tr><td><code>null instanceof</code> anything</td><td>always <b>false</b>, no crash</td><td><code>Animal a = null; if (a instanceof Dog)</code> → false</td></tr>
<tr><td>Fields vs overridden methods after an upcast</td><td>methods = child, fields = parent</td><td><code>Parent p = new Child();</code> → <code>p.method()</code> runs Child’s override, <code>p.x</code> reads Parent’s field</td></tr></table></div>
<div data-widget="quiz" data-id="p4"></div>
<div data-widget="quiz" data-id="p10"></div>
<div data-widget="quiz" data-id="p9"></div>
<h3>Why polymorphism matters</h3>
<p>A method like <code>static void drawShape(Shape s) { s.draw(); }</code> works for every Shape subclass, including ones added later (Square…), <b>without changing</b> drawShape. Polymorphism promotes <b>extensibility</b>: only the code that creates the new objects changes.</p>
<div class="callout trap"><b class="t">Traps seen in the papers</b><ul>
<li>${PP('Fall 2017 Q3(a)')} The strings inside println lie: SubSub’s method prints “inside sub”. Find the method that runs, then copy <b>its</b> string.</li>
<li>${PP('Spring 2018 Q2(b), Fall 2018 Q6(a)')} <code>a = d;</code> doesn’t turn the object into an Animal. Track objects, not reference types.</li>
<li>${PP('Spring 2019 Q1')} <code>(Magpie) b</code> creates no object; only two objects exist, so only two sets of constructor lines print.</li>
<li>${PP('Fall 2019 Q5(a)')} <code>testFnc(Human h)</code> called with a Student and a GradStudent runs each one’s own <code>whoAmI()</code>.</li>
<li>${PP('Summer 2025 Q5')} <code>((Square) escher)</code> where escher is a Rectangle: compiles, then ClassCastException. Write “runtime error” with the reason.</li>
<li>${PP('Summer 2023 Q5(b), Spring 2026 Q4')} <code>if (a instanceof Cat) … else if (a instanceof Baby) …</code>: test the most specific class first, then cast to call its own methods.</li>
<li>${PP('Spring 2024 Q4')} Compare Strings with <code>equals</code>: <code>t.equals("small")</code>, not <code>t == "small"</code>.</li></ul></div>`
      },
      {
        id: 'binding', title: 'Static vs dynamic binding', qlinks: 'polymorphism',
        html: `<p>${LEC}<b>Binding</b> (also called dispatch) = connecting a method call like <code>obj.draw()</code> to the method body that will run. <b>When</b> Java makes that connection decides the kind: static or dynamic.</p>
<h3>1. Is it related to polymorphism? Yes: binding is how polymorphism works</h3>
<div class="table-wrap"><table><tr><th>Polymorphism</th><th>Binding</th><th>Resolved</th><th>Java decides by…</th></tr>
<tr><td>Compile-time polymorphism (<b>overloading</b>)</td><td><b>Static</b> (early) binding</td><td>compile time (javac)</td><td>the <b>reference type</b> and the argument list</td></tr>
<tr><td>Run-time polymorphism (<b>overriding</b>)</td><td><b>Dynamic</b> (late) binding</td><td>run time (JVM)</td><td>the <b>actual object</b> on the heap (<code>new Child()</code>)</td></tr></table></div>

<h3>2. Static binding (early binding)</h3>
<p>At compile time the compiler already knows for certain which method or variable to link, because nothing can replace it at run time. Java uses static binding for <b>five</b> things:</p>
<ol><li><b>Overloaded</b> methods (same name, different parameters)</li>
<li><code>private</code> methods (not inherited, can’t be overridden)</li>
<li><code>static</code> methods (belong to the class; hidden, not overridden)</li>
<li><code>final</code> methods (can’t be overridden)</li>
<li><b>All fields</b> (fields are never overridden, only hidden)</li></ol>
<div data-trace="op-static-bind"></div>

<h3>3. Dynamic binding (late binding)</h3>
<p>You upcast (<code>Shape s = new Circle();</code>) and call an <b>overridden instance</b> method. The compiler only checks that <b>Shape</b> has that method. At run time the JVM looks at the actual object and runs <b>its</b> version.</p>
<div data-trace="op-dynamic-bind"></div>

<h3>4. Exam “find the output” trap: both in one hierarchy</h3>
<p>Exams mix fields, static methods and overridden methods in one hierarchy to test which use the <b>reference type</b> (static binding) and which use the <b>object type</b> (dynamic binding).</p>
<div data-trace="op-binding-trap"></div>
<div data-widget="quiz" data-id="p11"></div>
<div class="table-wrap"><table><tr><th>Feature</th><th>Static binding</th><th>Dynamic binding</th></tr>
<tr><td>Also called</td><td>early / compile-time binding</td><td>late / run-time binding</td></tr>
<tr><td>Resolved by</td><td>compiler (javac)</td><td>JVM at run time</td></tr>
<tr><td>Decides using</td><td><b>reference type</b> (left of <code>=</code>)</td><td><b>object type</b> (after <code>new</code>)</td></tr>
<tr><td>Applies to</td><td>overloaded, static, private, final methods, and all fields</td><td>overridden instance methods (non-static, non-private, non-final)</td></tr>
<tr><td>Performance</td><td>slightly faster: no run-time lookup</td><td>a tiny run-time lookup (the method table), in exchange for flexibility</td></tr></table></div>
<div class="callout note"><b class="t">${PP('Fall 2018 Q3(b), Fall 2019 Q3(b)')} Theory answers</b>“Static vs dynamic binding”: give the definition above plus one example of each (an overloaded call; an overridden call through a parent reference). “Can a final <code>get()</code> be overridden?” No: final methods are statically bound and can’t be overridden; the child may only overload it (different parameters).</div>`
      },
      {
        id: 'abstract', title: 'Abstract classes', qlinks: 'abstract',
        html: `<div class="callout tip"><b class="t">Full section</b>This is the short version. The <a href="#/learn/abstract-interface/abstract">Abstract Class &amp; Interface section</a> has the complete notes, all past questions and practice.</div>
<p>${PS}An <b>abstract class</b> is a class that is incomplete on purpose. It can’t be instantiated; it exists to be extended.</p>
${c(`abstract class Shape {
    String name;                              // fields ✅
    Shape(String name) { this.name = name; }  // constructors ✅ (run via super)
    void describe() { System.out.println("I am " + name); }  // concrete methods ✅
    abstract double area();                   // abstract method: no body, ends with ;
}
class Circle extends Shape {
    double r;
    Circle(double r) { super("circle"); this.r = r; }
    double area() { return Math.PI * r * r; } // MUST implement, or Circle must be abstract too
}`)}
<ul><li><code>new Shape(...)</code> ❌; <code>Shape s = new Circle(2);</code> ✅ (a reference of an abstract type is fine).</li>
<li>A class with <b>any</b> abstract method <b>must</b> be declared abstract. An abstract class may have <b>zero</b> abstract methods.</li>
<li>The first concrete subclass must implement every inherited abstract method.</li>
<li>Illegal combinations: <code>abstract final</code>, <code>abstract private</code>, <code>abstract static</code>, an abstract method with a body.</li></ul>
<p>The abstract class’s constructor runs through <code>super(...)</code>, and its concrete methods can call abstract ones, which run the child’s implementation:</p>
<div data-trace="op-abstract"></div>
<div class="callout tip"><b class="t">When to use</b>When subclasses share code and state (put that in the abstract class) but each must supply some behaviour of its own (abstract methods). Example: Printer.getPaper() shared, print() different ${PP('Fall 2017 Q3(b)')}.</div>
<div data-widget="quiz" data-id="o4"></div>
<div data-widget="quiz" data-id="p7"></div>
<div class="callout note"><b class="t">Theory answers from the papers</b><ul>
<li>${PP('Summer 2023 Q5(a)')} <b>abstract and final together?</b> No: abstract means “must be extended”, final means “can’t be extended”.</li>
<li>${PP('Summer 2023 Q5(a)')} <b>An abstract class with no members?</b> As a common parent type, so you can write <code>Animal[]</code> or <code>speak(Animal a)</code> while nobody can create a plain Animal.</li>
<li>${PP('Summer 2023 Q5(a)')} <b>Why must a class with an abstract method be abstract?</b> The method has no body; if objects of the class could exist, calling it would have no code to run.</li>
<li>${PP('Spring 2019 Q3(b)')} <b>Must an abstract class have abstract methods?</b> No.</li>
<li>${PP('Spring 2018 Q3(c)')} <b>Can an abstract method be private?</b> No: a subclass could never see it to implement it.</li></ul></div>
<div class="callout trap"><b class="t">Traps seen in the papers</b><ul>
<li>${PP('Summer 2018 Q1(c)')} <code>new A()</code> on an abstract class → error. Create a concrete subclass and instantiate that.</li>
<li>${PP('Spring 2019 Q6(b)')} One snippet with four errors: <code>private abstract</code>, an abstract method with a body, an override with weaker access (public → protected), and a private method that can’t implement the abstract one.</li>
<li>${PP('Spring 2022 Q4, Summer 2023 Q3')} Sphere volume: <code>4 / 3</code> is integer division = 1. Write <code>4.0 / 3</code>.</li></ul></div>`
      },
      {
        id: 'interface', title: 'Interfaces', qlinks: 'interface',
        html: `<div class="callout tip"><b class="t">Full section</b>This is the short version. The <a href="#/learn/abstract-interface/interface">Abstract Class &amp; Interface section</a> has the complete notes, all past questions and practice.</div>
<p>${PS}An <b>interface</b> is a pure contract: a list of methods a class promises to provide.</p>
${c(`interface Playable {
    int MAX_VOLUME = 10;              // implicitly public static final (a constant)
    void play();                      // implicitly public abstract
    default void stop() {             // Java 8+: default method with a body
        System.out.println("Stopped");
    }
    static void info() {              // static method: call as Playable.info()
        System.out.println("Playable devices");
    }
}
class Guitar extends Instrument implements Playable, Recordable {   // extends one, implements many
    public void play() { System.out.println("Strum"); }              // must be public
    public void record() { System.out.println("Recording"); }
}`)}
<ul><li>A class can implement <b>many</b> interfaces. This is Java’s answer to multiple inheritance. It can extend a class and implement interfaces at the same time ${PP('Fall 2017 Q4(b)')}.</li>
<li>An interface can <code>extend</code> other interfaces.</li>
<li>Implementations must be <b>public</b> (interface methods are public).</li>
<li>A class must implement <b>every</b> abstract method of its interfaces, or be declared abstract.</li>
<li>Interface fields are constants and can’t be reassigned (<code>var += 10</code> ❌).</li>
<li>An interface type works as a reference type, with <code>instanceof</code> and casts, like a class (see the Shape trace above).</li>
<li>If two interfaces give the same <b>default</b> method, the class must override it (it can call <code>A.super.m()</code>). Two same <b>abstract</b> methods don’t conflict.</li></ul>
<div data-widget="quiz" data-id="p8"></div>
<div class="callout trap"><b class="t">Traps seen in the papers</b><ul>
<li>${PP('Summer 2018 Q1(d), repeated as Spring 2019 Q5(b)')} <code>interface ABC { void method1(int x); void greeter(); }</code>: class C forgets method1 and writes <code>void greeter()</code> without <code>public</code>. Two errors.</li>
<li>${PP('Summer 2018 Q1(b)')} True/False rounds mix the rules for both: interfaces have no constructors and no instance fields; abstract classes have both.</li></ul></div>
<h3>Abstract class vs interface</h3>
<div class="table-wrap"><table><tr><th></th><th>Abstract class</th><th>Interface</th></tr>
<tr><td>Keyword</td><td><code>extends</code> (only one)</td><td><code>implements</code> (many)</td></tr>
<tr><td>Fields</td><td>any instance/static fields</td><td>only <code>public static final</code> constants</td></tr>
<tr><td>Constructors</td><td>yes</td><td>no</td></tr>
<tr><td>Methods</td><td>abstract + concrete, any access</td><td>abstract (public), default, static</td></tr>
<tr><td>Use for</td><td>closely related classes sharing code (IS-A)</td><td>a capability many unrelated classes can have (CAN-DO)</td></tr></table></div>`
      },
      {
        id: 'playbook', title: 'Exam playbook: every trick, by question type',
        html: `<p>The tricks from all the past Inheritance &amp; Polymorphism questions, grouped by what the question asks you to do.</p>
<h3>📝 “Write the output”</h3><ol>
<li>Every <code>new</code>: follow <code>this(...)</code>, then go up through <code>super(...)</code> (written or invisible) to the top; print on the way down. Each class’s instance blocks run after its own super() returns.</li>
<li>No <code>super(...)</code> written ⇒ the parent’s <b>no-arg</b> constructor runs; arguments are not passed up.</li>
<li>One object per <code>new</code>. Casts and assignments create nothing.</li>
<li>Instance method: may I call it? → <b>reference</b> type. Which version runs? → <b>object</b> type, even when called from code written in the parent.</li>
<li>Overloads: chosen at compile time from argument types; an int argument can widen to a double parameter (prints <code>.0</code>).</li>
<li>Fields and static methods: chosen by the reference type (or the class the code is in). Check whether the child <b>re-declares</b> the field (two fields) or only assigns it (one field).</li>
<li><code>super.m()</code> runs the parent’s version, then the override continues.</li>
<li>Don’t trust the text in println; find the method that runs.</li>
<li>A field no constructor sets keeps its default (0 / null).</li>
<li>Bad downcast → compiles, then ClassCastException; unrelated cast or child-only method through a parent reference → compile error. Say which kind of error.</li></ol>
<h3>🔧 “Find and fix the errors”</h3>
<div class="table-wrap"><table><tr><th>Look for</th><th>Why it fails</th></tr>
<tr><td>Parent has only parameterised constructors; child constructor without <code>super(args)</code></td><td>invisible <code>super()</code> finds no no-arg constructor</td></tr>
<tr><td>Two constructor calls, or <code>super(...)</code>/<code>this(...)</code> not first</td><td>only one, on line 1</td></tr>
<tr><td>Override with a different return type, narrower access, or of a final/static method</td><td>override rules</td></tr>
<tr><td>Child reading the parent’s private field</td><td>use a getter or protected</td></tr>
<tr><td>Child-only method called through a parent reference</td><td>cast first: <code>((Child) p).m()</code></td></tr>
<tr><td><code>new</code> on an abstract class or interface</td><td>can’t instantiate</td></tr>
<tr><td><code>abstract</code> with final / private / static, or an abstract method with a body</td><td>illegal combinations</td></tr>
<tr><td>Concrete class missing an abstract or interface method; interface method implemented without <code>public</code></td><td>must implement everything, publicly</td></tr>
<tr><td><code>@override</code>, assigning an interface constant, <code>Double</code> parameter given an int</td><td>spelling, final constants, boxing</td></tr></table></div>
<h3>✍️ “Write the classes”</h3><ol>
<li>Child constructor: <code>super(parent args)</code> first, then the child’s own fields, in the order the parent constructor expects.</li>
<li>Override that extends the parent’s output: call <code>super.method()</code>, then print the extra line ${PP('Spring 2025 Q2, Spring 2024 Q1, Fall 2021 Q5(b)')}.</li>
<li>Read every call in main: each one tells you a constructor or method signature you must write ${PP('Spring 2026 Q2')}.</li>
<li>Abstract parent for shared fields + abstract methods; interface for a capability; a parent-type array or parameter to process all children.</li>
<li>Child-only methods on parent-type elements: <code>instanceof</code> then cast.</li>
<li><code>toString()</code> for printing objects; watch spaces and colons in the expected output (<code>"Area" + area</code> prints <code>Area25.0</code> ${PP('Summer 2022 Q5(b)')}).</li>
<li>Formulas: <code>4.0 / 3</code>, percentages as <code>price * 15 / 100.0</code>.</li></ol>`
      }
    ]
  });
})();

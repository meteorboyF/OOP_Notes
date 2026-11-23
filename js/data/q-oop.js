// Inheritance & Polymorphism (incl. abstract classes and interfaces): output-tracing questions.
// "run" holds a compilable version that verify/ runs through Java; its output must equal answer.output.
(function () {
  const { Q, code } = OOP;
  const S = (l, n, ...o) => ({ l, n, o });
  const O = q => Q(Object.assign({ topic: 'oop' }, q));

  // ======================= Fall 2017 Q3(a) =======================
  O({
    id: '173-q3a', paper: '173', qno: '3(a)', marks: 4, sub: ['polymorphism', 'overriding'], type: 'output',
    title: 'Super / Sub / SubSub: x = y; y = z; (misleading strings)',
    prompt: '<p>Consider the three classes Super, Sub and SubSub and find the output for the main method.</p>',
    given: code`
class Super {
    void print(int a) {
        System.out.println("super: " + a);
    }
    void print() {
        System.out.println("inside sub");
    }
}
class Sub extends Super {
    void print(int a) {
        System.out.println("sub: " + a);
    }
    void print() {
        System.out.println("inside subsub");
    }
}
class SubSub extends Sub {
    void print(int a) {
        System.out.println("super: " + a);
    }
    void print() {
        System.out.println("inside sub");
    }
}
class Main {
    public static void main(String[] args) {
        Super x = new Super();
        Sub y = new Sub();
        SubSub z = new SubSub();
        x.print(2);
        x = y;
        x.print();
        y = z;
        y.print(3);
        z.print();
    }
}`,
    run: 'given',
    answer: {
      output: `super: 2
inside subsub
super: 3
inside sub`,
      html: '<p>For an overridden method, the <b>object</b> decides which version runs, not the reference type. After <code>x = y</code>, x points to a Sub object → Sub.print(). After <code>y = z</code>, y points to a SubSub object → SubSub.print(int). The printed words were chosen to confuse you ("inside sub" is printed by Super and SubSub!), so just copy whatever string the chosen method prints.</p>'
    },
    traps: ['Don’t trust the text inside println to tell you which class you’re in. Find the method that runs, then copy its string.'],
    trace: {
      steps: [
        S('Super x = new Super();', '', ['call', 'main()'], ['new', 'a', 'Super', {}], ['v', 'x', '@a']),
        S('Sub y = new Sub();', '', ['new', 'b', 'Sub', {}], ['v', 'y', '@b']),
        S('SubSub z = new SubSub();', '', ['new', 'c', 'SubSub', {}], ['v', 'z', '@c']),
        S('System.out.println("super: " + a);@1', 'x → a Super object → Super.print(int)', ['call', 'Super.print(int a)', { this: '@a', a: '2' }], ['p', 'super: 2']),
        S('x = y;', 'Upcasting: a Super reference can hold a Sub object. The Super object becomes garbage.', ['ret'], ['v', 'x', '@b']),
        S('System.out.println("inside subsub");', 'x’s declared type is Super, but the OBJECT is a Sub → Sub.print() runs (dynamic binding).', ['call', 'Sub.print()', { this: '@b' }], ['p', 'inside subsub']),
        S('y = z;', 'A Sub reference can hold a SubSub object.', ['ret'], ['v', 'y', '@c']),
        S('System.out.println("super: " + a);@2', 'y → SubSub object → SubSub.print(int). It happens to print "super: ".', ['call', 'SubSub.print(int a)', { this: '@c', a: '3' }], ['p', 'super: 3']),
        S('System.out.println("inside sub");@2', 'z → SubSub object → SubSub.print()', ['ret'], ['call', 'SubSub.print()', { this: '@c' }], ['p', 'inside sub']),
        S('z.print();', '', ['ret'])
      ]
    }
  });

  // ======================= Fall 2017 Q6(b) =======================
  O({
    id: '173-q6b', paper: '173', qno: '6(b)', marks: 1, sub: ['ctor-chain', 'polymorphism'], type: 'output',
    title: 'Plate / DinnerPlate: super("Plate") and a downcast',
    prompt: '<p>Find the output of the main method.</p>',
    given: code`
class Plate {
    Plate(int i) {
        System.out.println("Plate " + i);
    }
    Plate(String s) {
        System.out.println("Plate " + s);
    }
    void info() {
        System.out.println("Info of Plate");
    }
}
class DinnerPlate extends Plate {
    DinnerPlate(int i) {
        super("Plate");
        System.out.println("DinnerPlate " + i);
    }
    void info() {
        System.out.println("Info of DinnerPlate");
    }
}
public class Test {
    public static void main(String[] args) {
        DinnerPlate dp;
        Plate pl;
        pl = new DinnerPlate(5);
        pl.info();
        dp = (DinnerPlate) pl;
        dp.info();
    }
}`,
    run: 'given',
    answer: {
      output: `Plate Plate
DinnerPlate 5
Info of DinnerPlate
Info of DinnerPlate`,
      html: '<p><code>super("Plate")</code> picks <code>Plate(String)</code>, which prints "Plate " + "Plate". <code>pl.info()</code> runs the object’s (DinnerPlate’s) version. The downcast <code>(DinnerPlate) pl</code> is safe because the object really is a DinnerPlate.</p>'
    },
    trace: {
      steps: [
        S('DinnerPlate dp;', 'Two references, no objects yet.', ['call', 'main()'], ['v', 'dp', 'null'], ['v', 'pl', 'null']),
        S('pl = new DinnerPlate(5);', '', ['new', 'o', 'DinnerPlate', {}], ['call', 'DinnerPlate(int i)', { this: '@o', i: '5' }]),
        S('super("Plate");', 'super(...) with a String → Plate(String s). The parent part of the object is built first.', ['call', 'Plate(String s)', { this: '@o', s: '"Plate"' }]),
        S('System.out.println("Plate " + s);', '', ['p', 'Plate Plate']),
        S('System.out.println("DinnerPlate " + i);', 'Back in the child constructor.', ['ret'], ['p', 'DinnerPlate 5']),
        S('pl = new DinnerPlate(5);', 'A Plate reference holding a DinnerPlate object (upcasting).', ['ret'], ['v', 'pl', '@o']),
        S('System.out.println("Info of DinnerPlate");', 'pl.info(): the object is a DinnerPlate → its override runs.', ['p', 'Info of DinnerPlate']),
        S('dp = (DinnerPlate) pl;', 'Downcast: legal at runtime because the object really is a DinnerPlate.', ['v', 'dp', '@o']),
        S('System.out.println("Info of DinnerPlate");', 'dp.info()', ['p', 'Info of DinnerPlate'])
      ]
    }
  });

  // ======================= Spring 2018 Q2(b) =======================
  O({
    id: '181-q2b', paper: '181', qno: '2(b)', marks: 4, sub: ['polymorphism', 'overriding', 'ctor-chain'], type: 'output',
    title: 'Animal / Dinosaur / TRex: a = d; d = (Dinosaur) a;',
    prompt: '<p>Write down the output of the program.</p>',
    given: code`
public class TestAnimal {
    public static void main(String[] args) {
        Animal a = new Animal("Rat");
        Dinosaur d = new TRex();
        a.display();
        d.display();

        a = d;
        a.display();
        d = (Dinosaur) a;
        d.display();
    }
}
class Animal {
    String name;
    float weight;
    Animal(String n) { name = n; }

    public void display() {
        System.out.println("Animal can be Omnivorous.");
    }
}
class Dinosaur extends Animal {
    Dinosaur(String n) {
        super(n);
    }
    public void display() {
        System.out.println("Dinosaur mostly Herbivorous");
    }
}
class TRex extends Dinosaur {
    TRex() {
        super("TRex");
    }
    public void display() {
        super.display();
        System.out.println("but " + name + " is carnivorous");
    }
}`,
    run: 'given',
    answer: {
      output: `Animal can be Omnivorous.
Dinosaur mostly Herbivorous
but TRex is carnivorous
Dinosaur mostly Herbivorous
but TRex is carnivorous
Dinosaur mostly Herbivorous
but TRex is carnivorous`,
      html: '<p><code>new TRex()</code> → <code>super("TRex")</code> → <code>Dinosaur("TRex")</code> → <code>Animal("TRex")</code> sets name. Every display() call on the TRex object runs <b>TRex.display()</b>, whatever the reference type (Animal or Dinosaur). It first calls <code>super.display()</code>, which is Dinosaur’s version.</p>'
    },
    traps: ['<code>a = d</code> doesn’t make the object an Animal. It is still a TRex, so TRex’s display() runs.'],
    trace: {
      steps: [
        S('Animal a = new Animal("Rat");', '', ['call', 'main()'], ['new', 'r', 'Animal', { name: '"Rat"', weight: '0.0' }], ['v', 'a', '@r']),
        S('Dinosaur d = new TRex();', 'Building a TRex runs the constructor chain TRex → Dinosaur → Animal.', ['new', 't', 'TRex', { name: 'null', weight: '0.0' }], ['call', 'TRex()', { this: '@t' }]),
        S('super("TRex");', '', ['call', 'Dinosaur(String n)', { this: '@t', n: '"TRex"' }]),
        S('super(n);', '', ['call', 'Animal(String n)', { this: '@t', n: '"TRex"' }]),
        S('Animal(String n) { name = n; }', 'The inherited field name is set on the TRex object.', ['f', 't', 'name', '"TRex"']),
        S('Dinosaur d = new TRex();', 'Constructors finish in reverse order. d (a Dinosaur reference) → TRex object.', ['ret'], ['ret'], ['ret'], ['v', 'd', '@t']),
        S('System.out.println("Animal can be Omnivorous.");', 'a.display(): a plain Animal object.', ['call', 'Animal.display()', { this: '@r' }], ['p', 'Animal can be Omnivorous.']),
        S('super.display();', 'd.display(): the object is a TRex → TRex.display(), which first calls the parent version.', ['ret'], ['call', 'TRex.display()', { this: '@t' }]),
        S('System.out.println("Dinosaur mostly Herbivorous");', '', ['call', 'Dinosaur.display()', { this: '@t' }], ['p', 'Dinosaur mostly Herbivorous']),
        S('System.out.println("but " + name + " is carnivorous");', '', ['ret'], ['p', 'but TRex is carnivorous']),
        S('a = d;', 'Now a points to the TRex too. The Rat object becomes garbage.', ['ret'], ['v', 'a', '@t']),
        S('a.display();@2', 'Reference type Animal, object TRex → TRex.display() again.', ['p', 'Dinosaur mostly Herbivorous'], ['p', 'but TRex is carnivorous']),
        S('d = (Dinosaur) a;', 'Downcast is safe: the object is a TRex, which IS-A Dinosaur.', ['v', 'd', '@t']),
        S('d.display();@2', 'Same object, same method.', ['p', 'Dinosaur mostly Herbivorous'], ['p', 'but TRex is carnivorous'])
      ]
    }
  });

  // ======================= Summer 2018 Q3(b) =======================
  O({
    id: '182-q3b', paper: '182', qno: '3(b)', marks: 3, sub: ['ctor-chain'], type: 'output',
    title: 'A → B → C constructors with and without a message',
    prompt: '<p>Write the output of the code.</p>',
    given: code`
public class A {
    A() {
        System.out.println("Inside A");
    }
    A(String msg) {
        System.out.println("A: " + msg);
    }
}
public class B extends A {
    B() {
        System.out.println("Inside B");
    }
    B(String msg) {
        System.out.println("B: " + msg);
    }
}
public class C extends B {
    C() {
        System.out.println("Inside C");
    }
    C(String msg) {
        System.out.println("C: " + msg);
    }
    public static void main(String[] args) {
        C c1 = new C();
        C c2 = new C("University");
    }
}`,
    run: 'given',
    answer: {
      output: `Inside A
Inside B
Inside C
Inside A
Inside B
C: University`,
      html: '<p>Every constructor without an explicit <code>super(...)</code> gets an invisible <code>super();</code> as its first line, which calls the parent’s <b>no-arg</b> constructor. So <code>C("University")</code> calls <code>B()</code> (not B(String)), which calls <code>A()</code>. The message is printed only by C.</p>'
    },
    traps: ['The message is <b>not</b> passed up automatically. Only an explicit <code>super(msg)</code> would call B(String).'],
    trace: {
      steps: [
        S('C c1 = new C();', '', ['call', 'main()'], ['new', 'c1', 'C', {}], ['call', 'C()', { this: '@c1' }]),
        S('C() {', 'Hidden first line: super(); → B()', ['call', 'B()', { this: '@c1' }]),
        S('B() {', 'Hidden super(); → A()', ['call', 'A()', { this: '@c1' }]),
        S('System.out.println("Inside A");', 'The top of the hierarchy runs first.', ['p', 'Inside A']),
        S('System.out.println("Inside B");', '', ['ret'], ['p', 'Inside B']),
        S('System.out.println("Inside C");', '', ['ret'], ['p', 'Inside C']),
        S('C c2 = new C("University");', '', ['ret'], ['v', 'c1', '@c1'], ['new', 'c2', 'C', {}], ['call', 'C(String msg)', { this: '@c2', msg: '"University"' }]),
        S('C(String msg) {', 'Hidden super(); → the NO-ARG B(), not B(String)!', ['call', 'B()', { this: '@c2' }]),
        S('B() {', '', ['call', 'A()', { this: '@c2' }]),
        S('System.out.println("Inside A");', '', ['p', 'Inside A']),
        S('System.out.println("Inside B");', '', ['ret'], ['p', 'Inside B']),
        S('System.out.println("C: " + msg);', '', ['ret'], ['p', 'C: University']),
        S('C c2 = new C("University");', '', ['ret'], ['v', 'c2', '@c2'])
      ]
    }
  });

  // ======================= Summer 2018 Q3(c) =======================
  O({
    id: '182-q3c', paper: '182', qno: '3(c)', marks: 3, sub: ['polymorphism', 'ctor-chain'], type: 'output',
    title: 'Animal a = new Bird(); a.fly(); a.eat();',
    prompt: '<p>Write the output of the code.</p>',
    given: code`
public class Animal {
    Animal() {
        System.out.println("Animal created");
    }
    void eat() {
        System.out.println("Animal eats");
    }
    void fly() {
        System.out.println("Animal fly");
    }
}
public class Bird extends Animal {
    Bird() {
        System.out.println("Bird created");
    }
    void fly() {
        System.out.println("Birds fly");
    }
    public static void main(String[] args) {
        Animal a = new Bird();
        a.fly();
        a.eat();
    }
}`,
    run: 'given',
    answer: {
      output: `Animal created
Bird created
Birds fly
Animal eats`,
      html: '<p>Parent constructor first. fly() is overridden in Bird → Bird’s version. eat() is not overridden → the inherited Animal version.</p>'
    },
    trace: {
      steps: [
        S('Animal a = new Bird();', '', ['call', 'main()'], ['new', 'b', 'Bird', {}], ['call', 'Bird()', { this: '@b' }]),
        S('Bird() {', 'Implicit super(); → Animal()', ['call', 'Animal()', { this: '@b' }]),
        S('System.out.println("Animal created");', '', ['p', 'Animal created']),
        S('System.out.println("Bird created");', '', ['ret'], ['p', 'Bird created']),
        S('Animal a = new Bird();', '', ['ret'], ['v', 'a', '@b']),
        S('System.out.println("Birds fly");', 'Overridden → the object’s version.', ['p', 'Birds fly']),
        S('System.out.println("Animal eats");', 'Not overridden → inherited from Animal.', ['p', 'Animal eats'])
      ]
    }
  });

  // ======================= Spring 2019 Q1 =======================
  O({
    id: '191-q1', paper: '191', qno: '1', marks: 5, sub: ['polymorphism', 'overriding', 'ctor-chain'], type: 'output',
    title: 'Zoo: Animal / Bird / Magpie with overloaded fly(int)',
    prompt: '<p>Write the output of the following code.</p>',
    given: code`
public class Zoo {
    public static void main(String[] args) {
        Animal a = new Animal();
        Bird b = new Magpie();
        Magpie c = (Magpie) b;

        a.fly();
        b.fly();
        ((Magpie) b).fly(15);
        c.fly();

        a.eat();
        b.eat();
        c.eat();
    }
}
class Animal {
    Animal() {
        System.out.println("An animal is created.");
    }
    void fly() {
        System.out.println("Don't know if I can fly!");
    }
    void eat() {
        System.out.println("Eating...");
    }
}
class Bird extends Animal {
    Bird() {
        System.out.println("A bird is created.");
    }
    void fly() {
        System.out.println("Flying...");
    }
}
class Magpie extends Bird {
    Magpie() {
        System.out.println("A magpie is created.");
    }
    void fly() {
        System.out.println("Magpie is flying...");
    }
    void fly(int speed) {
        System.out.println("Magpie is flying at speed: " + speed);
    }
    void eat() {
        System.out.println("Magpie is eating.");
    }
}`,
    run: 'given',
    answer: {
      output: `An animal is created.
An animal is created.
A bird is created.
A magpie is created.
Don't know if I can fly!
Magpie is flying...
Magpie is flying at speed: 15
Magpie is flying...
Eating...
Magpie is eating.
Magpie is eating.`,
      html: '<p>Only <b>two</b> objects are created (Animal and Magpie); <code>(Magpie) b</code> creates nothing. <code>fly(int)</code> exists only in Magpie, so calling it through a Bird reference needs the cast. Every call on the Magpie object runs Magpie’s overrides.</p>'
    },
    traps: ['<code>b.fly(15)</code> without the cast would be a <b>compile error</b>: Bird has no fly(int).', 'Count the constructor lines: a Magpie prints three (animal, bird, magpie).'],
    trace: {
      steps: [
        S('Animal a = new Animal();', '', ['call', 'main()'], ['new', 'an', 'Animal', {}], ['p', 'An animal is created.'], ['v', 'a', '@an']),
        S('Bird b = new Magpie();', 'Magpie() → hidden super() → Bird() → hidden super() → Animal(). Printed top-down.', ['new', 'm', 'Magpie', {}], ['p', 'An animal is created.'], ['p', 'A bird is created.'], ['p', 'A magpie is created.'], ['v', 'b', '@m']),
        S('Magpie c = (Magpie) b;', 'A cast copies the reference; no new object.', ['v', 'c', '@m']),
        S('System.out.println("Don\'t know if I can fly!");', 'a → Animal object', ['p', "Don't know if I can fly!"]),
        S('System.out.println("Magpie is flying...");', 'b.fly(): object is a Magpie', ['p', 'Magpie is flying...']),
        S('System.out.println("Magpie is flying at speed: " + speed);', 'The overload fly(int), reachable only through a Magpie-typed expression.', ['p', 'Magpie is flying at speed: 15']),
        S('System.out.println("Magpie is flying...");', 'c.fly()', ['p', 'Magpie is flying...']),
        S('System.out.println("Eating...");', 'a.eat() → Animal object', ['p', 'Eating...']),
        S('System.out.println("Magpie is eating.");', 'b.eat() → Magpie override', ['p', 'Magpie is eating.']),
        S('System.out.println("Magpie is eating.");', 'c.eat()', ['p', 'Magpie is eating.'])
      ]
    }
  });

  // ======================= Summer 2019 Q1(b) =======================
  O({
    id: '192-q1b', paper: '192', qno: '1(b)', marks: 3, sub: ['ctor-chain', 'overriding'], type: 'output',
    title: 'A obj = new B(-5, 5): b is never set!',
    prompt: '<p>What will be the output of the following code?</p>',
    given: code`
class A {
    int a;
    int b;
    public A(int a) {
        this.a = a;
    }
    public A(int a, int b) {
        this.a = a;
        this.b = b;
    }
    public int substract() {
        return a - b;
    }
}
class B extends A {
    public B(int a, int b) {
        super(a);
    }
    public int substract() {
        if (a >= b) {
            return a - b;
        } else {
            return b - a;
        }
    }
}
public class FinalQues {
    public static void main(String[] args) {
        A obj = new B(-5, 5);
        System.out.println(obj.substract());
    }
}`,
    run: 'given',
    answer: {
      output: '5',
      html: '<p>B’s constructor calls <code>super(a)</code>, the <b>one-arg</b> A constructor, so the field <code>b</code> is never assigned and stays <b>0</b>. The parameter b = 5 is simply ignored. B.substract() runs (overridden): a = −5 ≥ b = 0? No → b − a = 0 − (−5) = <b>5</b>.</p>'
    },
    traps: ['The answer is 5 for the wrong reason if you assume b = 5 (5 − (−5) would be 10). Track which constructor actually sets which field.'],
    trace: {
      steps: [
        S('A obj = new B(-5, 5);', '', ['call', 'main()'], ['new', 'o', 'B', { a: '0', b: '0' }], ['call', 'B(int a, int b)', { this: '@o', a: '-5', b: '5' }]),
        S('super(a);', 'Only a is passed up → A(int a).', ['call', 'A(int a)', { this: '@o', a: '-5' }]),
        S('this.a = a;@1', '', ['f', 'o', 'a', '-5']),
        S('A obj = new B(-5, 5);', 'The field b was never assigned: still 0.', ['ret'], ['ret'], ['v', 'obj', '@o']),
        S('if (a >= b) {', 'obj.substract() → B’s override. -5 >= 0? false', ['call', 'B.substract()', { this: '@o' }]),
        S('return b - a;', '0 - (-5) = 5', []),
        S('System.out.println(obj.substract());', '', ['ret'], ['p', '5'])
      ]
    }
  });

  // ======================= Fall 2019 Q5(a) =======================
  O({
    id: '193-q5a', paper: '193', qno: '5(a)', marks: 3, sub: ['polymorphism'], type: 'output',
    title: 'Human / Student / GradStudent: testFnc(Human h) + casts',
    prompt: '<p>Observe the code carefully and write the output(s).</p>',
    given: code`
class Human {
    public void whoAmI() {
        System.out.println("I am human");
    }
}
class Student extends Human {
    public void whoAmI() {
        System.out.println("I am student");
    }
}
class GradStudent extends Student {
    public void whoAmI() {
        System.out.println("I am graduate student");
    }
}
public class Test {
    public static void testFnc(Human h) {
        h.whoAmI();
    }
    public static void main(String[] args) {
        testFnc(new Human());
        testFnc(new Student());
        testFnc(new GradStudent());
        Human h = new GradStudent();
        h.whoAmI();
        Student s = (Student) h;
        s.whoAmI();
        GradStudent gs = (GradStudent) s;
        gs.whoAmI();
    }
}`,
    run: 'given',
    answer: {
      output: `I am human
I am student
I am graduate student
I am graduate student
I am graduate student
I am graduate student`,
      html: '<p>One method, <code>testFnc(Human h)</code>, works for every subclass: the object passed in decides which whoAmI() runs. That is the main benefit of polymorphism. The three last calls go to the same GradStudent object through three different reference types, and the result is always the same.</p>'
    },
    trace: {
      steps: [
        S('testFnc(new Human());', '', ['call', 'main()'], ['new', 'h1', 'Human', {}], ['call', 'testFnc(Human h)', { h: '@h1' }]),
        S('h.whoAmI();', '', ['p', 'I am human']),
        S('testFnc(new Student());', 'A Student can be passed where a Human is expected.', ['ret'], ['new', 's1', 'Student', {}], ['call', 'testFnc(Human h)', { h: '@s1' }], ['p', 'I am student']),
        S('testFnc(new GradStudent());', '', ['ret'], ['new', 'g1', 'GradStudent', {}], ['call', 'testFnc(Human h)', { h: '@g1' }], ['p', 'I am graduate student']),
        S('Human h = new GradStudent();', '', ['ret'], ['new', 'g', 'GradStudent', {}], ['v', 'h', '@g']),
        S('h.whoAmI();', '', ['p', 'I am graduate student']),
        S('Student s = (Student) h;', 'Downcast OK: a GradStudent IS-A Student.', ['v', 's', '@g']),
        S('s.whoAmI();', '', ['p', 'I am graduate student']),
        S('GradStudent gs = (GradStudent) s;', '', ['v', 'gs', '@g']),
        S('gs.whoAmI();', 'Three references, one object, one behaviour.', ['p', 'I am graduate student'])
      ]
    }
  });

  // ======================= Fall 2021 Q5(A) =======================
  O({
    id: '213-q5a', paper: '213', qno: '5(A)', marks: 2, sub: ['ctor-chain', 'inheritance'], type: 'output',
    title: 'Parent(int j) / Child(int j): which i, which j?',
    prompt: '<p>Find the output of the following Java code.</p>',
    given: code`
class Parent {
    int i = 10;
    public Parent(int j) {
        System.out.println(i);
        j = j * 2;
        this.i = j * 10;
    }
}
class Child extends Parent {
    public Child(int j) {
        super(j);
        System.out.println(i);
        this.i = j * 20;
    }
}
public class MainClass {
    public static void main(String[] args) {
        Child n = new Child(4);
        System.out.println(n.i);
    }
}`,
    run: 'given',
    answer: {
      output: `10
80
80`,
      html: '<p>There is only <b>one</b> field i (declared in Parent, inherited by Child). Parent’s constructor: prints 10, its own copy of j becomes 8, i = 80. Back in Child: prints 80. Child’s j is still <b>4</b> (Parent only changed its own parameter), so i = 4 × 20 = 80.</p>'
    },
    traps: ['Each constructor has its own parameter j. Doubling j in Parent doesn’t change Child’s j.'],
    trace: {
      steps: [
        S('Child n = new Child(4);', '', ['call', 'main()'], ['new', 'n', 'Child', { i: '0' }], ['call', 'Child(int j)', { this: '@n', j: '4' }]),
        S('super(j);', '', ['call', 'Parent(int j)', { this: '@n', j: '4' }]),
        S('int i = 10;', 'Parent’s field initializer runs as part of the Parent constructor.', ['f', 'n', 'i', '10']),
        S('System.out.println(i);@1', '', ['p', '10']),
        S('j = j * 2;', 'Only Parent’s parameter j changes.', ['v', 'j', '8']),
        S('this.i = j * 10;', '', ['f', 'n', 'i', '80']),
        S('System.out.println(i);@2', 'Back in Child; its j is still 4.', ['ret'], ['p', '80']),
        S('this.i = j * 20;', '4 × 20', ['f', 'n', 'i', '80']),
        S('System.out.println(n.i);', '', ['ret'], ['v', 'n', '@n'], ['p', '80'])
      ]
    }
  });

  // ======================= Spring 2022 Q3(a) and Fall 2022 Q5 =======================
  const pcGiven = code`
class PClass {
    void mFnc() {
        System.out.println("Hello from P Class!");
    }
    void mFnc(double d1) {
        System.out.println("Double value: " + d1);
    }
}
class CClass extends PClass {
    void mFnc() {
        System.out.println("Hello from C Class!");
        super.mFnc(11.22);
    }
    void mFnc(int a2, double d2) {
        mFnc(d2);
        System.out.println("Integer value: " + a2);
    }
}
class Main {
    public static void main(String[] args) {
        PClass pObj = new PClass();
        CClass cObj = new CClass();

        pObj.mFnc();
        cObj.mFnc();
        cObj.mFnc(10, 2.99);
        cObj.mFnc(3.145);
    }
}`;
  const pcOut = `Hello from P Class!
Hello from C Class!
Double value: 11.22
Double value: 2.99
Integer value: 10
Double value: 3.145`;
  O({
    id: '221-q3a', paper: '221', qno: '3(a)', marks: 3, sub: ['overriding'], type: 'output',
    title: 'PClass / CClass: overriding + overloading together',
    prompt: '<p>Write the output of the following code. (The same code appeared again in Fall 2022 Q5.)</p>',
    given: pcGiven, run: 'given',
    answer: {
      output: pcOut,
      html: `<p>CClass has <b>three</b> methods named mFnc available:</p><ul><li><code>mFnc()</code>: overrides the parent’s (same signature).</li><li><code>mFnc(double)</code>: inherited unchanged from PClass.</li><li><code>mFnc(int, double)</code>: a new <b>overload</b>.</li></ul><p><code>cObj.mFnc(3.145)</code> runs the inherited PClass.mFnc(double).</p>`
    },
    trace: {
      steps: [
        S('PClass pObj = new PClass();', '', ['call', 'main()'], ['new', 'p', 'PClass', {}], ['v', 'pObj', '@p']),
        S('CClass cObj = new CClass();', '', ['new', 'c', 'CClass', {}], ['v', 'cObj', '@c']),
        S('System.out.println("Hello from P Class!");', 'pObj.mFnc()', ['p', 'Hello from P Class!']),
        S('System.out.println("Hello from C Class!");', 'cObj.mFnc() → override in CClass', ['call', 'CClass.mFnc()', { this: '@c' }], ['p', 'Hello from C Class!']),
        S('super.mFnc(11.22);', 'Explicitly calls the parent’s mFnc(double).', ['call', 'PClass.mFnc(double d1)', { this: '@c', d1: '11.22' }], ['p', 'Double value: 11.22']),
        S('mFnc(d2);', 'cObj.mFnc(10, 2.99) → the overload in CClass, which calls mFnc(double) (inherited).', ['ret'], ['ret'], ['call', 'CClass.mFnc(int a2, double d2)', { this: '@c', a2: '10', d2: '2.99' }], ['p', 'Double value: 2.99']),
        S('System.out.println("Integer value: " + a2);', '', ['p', 'Integer value: 10']),
        S('System.out.println("Double value: " + d1);', 'cObj.mFnc(3.145) → inherited PClass.mFnc(double)', ['ret'], ['p', 'Double value: 3.145'])
      ]
    }
  });
  O({
    id: '223-q5', paper: '223', qno: '5', marks: 6, sub: ['overriding'], type: 'output',
    title: 'PClass / CClass again: output + "overriding and overloading" explained',
    prompt: '<p>1. What is the output of Main? 2. “In CClass, a subclass of PClass, both method overriding and method overloading have been demonstrated.” Explain using examples from the code.</p>',
    given: pcGiven, run: 'given',
    answer: {
      output: pcOut,
      html: `<p><b>Overriding:</b> <code>CClass.mFnc()</code> has exactly the same signature as <code>PClass.mFnc()</code>, so it replaces it for CClass objects. That’s why cObj.mFnc() prints "Hello from C Class!". It still reaches the parent’s code with <code>super.mFnc(11.22)</code>.</p>
<p><b>Overloading:</b> <code>CClass.mFnc(int, double)</code> has the same name but a <b>different parameter list</b> from mFnc() and mFnc(double), so it is a new method chosen at compile time by the arguments (10, 2.99).</p>`
    },
    tips: ['This code was reused verbatim from Spring 2022 Q3(a). Repeats happen!']
  });

  // ======================= Summer 2022 Q5(a) =======================
  O({
    id: '222-q5a', paper: '222', qno: '5(a)', marks: 3, sub: ['overriding', 'ctor-chain'], type: 'output',
    title: 'Comics / Marvel: this(1000), super.foo(), foo(50)',
    prompt: '<p>Write the output of the following code.</p>',
    given: code`
public class Comics {
    public void foo() {
        System.out.println("foo");
    }
    public void bar() {
        System.out.println("bar");
    }
}
public class Marvel extends Comics {
    public Marvel() {
        this(1000);
    }
    public Marvel(int val) {
        System.out.println("Value: " + val);
    }
    public void foo() {
        super.foo();
        System.out.println("Tony Stark");
    }
    public void foo(double val) {
        System.out.println("Steve Rogers");
        System.out.println("Value: " + val);
    }
    public void fubar() {
        bar();
    }
}
public class Main {
    public static void main(String[] args) {
        Marvel obj = new Marvel();
        obj.foo();
        obj.foo(50);
        obj.fubar();
    }
}`,
    run: 'given',
    answer: {
      output: `Value: 1000
foo
Tony Stark
Steve Rogers
Value: 50.0
bar`,
      html: '<p><code>foo(50)</code>: there’s no foo(int), so the int 50 is widened to double → <code>foo(double)</code>, which prints <b>50.0</b>. <code>fubar()</code> calls the inherited <code>bar()</code>.</p>'
    },
    traps: ['An int argument passed to a double parameter prints with <code>.0</code>.'],
    trace: {
      steps: [
        S('Marvel obj = new Marvel();', '', ['call', 'main()'], ['new', 'm', 'Marvel', {}], ['call', 'Marvel()', { this: '@m' }]),
        S('this(1000);', 'this(...) jumps to Marvel(int). (That constructor’s hidden super() calls Comics(), which prints nothing.)', ['call', 'Marvel(int val)', { this: '@m', val: '1000' }]),
        S('System.out.println("Value: " + val);@1', '', ['p', 'Value: 1000']),
        S('Marvel obj = new Marvel();', '', ['ret'], ['ret'], ['v', 'obj', '@m']),
        S('super.foo();', 'obj.foo() → Marvel’s override, which first calls Comics.foo().', ['call', 'Marvel.foo()', { this: '@m' }], ['p', 'foo']),
        S('System.out.println("Tony Stark");', '', ['p', 'Tony Stark']),
        S('System.out.println("Steve Rogers");', 'obj.foo(50): int 50 → widened to double → foo(double)', ['ret'], ['call', 'foo(double val)', { this: '@m', val: '50.0' }], ['p', 'Steve Rogers']),
        S('System.out.println("Value: " + val);@2', '', ['p', 'Value: 50.0']),
        S('bar();', 'obj.fubar() → the inherited bar()', ['ret'], ['call', 'fubar()', { this: '@m' }], ['p', 'bar'])
      ]
    }
  });

  // ======================= Fall 2023 Q1(b) =======================
  O({
    id: '233-q1b', paper: '233', qno: '1(b)', marks: 3, sub: ['inheritance', 'ctor-chain'], type: 'output',
    title: 'Animal / Pokemon: fields are hidden, not overridden',
    prompt: '<p>What is the output of the following Java code?</p>',
    given: code`
public class Animal {
    public String color;
    public String name;
    public Animal() {
        System.out.println("Default animal");
        color = "Unknown";
    }
    public void showNameColor() {
        System.out.println("Color is: " + color + " Name is: " + name);
    }
    {
        System.out.println("Animal instance initialization ");
    }
}
public class Pokemon extends Animal {
    public String name = "Pikachu";
    public String color = "Red";
}
public class AnimalTest {
    public static void main(String[] args) {
        Animal defaultAnimal = new Animal();
        Animal pk = new Pokemon();
        defaultAnimal.showNameColor();
        pk.showNameColor();
    }
}`,
    run: 'given',
    answer: {
      output: 'Animal instance initialization \nDefault animal\nAnimal instance initialization \nDefault animal\nColor is: Unknown Name is: null\nColor is: Unknown Name is: null',
      html: '<p>A Pokemon object has <b>four</b> fields: Animal’s color and name, plus its own color and name, which <b>hide</b> (don’t replace) the parent’s. <code>showNameColor()</code> is written in Animal, so it reads <b>Animal’s</b> fields: color = "Unknown" (set by Animal’s constructor) and name = null. Methods are overridden; fields are not.</p>'
    },
    traps: ['Fields are chosen by the class where the code is written (or the reference type), never by the object. Only methods are dynamically bound.', 'Pokemon has no constructor, so its default constructor calls super() → the Animal instance block and constructor run for it too.'],
    trace: {
      steps: [
        S('Animal defaultAnimal = new Animal();', '', ['call', 'main()'], ['new', 'a', 'Animal', { color: 'null', name: 'null' }], ['call', 'Animal()', { this: '@a' }]),
        S('System.out.println("Animal instance initialization ");', 'The instance block runs before the constructor body.', ['p', 'Animal instance initialization ']),
        S('System.out.println("Default animal");', '', ['p', 'Default animal']),
        S('color = "Unknown";', '', ['f', 'a', 'color', '"Unknown"']),
        S('Animal pk = new Pokemon();', 'A Pokemon object holds BOTH sets of fields.', ['ret'], ['v', 'defaultAnimal', '@a'], ['new', 'p', 'Pokemon', { 'Animal.color': 'null', 'Animal.name': 'null', 'Pokemon.name': 'null', 'Pokemon.color': 'null' }], ['call', 'Pokemon() (default)', { this: '@p' }]),
        S('System.out.println("Animal instance initialization ");', 'The default Pokemon() calls super() → Animal’s instance block…', ['call', 'Animal()', { this: '@p' }], ['p', 'Animal instance initialization ']),
        S('System.out.println("Default animal");', '…and Animal’s constructor body.', ['p', 'Default animal']),
        S('color = "Unknown";', 'This code is in Animal → it sets ANIMAL’s color.', ['f', 'p', 'Animal.color', '"Unknown"']),
        S('public String name = "Pikachu";', 'Back in Pokemon: its own field initializers run.', ['ret'], ['f', 'p', 'Pokemon.name', '"Pikachu"']),
        S('public String color = "Red";', '', ['f', 'p', 'Pokemon.color', '"Red"']),
        S('Animal pk = new Pokemon();', '', ['ret'], ['v', 'pk', '@p']),
        S('System.out.println("Color is: " + color + " Name is: " + name);', 'defaultAnimal.showNameColor()', ['p', 'Color is: Unknown Name is: null']),
        S('System.out.println("Color is: " + color + " Name is: " + name);', 'pk.showNameColor(): the method is in Animal, so it reads Animal.color and Animal.name, not Pikachu/Red.', ['p', 'Color is: Unknown Name is: null'])
      ]
    }
  });

  // ======================= Fall 2018 Q4(b) =======================
  O({
    id: '183-q4b', paper: '183', qno: '4(b)', marks: 1, sub: ['ctor-chain'], type: 'output',
    title: 'Parent / Child constructor order',
    prompt: '<p>Write the output of the following code.</p>',
    given: code`
public class Parent {
    Parent() {
        System.out.println("Parent Class");
    }
}
public class Child extends Parent {
    Child() {
        System.out.println("Child Class");
    }
    public static void main(String[] args) {
        Child c = new Child();
    }
}`,
    run: 'given',
    answer: { output: 'Parent Class\nChild Class', html: '<p>The compiler inserts <code>super();</code> as the first line of Child(), so the parent constructor always finishes first.</p>' }
  });

  // ======================= Summer 2019 Q5 =======================
  O({
    id: '192-q5a', paper: '192', qno: '5(a)', marks: 3, sub: ['polymorphism', 'ctor-chain'], type: 'output',
    title: 'Base b = new Derived(); b.show();',
    prompt: '<p>Is the program correct? If yes, write the output. If not, explain why.</p>',
    given: code`
class Base {
    Base() {
        System.out.println("Base called");
    }
    public void show() {
        System.out.println("Base::show() called");
    }
}
class Derived extends Base {
    Derived() {
        System.out.println("Derived called");
    }
    public void show() {
        System.out.println("Derived::show() called");
    }
}
public class Main {
    public static void main(String[] args) {
        Base b = new Derived();;
        b.show();
    }
}`,
    run: 'given',
    answer: { output: 'Base called\nDerived called\nDerived::show() called', html: '<p>Yes, it is correct (the extra <code>;</code> is just an empty statement). Constructors run parent-first; show() is overridden, so the Derived version runs.</p>' }
  });
  O({
    id: '192-q5b', paper: '192', qno: '5(b)', marks: 3, sub: ['polymorphism'], type: 'output',
    title: 'DoPrint(Base o) with Base, Derived, Derived',
    prompt: '<p>What will be the output of the following program?</p>',
    given: code`
class Base {
    public void Print() {
        System.out.println("Base");
    }
}
class Derived extends Base {
    public void Print() {
        System.out.println("Derived");
    }
}
class Main {
    public static void DoPrint(Base o) {
        o.Print();
    }
    public static void main(String[] args) {
        Base x = new Base();
        Base y = new Derived();
        Derived z = new Derived();
        DoPrint(x);
        DoPrint(y);
        DoPrint(z);
    }
}`,
    run: 'given',
    answer: { output: 'Base\nDerived\nDerived', html: '<p>Inside DoPrint the parameter type is always Base, but the call is dynamically bound to the actual object.</p>' }
  });

  // ======================= Summer 2020 Q2(B) =======================
  O({
    id: '202-q2b', paper: '202', qno: '2(B)', marks: 2, sub: ['polymorphism'], type: 'output',
    title: 'Bird bird = new Parrot(); can bird.speak(...) compile?',
    prompt: '<p>i. What is the output? ii. Will the code work if we uncomment <code>bird.speak("HELLO WORLD!")</code>? Why or why not?</p>',
    given: code`
class Bird {
    void fly() {
        System.out.println("Bird is flying");
    }
}
class Parrot extends Bird {
    void fly() {
        System.out.println("Parrot is flying");
    }
    void speak(String line) {
        System.out.print("Parrot is speaking: ");
        System.out.println(line);
    }
}
class Main {
    public static void main(String[] args) {
        Bird bird = new Parrot();
        bird.fly();
        // bird.speak("HELLO WORLD!")
    }
}`,
    run: 'given',
    answer: {
      output: 'Parrot is flying',
      html: '<p><b>ii. No.</b> The compiler checks calls against the <b>reference type</b> (Bird), and Bird has no speak() method → compile error, even though the object is a Parrot. (The commented line is also missing its semicolon.) Fix: <code>((Parrot) bird).speak("HELLO WORLD!");</code></p>'
    },
    tips: ['Two checks: <b>compile time</b>, where the reference type decides what you may call; <b>run time</b>, where the object decides which override runs.']
  });

  // ======================= Spring 2019 Q3(a) =======================
  O({
    id: '191-q3a', paper: '191', qno: '3(a)', marks: 4, sub: ['overriding', 'polymorphism'], type: 'fix',
    title: 'B obj = new C(); obj.a(5): overload only in the child',
    prompt: '<p>Will the code run without errors? If not, specify the errors. Otherwise, write the output.</p>',
    given: code`
class B {
    void a() {
        System.out.println("I am first A inside B");
    }
}
class C extends B {
    void a(int a) {
        System.out.println("I am second a inside C, my val is " + a);
    }
}
public class D {
    public static void main(String[] args) {
        B obj = new C();
        obj.a();
        obj.a(5);
    }
}`,
    run: code`
class B {
    void a() {
        System.out.println("I am first A inside B");
    }
}
class C extends B {
    void a(int a) {
        System.out.println("I am second a inside C, my val is " + a);
    }
}
public class D {
    public static void main(String[] args) {
        B obj = new C();
        obj.a();
        ((C) obj).a(5);
    }
}`,
    answer: {
      output: 'I am first A inside B\nI am second a inside C, my val is 5',
      code: code`
B obj = new C();
obj.a();
((C) obj).a(5);     // fixed: cast to C, the only class that has a(int)`,
      codeTitle: 'Fix',
      html: '<p><b>Error:</b> <code>obj.a(5)</code> doesn’t compile. <code>a(int)</code> is an <b>overload</b> that exists only in C, and obj’s declared type is B, which has no a(int). After the cast, the output is shown above. (It does not override a(); different parameters.)</p>'
    }
  });

  // ======================= Summer 2022 Q5(b) =======================
  O({
    id: '222-q5b', paper: '222', qno: '5(b)', marks: 3, sub: ['abstract', 'polymorphism'], type: 'fix',
    title: 'Shape / Rectangle / Square: spot the bugs, then the output',
    prompt: '<p>Write the output of the following code. <span class="muted">(The code has several errors, so fix them first.)</span></p>',
    given: code`
public abstract class Shape {
    public abstract void printArea();
}
public class Rectangle extends Shape {
    double width, height;
    public Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }
    public void printArea() {
        double area = width * height;
        System.out.println("Area: " + area);
    }
}
public class Square extends Shape {
    double side;
    public Rectangle(double side) {
        side = side;
    }
    public void printArea() {
        double area = side * side;
        System.out.println(“Area” + area);
    }
}
public class Main {
    public static void main(String[] a) {
        Shape sh1, sh2;
        Rectangle r1;
        Square s1;
        sh1 = new Square(10);
        sh2 = new Rectangle(10, 20);
        s1 = new Square(5);
        R1 = new Rectangle(5, 10);
        r1.printArea();
        s1.printArea();
        sh1.printArea();
        sh2.printArea();
    }
}`,
    run: code`
abstract class Shape {
    public abstract void printArea();
}
class Rectangle extends Shape {
    double width, height;
    public Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }
    public void printArea() {
        double area = width * height;
        System.out.println("Area: " + area);
    }
}
class Square extends Shape {
    double side;
    public Square(double side) {
        this.side = side;
    }
    public void printArea() {
        double area = side * side;
        System.out.println("Area" + area);
    }
}
public class Main {
    public static void main(String[] a) {
        Shape sh1, sh2;
        Rectangle r1;
        Square s1;
        sh1 = new Square(10);
        sh2 = new Rectangle(10, 20);
        s1 = new Square(5);
        r1 = new Rectangle(5, 10);
        r1.printArea();
        s1.printArea();
        sh1.printArea();
        sh2.printArea();
    }
}`,
    answer: {
      html: `<ol><li><code>public Rectangle(double side)</code> inside Square: a constructor must have the class name → <code>Square(double side)</code>.</li>
<li><code>side = side;</code> assigns the parameter to itself → <code>this.side = side;</code> (otherwise every Square prints Area0.0).</li>
<li><code>“Area”</code> uses curly quotes → <code>"Area"</code>.</li>
<li><code>R1</code> is undeclared (Java is case-sensitive) → <code>r1</code>.</li></ol>`,
      output: `Area: 50.0
Area25.0
Area100.0
Area: 200.0`
    },
    traps: ['Square prints <code>"Area" + area</code> with no colon or space, so the output is <code>Area25.0</code>. Copy it exactly.']
  });

  // ======================= Fall 2023 Q3 =======================
  O({
    id: '233-q3', paper: '233', qno: '3', marks: 6, sub: ['inheritance', 'polymorphism'], type: 'code',
    title: 'Vehicle / Car: override drive(), add honk(), then car1.honk()',
    prompt: `<p>Create class Car (inherits Vehicle) with: a private int numberOfDoors; a constructor (make, model, numberOfDoors); an override of drive() that calls the parent’s drive() then prints "[Car] The car is moving."; and a public void honk() printing "[Car] Honk! Honk!". Then write the output of main.</p>`,
    given: code`
class Vehicle {
    private String make;
    private String model;
    public Vehicle(String make, String model) {
        this.make = make;
        this.model = model;
    }
    public void start() {
        System.out.println("[Vehicle] The vehicle is starting.");
    }
    public void stop() {
        System.out.println("[Vehicle] The vehicle is stopping.");
    }
    public void drive() {
        System.out.println("[Vehicle] The vehicle is moving.");
    }
}
public class Main {
    public static void main(String[] args) {
        Vehicle car1 = new Car("make001", "model001", 4);
        car1.drive();
        car1.honk();
    }
}`,
    run: code`
class Vehicle {
    private String make;
    private String model;
    public Vehicle(String make, String model) {
        this.make = make;
        this.model = model;
    }
    public void drive() {
        System.out.println("[Vehicle] The vehicle is moving.");
    }
}
class Car extends Vehicle {
    private int numberOfDoors;
    public Car(String make, String model, int numberOfDoors) {
        super(make, model);
        this.numberOfDoors = numberOfDoors;
    }
    @Override
    public void drive() {
        super.drive();
        System.out.println("[Car] The car is moving.");
    }
    public void honk() {
        System.out.println("[Car] Honk! Honk!");
    }
}
public class Main {
    public static void main(String[] args) {
        Vehicle car1 = new Car("make001", "model001", 4);
        car1.drive();
        ((Car) car1).honk();
    }
}`,
    answer: {
      code: code`
class Car extends Vehicle {
    private int numberOfDoors;

    public Car(String make, String model, int numberOfDoors) {
        super(make, model);              // make/model are private in Vehicle
        this.numberOfDoors = numberOfDoors;
    }
    @Override
    public void drive() {
        super.drive();
        System.out.println("[Car] The car is moving.");
    }
    public void honk() {
        System.out.println("[Car] Honk! Honk!");
    }
}`,
      output: `[Vehicle] The vehicle is moving.
[Car] The car is moving.
[Car] Honk! Honk!`,
      html: '<p><b>The trap in main:</b> <code>car1.honk()</code> does <b>not compile</b>. car1 is declared as Vehicle, and Vehicle has no honk(). The output shown is after fixing it to <code>((Car) car1).honk();</code>. Mention the error first in the exam, then give the output.</p>'
    }
  });

  // ======================= Spring 2025 Q3 =======================
  O({
    id: '251-q3', paper: '251', qno: '3', marks: 6, sub: ['overriding', 'polymorphism'], type: 'fix',
    title: 'Vehicle / Bus / Cycle: final move(), needFuel(), pedal()',
    prompt: '<p>Identify and correct the errors (you can’t modify Vehicle or add new methods; correct main and the subclasses), then give the output.</p>',
    given: code`
public class Vehicle {
    void start() {
        System.out.println("Vehicle is starting");
    }
    final void move() {
        System.out.println("Vehicle is moving");
    }
}
class Bus extends Vehicle {
    void move() {
        System.out.println("Bus is moving");
    }
    void needFuel() {
        System.out.println("Bus needs fuel");
    }
    void start() {
        System.out.println("Bus is starting");
    }
}
class Cycle extends Vehicle {
    void pedal() {
        System.out.println("Pedal the cycle");
    }
}
class VehicleTest {
    public static void main(String[] args) {
        Vehicle bus = new Bus();
        bus.start();
        bus.needFuel();
        Vehicle cycle = new Cycle();
        cycle.move();
        cycle.pedal();
    }
}`,
    run: code`
class Vehicle {
    void start() {
        System.out.println("Vehicle is starting");
    }
    final void move() {
        System.out.println("Vehicle is moving");
    }
}
class Bus extends Vehicle {
    void needFuel() {
        System.out.println("Bus needs fuel");
    }
    void start() {
        System.out.println("Bus is starting");
    }
}
class Cycle extends Vehicle {
    void pedal() {
        System.out.println("Pedal the cycle");
    }
}
public class VehicleTest {
    public static void main(String[] args) {
        Vehicle bus = new Bus();
        bus.start();
        ((Bus) bus).needFuel();
        Vehicle cycle = new Cycle();
        cycle.move();
        ((Cycle) cycle).pedal();
    }
}`,
    answer: {
      html: `<ol><li><b>Bus.move()</b> tries to override a <code>final</code> method → compile error. Remove Bus’s move() (Vehicle can’t be changed).</li>
<li><code>bus.needFuel()</code>: Vehicle has no needFuel() → <code>((Bus) bus).needFuel();</code></li>
<li><code>cycle.pedal()</code>: Vehicle has no pedal() → <code>((Cycle) cycle).pedal();</code></li></ol>`,
      output: `Bus is starting
Bus needs fuel
Vehicle is moving
Pedal the cycle`
    },
    traps: ['<code>start()</code> is overridden normally, so bus.start() prints "Bus is starting" without any cast.']
  });

  // ======================= Fall 2019 Q3(a) =======================
  O({
    id: '193-q3a', paper: '193', qno: '3(a)', marks: 4, sub: ['ctor-chain'], type: 'fix',
    title: 'Book / Novel / TextBook: parent has no no-arg constructor',
    prompt: '<p>i. Write the correct version of the code (you may only modify lines or add new ones). ii. Write the output of the corrected code.</p>',
    given: code`
class Book {
    String name;
    String author;
    Book(String n, String a) {
        name = n;
        author = a;
        System.out.println("This is a book");
    }
}
public class Novel extends Book {
    Novel(String a, String b) {
        System.out.println(name + " is a novel");
    }
}
public class TextBook extends Book {
    String edition;
    TextBook() {
        System.out.println("This is a textbook");
    }
    public void setGenre(String e) {
        edition = e;
    }
}
public class Test {
    public static void main(String[] args) {
        Novel N = new Novel("Himu Mama", "Humayun Ahmed");
    }
}`,
    run: code`
class Book {
    String name;
    String author;
    Book(String n, String a) {
        name = n;
        author = a;
        System.out.println("This is a book");
    }
}
class Novel extends Book {
    Novel(String a, String b) {
        super(a, b);
        System.out.println(name + " is a novel");
    }
}
class TextBook extends Book {
    String edition;
    TextBook() {
        super("Unknown", "Unknown");
        System.out.println("This is a textbook");
    }
    public void setGenre(String e) {
        edition = e;
    }
}
public class Test {
    public static void main(String[] args) {
        Novel N = new Novel("Himu Mama", "Humayun Ahmed");
    }
}`,
    answer: {
      code: code`
Novel(String a, String b) {
    super(a, b);                          // added
    System.out.println(name + " is a novel");
}
TextBook() {
    super("Unknown", "Unknown");          // added
    System.out.println("This is a textbook");
}
// and only one public class per file (or put each class in its own file)`,
      output: 'This is a book\nHimu Mama is a novel',
      html: '<p>Book has only <code>Book(String, String)</code>. Both child constructors get an implicit <code>super()</code>, and no such constructor exists → compile errors. Call <code>super(a, b)</code> explicitly.</p>'
    }
  });

  // ======================= Spring 2022 Q3(b) =======================
  O({
    id: '221-q3b', paper: '221', qno: '3(b)', marks: 3, sub: ['overriding', 'polymorphism'], type: 'fix',
    title: 'Book / PaperBackBook: override description(), call putPageMarker',
    prompt: '<p>Fix the errors by adding new lines or updating existing ones (you can’t remove lines). Write only the added/updated lines. The correct code must produce the output below.</p>',
    given: code`
class Book {
    void description() {
        System.out.println("Books are awesome!");
    }
}
class PaperBackBook extends Book {
    void putPageMarker(int pageNo) {
        System.out.println("Page marker was " + "put on page no: " + pageNo);
    }
}
class Test {
    public static void main(String[] args) {
        Book book1, book2;
        book1 = new Book();
        book2 = new PaperBackBook();
        book1.description();
        book2.description();
        book2.putPageMarker();
    }
}`,
    givenOut: 'Books are awesome!\nPaperback books are good for your eyes!\nPage marker was put on page no: 50',
    run: code`
class Book {
    void description() {
        System.out.println("Books are awesome!");
    }
}
class PaperBackBook extends Book {
    void description() {
        System.out.println("Paperback books are good for your eyes!");
    }
    void putPageMarker(int pageNo) {
        System.out.println("Page marker was " + "put on page no: " + pageNo);
    }
}
class Test {
    public static void main(String[] args) {
        Book book1, book2;
        book1 = new Book();
        book2 = new PaperBackBook();
        book1.description();
        book2.description();
        ((PaperBackBook) book2).putPageMarker(50);
    }
}`,
    answer: {
      code: code`
// added in PaperBackBook (override):
void description() {
    System.out.println("Paperback books are good for your eyes!");
}

// updated in main:
((PaperBackBook) book2).putPageMarker(50);`,
      output: 'Books are awesome!\nPaperback books are good for your eyes!\nPage marker was put on page no: 50',
      html: '<p>Two problems on the last line: putPageMarker needs an int argument, and book2 is declared as Book, so it needs a cast.</p>'
    }
  });

  // ======================= Fall 2017 Q1 =======================
  O({
    id: '173-q1', paper: '173', qno: '1', marks: 6, sub: ['inheritance', 'ctor-chain'], type: 'fix',
    title: 'Animal / Dinosaur / Panda across packages: errors + output',
    prompt: '<p>Find the errors, list them, fix the code (no deleting lines), and write the output of the fixed code.</p>',
    given: code`
package Test.packA;
public class Animal {
    int legs;
    protected int eyes;
    public Animal() {
        System.out.println("Default constructor of Animal");
    }
    private Animal(int legs, int eyes) {
        System.out.println("Constructor of Animal");
        this.legs = legs;
        this.eyes = eyes;
    }
    public String toString() {
        return "legs-" + legs + ", eyes-" + eyes;
    }
    public int getLegs() {
        return legs;
    }
    public void setLegs(int legs) {
        this.legs = legs;
    }
}

package Test.packA;
public class Panda extends Animal {
    boolean hasLice;
    public Panda() {
        System.out.println("Default Constructor of Panda");
    }
    public Panda(int legs, int eyes, boolean hasLice) {
        super(legs, eyes);
        this.hasLice = hasLice;
        System.out.println("Constructor of Panda");
    }
    public void accident() {
        if (legs > 0) legs -= 1;
        if (eyes > 0) eyes -= 1;
    }
    public String toString() {
        return "legs- " + getLegs() + ", eyes- " + eyes + ", hasLice-" + hasLice;
    }
}

package Test.packB;
import Test.packA.*;
class Dinosaur extends Animal {
    boolean isExtinct;
    public Dinosaur() {
        System.out.println("Default Constructor of Dinosaur");
    }
    public Dinosaur(int legs, int eyes, boolean isExtinct) {
        super();
        super.legs = legs;
        super.eyes = eyes;
        this.isExtinct = isExtinct;
        System.out.println("Constructor of Dinosaur");
    }
    public void accident() {
        if (eyes > 0) eyes -= 1;
    }
    public String toString() {
        return "legs- " + getLegs() + ", eyes- " + eyes + ", isExtinct-" + isExtinct;
    }
}

package Test.packB;
import Test.packA.*;
class Main {
    public static void main(String[] args) {
        Panda po = new Panda(4, 2, true);
        po.accident();
        System.out.println(po);

        Dinosaur Dino = new Dinosaur(4, 2, true);
        System.out.println(Dino);
    }
}`,
    run: code`
class Animal {
    protected int legs;
    protected int eyes;
    public Animal() {
        System.out.println("Default constructor of Animal");
    }
    protected Animal(int legs, int eyes) {
        System.out.println("Constructor of Animal");
        this.legs = legs;
        this.eyes = eyes;
    }
    public String toString() {
        return "legs-" + legs + ", eyes-" + eyes;
    }
    public int getLegs() {
        return legs;
    }
    public void setLegs(int legs) {
        this.legs = legs;
    }
}
class Panda extends Animal {
    boolean hasLice;
    public Panda() {
        System.out.println("Default Constructor of Panda");
    }
    public Panda(int legs, int eyes, boolean hasLice) {
        super(legs, eyes);
        this.hasLice = hasLice;
        System.out.println("Constructor of Panda");
    }
    public void accident() {
        if (legs > 0) legs -= 1;
        if (eyes > 0) eyes -= 1;
    }
    public String toString() {
        return "legs- " + getLegs() + ", eyes- " + eyes + ", hasLice-" + hasLice;
    }
}
class Dinosaur extends Animal {
    boolean isExtinct;
    public Dinosaur() {
        System.out.println("Default Constructor of Dinosaur");
    }
    public Dinosaur(int legs, int eyes, boolean isExtinct) {
        super();
        super.legs = legs;
        super.eyes = eyes;
        this.isExtinct = isExtinct;
        System.out.println("Constructor of Dinosaur");
    }
    public void accident() {
        if (eyes > 0) eyes -= 1;
    }
    public String toString() {
        return "legs- " + getLegs() + ", eyes- " + eyes + ", isExtinct-" + isExtinct;
    }
}
public class Main {
    public static void main(String[] args) {
        Panda po = new Panda(4, 2, true);
        po.accident();
        System.out.println(po);
        Dinosaur Dino = new Dinosaur(4, 2, true);
        System.out.println(Dino);
    }
}`,
    answer: {
      html: `<p><b>Errors:</b></p><ol>
<li><code>private Animal(int legs, int eyes)</code>: a private constructor can’t be called by <code>super(legs, eyes)</code> in Panda. Fix: make it <code>protected</code> (or public).</li>
<li><code>super.legs = legs;</code> in Dinosaur: <code>legs</code> has default (package) access in Test.packA, and Dinosaur is in Test.packB → not visible. Fix: make <code>legs</code> protected (or use <code>setLegs(legs)</code>).</li></ol>
<p>Everything else is fine: <code>eyes</code> is protected (visible to subclasses in other packages), and Panda is public and imported.</p>`,
      output: `Constructor of Animal
Constructor of Panda
legs- 3, eyes- 1, hasLice-true
Default constructor of Animal
Constructor of Dinosaur
legs- 4, eyes- 2, isExtinct-true`
    },
    tips: ['<code>System.out.println(obj)</code> calls the object’s <b>own</b> toString(), Panda’s or Dinosaur’s, not Animal’s.']
  });

  // ======================= Fall 2017 Q4(b) =======================
  O({
    id: '173-q4b', paper: '173', qno: '4(b)', marks: 5, sub: ['interface'], type: 'fix',
    title: 'Rules / Points interfaces: errors + class Game',
    prompt: '<p>i. Find and fix the errors in Table 4 (no deleting lines). ii. Write a class Game that has ruleOne(), ruleTwo() and addPoints() by inheriting the right interface(s)/class(es), so that <code>Game g1 = new Game(); g1.addPoints(); System.out.print(g1.point);</code> works. point starts at 0 and increases by 5 per addPoints().</p>',
    given: code`
interface Rules {
    int var = 10;
    void ruleOne();
    void ruleTwo();
}
interface Points {
    void addPoints();
}
class ClassRules Implements Rules {
    public void ruleOne() {
        System.out.println("Class rule 1");
    }
    void ruleTwo() {
        System.out.println("Class rule 2");
    }
    void show() {
        System.out.println("Class Rules");
    }
}
class GameRules implements Rules {
    public void ruleOne() {
        System.out.println("Game rule 1");
        var += 10;
    }
}
class Main {
    public static void main(String[] args) {
        Rules cr = new ClassRules();
        System.out.println("Variable = " + Rules.var);
        cr.show();
    }
}`,
    run: code`
interface Rules {
    int var = 10;
    void ruleOne();
    void ruleTwo();
}
interface Points {
    void addPoints();
}
class ClassRules implements Rules {
    public void ruleOne() {
        System.out.println("Class rule 1");
    }
    public void ruleTwo() {
        System.out.println("Class rule 2");
    }
    void show() {
        System.out.println("Class Rules");
    }
}
abstract class GameRules implements Rules {
    public void ruleOne() {
        System.out.println("Game rule 1");
        int v = var + 10;
    }
}
class Game extends ClassRules implements Points {
    int point = 0;
    public void addPoints() {
        point += 5;
    }
}
public class Main {
    public static void main(String[] args) {
        Rules cr = new ClassRules();
        System.out.println("Variable = " + Rules.var);
        ((ClassRules) cr).show();
        Game g1 = new Game();
        g1.addPoints();
        System.out.print(g1.point);
    }
}`,
    answer: {
      html: `<ol><li><code>Implements</code> → <code>implements</code> (keywords are lowercase).</li>
<li><code>void ruleTwo()</code> in ClassRules: interface methods are implicitly <b>public</b>, and an implementation can’t reduce visibility → <code>public void ruleTwo()</code>.</li>
<li>GameRules doesn’t implement <code>ruleTwo()</code> → implement it, or declare the class <code>abstract</code>.</li>
<li><code>var += 10;</code>: interface fields are implicitly <code>public static final</code> (constants) → can’t be changed. Use a local copy instead, e.g. <code>int v = var + 10;</code></li>
<li><code>cr.show()</code>: Rules has no show() → <code>((ClassRules) cr).show();</code></li></ol>`,
      code: code`
class Game extends ClassRules implements Points {   // gets ruleOne/ruleTwo from ClassRules
    int point = 0;
    public void addPoints() {
        point += 5;
    }
}`,
      codeTitle: 'ii. class Game',
      output: 'Variable = 10\nClass Rules\n5'
    },
    traps: ['A class can <code>extend</code> one class and <code>implement</code> many interfaces at the same time.']
  });

  // ======================= Spring 2024 Q1 =======================
  O({
    id: '241-q1', paper: '241', qno: '1', marks: 7.5, sub: ['ctor-chain', 'overriding'], type: 'code',
    title: 'Point2D / Point3D: Display() that reuses the parent’s',
    prompt: '<p>I. Complete Point2D’s Display() to return the instance variables. II. Add a Point3D constructor that uses the base class constructor. III. Add Point3D’s Display() using the parent’s Display(), so the output matches.</p>',
    given: code`
class Point2D {
    int x, y;
    public Point2D(int x, int y) {
        this.x = x;
        this.y = y;
        System.out.println("Point2D constructor");
    }
    public String Display() {
        // write codes here
    }
}
class Point3D extends Point2D {
    int z;
    // write codes here
}
public class Test {
    public static void main(String args[]) {
        Point2D p2D = new Point2D(1, 2);
        System.out.println(p2D.Display());
        Point3D p3D = new Point3D(5, 4, 3);
        System.out.println(p3D.Display());
    }
}`,
    givenOut: 'Point2D constructor\nx= 1, y = 2\nPoint2D constructor\nPoint3D constructor\nx = 5, y = 4, z = 3',
    run: code`
class Point2D {
    int x, y;
    public Point2D(int x, int y) {
        this.x = x;
        this.y = y;
        System.out.println("Point2D constructor");
    }
    public String Display() {
        return "x = " + x + ", y = " + y;
    }
}
class Point3D extends Point2D {
    int z;
    public Point3D(int x, int y, int z) {
        super(x, y);
        this.z = z;
        System.out.println("Point3D constructor");
    }
    public String Display() {
        return super.Display() + ", z = " + z;
    }
}
public class Test {
    public static void main(String args[]) {
        Point2D p2D = new Point2D(1, 2);
        System.out.println(p2D.Display());
        Point3D p3D = new Point3D(5, 4, 3);
        System.out.println(p3D.Display());
    }
}`,
    answer: {
      code: code`
// I. in Point2D
public String Display() {
    return "x = " + x + ", y = " + y;
}

// II + III. in Point3D
public Point3D(int x, int y, int z) {
    super(x, y);                       // must be the first line
    this.z = z;
    System.out.println("Point3D constructor");
}
public String Display() {
    return super.Display() + ", z = " + z;    // reuse the parent's text
}`,
      output: 'Point2D constructor\nx = 1, y = 2\nPoint2D constructor\nPoint3D constructor\nx = 5, y = 4, z = 3',
      html: '<p>The paper’s first output line shows <code>x= 1</code> (no space) but the last shows <code>x = 5</code>. Because Point3D must reuse the parent’s Display(), both lines must use the same format. It’s a typo in the paper.</p>'
    }
  });

  // ======================= Spring 2024 Q2 =======================
  O({
    id: '241-q2', paper: '241', qno: '2', marks: 7.5, sub: ['overriding', 'inheritance'], type: 'fix',
    title: 'Myparent / Mychild: final method, private p, missing constructors',
    prompt: '<p>Modify the program (without changing the highlighted parts) so it runs. Mychild needs <code>myroot()</code> returning the square root of p.</p>',
    given: code`
public class Myparent {
    private int p;
    public final int myfunction() {
        return p * p;
    }
    public void set_p(int Q) { p = Q; }
    // Write your code here
}
public class Mychild extends Myparent {
    public Mychild(int K) { super(K); }
    public final int myfunction() {
        return p * p + 1;
    }
    // write your code of myroot() that finds the square
    // root of p in class Myparent
    // write other necessary codes here
}
public class Mytest {
    public static void main(String[] args) {
        Myparent c1, c2;
        c1 = new Mychild(2);
        c2 = new Mychild();
        c2.set_p(2);
        int x = c2.myfunction();
        double y = ((Mychild) c1).myroot(); // find square root of p in class Myparent
        System.out.println("x = " + x + ", y = " + y);
    }
}`,
    run: code`
class Myparent {
    private int p;
    public Myparent() { }
    public Myparent(int p) { this.p = p; }
    public int myfunction() {
        return p * p;
    }
    public void set_p(int Q) { p = Q; }
    public int get_p() { return p; }
}
class Mychild extends Myparent {
    public Mychild(int K) { super(K); }
    public Mychild() { super(); }
    public final int myfunction() {
        return get_p() * get_p() + 1;
    }
    public double myroot() {
        return Math.sqrt(get_p());
    }
}
public class Mytest {
    public static void main(String[] args) {
        Myparent c1, c2;
        c1 = new Mychild(2);
        c2 = new Mychild();
        c2.set_p(2);
        int x = c2.myfunction();
        double y = ((Mychild) c1).myroot();
        System.out.println("x = " + x + ", y = " + y);
    }
}`,
    answer: {
      html: `<ol><li><code>super(K)</code> needs a <b>Myparent(int)</b> constructor → add <code>public Myparent(int p) { this.p = p; }</code>. Adding it removes the default one, so also add <code>public Myparent() { }</code>.</li>
<li><code>new Mychild()</code> needs a no-arg <b>Mychild()</b> constructor.</li>
<li>Mychild overrides <code>myfunction()</code>, but it is <code>final</code> in Myparent → remove <code>final</code> in the parent.</li>
<li><code>p</code> is private → the child can’t read it. Add <code>public int get_p()</code> and use it.</li>
<li>Add <code>public double myroot() { return Math.sqrt(get_p()); }</code> in Mychild.</li></ol>`,
      code: code`
class Myparent {
    private int p;
    public Myparent() { }
    public Myparent(int p) { this.p = p; }
    public int myfunction() { return p * p; }          // final removed
    public void set_p(int Q) { p = Q; }
    public int get_p() { return p; }
}
class Mychild extends Myparent {
    public Mychild(int K) { super(K); }
    public Mychild() { super(); }
    public final int myfunction() { return get_p() * get_p() + 1; }
    public double myroot() { return Math.sqrt(get_p()); }
}`,
      output: 'x = 5, y = 1.4142135623730951'
    },
    tips: ['If you are not allowed to remove <code>final</code> from the parent, the other valid fix is to delete the child’s myfunction(). Then x = 4.']
  });

  // ======================= Fall 2023 Q4 =======================
  O({
    id: '233-q4', paper: '233', qno: '4', marks: 6, sub: ['abstract', 'polymorphism', 'final'], type: 'code',
    title: 'Uthao rides: static final speedLimit, Bike / Car / Microbus fines',
    prompt: `<p>(a) Class Ride with an int attribute <code>speedLimit</code> = 80 that can’t be changed by children, can’t change once assigned, and is static. Children: Bike (u = 20, a = 2), Car (u = 40, a = 10), Microbus (u = 15, a = 5). (b) <code>double getHighestAccelerationTime()</code>: time to reach speedLimit using v = u + at. (c) <code>double calculateFine(int hour)</code>: Bike 50 + 100/hour; Car 100 + 150/hour; Microbus 3000 flat. (d) Output of <code>Ride car = new Car(); System.out.println(car.calculateFine(10));</code></p>`,
    run: code`
abstract class Ride {
    public static final int speedLimit = 80;
    abstract double getHighestAccelerationTime();
    abstract double calculateFine(int hour);
}
class Bike extends Ride {
    double initialSpeed = 20, acceleration = 2;
    double getHighestAccelerationTime() { return (speedLimit - initialSpeed) / acceleration; }
    double calculateFine(int hour) { return 50 + 100 * hour; }
}
class Car extends Ride {
    double initialSpeed = 40, acceleration = 10;
    double getHighestAccelerationTime() { return (speedLimit - initialSpeed) / acceleration; }
    double calculateFine(int hour) { return 100 + 150 * hour; }
}
class Microbus extends Ride {
    double initialSpeed = 15, acceleration = 5;
    double getHighestAccelerationTime() { return (speedLimit - initialSpeed) / acceleration; }
    double calculateFine(int hour) { return 3000; }
}
public class Uthao {
    public static void main(String[] args) {
        Ride car = new Car();
        System.out.println(car.calculateFine(10));
        System.out.println(new Bike().getHighestAccelerationTime() + " " + car.getHighestAccelerationTime() + " " + new Microbus().getHighestAccelerationTime());
    }
}`,
    answer: {
      code: code`
abstract class Ride {
    public static final int speedLimit = 80;    // static + final: one constant, never reassigned
    abstract double getHighestAccelerationTime();
    abstract double calculateFine(int hour);
}
class Bike extends Ride {
    double initialSpeed = 20, acceleration = 2;
    double getHighestAccelerationTime() { return (speedLimit - initialSpeed) / acceleration; } // t = (v - u) / a
    double calculateFine(int hour) { return 50 + 100 * hour; }
}
class Car extends Ride {
    double initialSpeed = 40, acceleration = 10;
    double getHighestAccelerationTime() { return (speedLimit - initialSpeed) / acceleration; }
    double calculateFine(int hour) { return 100 + 150 * hour; }
}
class Microbus extends Ride {
    double initialSpeed = 15, acceleration = 5;
    double getHighestAccelerationTime() { return (speedLimit - initialSpeed) / acceleration; }
    double calculateFine(int hour) { return 3000; }
}`,
      output: '1600.0\n30.0 4.0 13.0',
      html: '<p>(d) 100 + 150 × 10 = <b>1600.0</b> (a double, so .0). The second line also shows the times from (b): (80−20)/2 = 30, (80−40)/10 = 4, (80−15)/5 = 13. Ride must declare both methods (abstract or concrete), or <code>car.calculateFine(10)</code> won’t compile through a Ride reference.</p>'
    }
  });
})();

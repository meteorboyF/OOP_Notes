// Course practice sets: Inheritance, Polymorphism, Abstract Class, Interface. Every program is run through Java (verify/s_*).
(function () {
  const { code } = OOP;
  function set(level, prefix, list) {
    list.forEach((p, i) => OOP.P(Object.assign({ id: prefix + '-' + (i + 1), level }, p, { full: p.code })));
  }

  // ====================================================================== INHERITANCE
  set('inheritance', 'in', [
    {
      title: 'Animal → Dog: override sound()', short: 'Basic extends + override',
      prompt: '<p>Base class Animal has sound() printing "This is an animal sound." Dog extends Animal and overrides sound() to print "Bark". Test it with a Dog object in main.</p>',
      idea: '<p>Same signature in the child = override. The object’s class decides which version runs.</p>',
      code: code`
class Animal {
    void sound() {
        System.out.println("This is an animal sound.");
    }
}
class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Bark");
    }
}
public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.sound();
    }
}`,
      output: 'Bark',
      tips: ['<code>@Override</code> is optional, but it makes the compiler check that you really are overriding. A typo becomes an error instead of a silent new method.']
    },
    {
      title: 'Person(name) → Student(rollNo): call the base constructor', short: 'super(name)',
      prompt: '<p>Person has a constructor initialising name. Student inherits Person and adds rollNo. Call the base-class constructor from Student and print both name and rollNo.</p>',
      idea: '<p><code>super(name)</code> must be the first statement of Student’s constructor. Person has no no-arg constructor, so the call is mandatory.</p>',
      code: code`
class Person {
    String name;
    Person(String name) {
        this.name = name;
    }
}
class Student extends Person {
    String rollNo;
    Student(String name, String rollNo) {
        super(name);
        this.rollNo = rollNo;
    }
    void print() {
        System.out.println("Name: " + name + ", Roll: " + rollNo);
    }
}
public class Main {
    public static void main(String[] args) {
        Student s = new Student("Ayan", "011221001");
        s.print();
    }
}`,
      output: 'Name: Ayan, Roll: 011221001'
    },
    {
      title: 'Vehicle / Car: move() overriding', short: 'Parent object vs child object',
      prompt: '<p>Vehicle.move() prints "Vehicle is moving." Car overrides move() to print "Car is moving fast." Create objects of both and call move().</p>',
      idea: '<p>The parent object keeps its own behaviour; only Car objects use the override.</p>',
      code: code`
class Vehicle {
    void move() {
        System.out.println("Vehicle is moving.");
    }
}
class Car extends Vehicle {
    @Override
    void move() {
        System.out.println("Car is moving fast.");
    }
}
public class Main {
    public static void main(String[] args) {
        Vehicle v = new Vehicle();
        Car c = new Car();
        v.move();
        c.move();
    }
}`,
      output: 'Vehicle is moving.\nCar is moving fast.'
    },
    {
      title: 'Parent / Child: override and still call super.showMessage()', short: 'super.method()',
      prompt: '<p>Parent.showMessage() prints "This is the parent class." Child overrides it but also calls the parent version using <code>super</code>.</p>',
      idea: '<p><code>super.showMessage()</code> runs the parent’s code from inside the override, so you extend instead of replacing.</p>',
      code: code`
class Parent {
    void showMessage() {
        System.out.println("This is the parent class.");
    }
}
class Child extends Parent {
    @Override
    void showMessage() {
        super.showMessage();
        System.out.println("This is the child class.");
    }
}
public class Main {
    public static void main(String[] args) {
        new Child().showMessage();
    }
}`,
      output: 'This is the parent class.\nThis is the child class.'
    },
    {
      title: 'protected name set from the subclass Employee', short: 'protected access',
      prompt: '<p>Person has a protected attribute name. Employee inherits Person and sets name from within the subclass. Demonstrate the access of protected members from the subclass.</p>',
      idea: '<p><code>protected</code> = visible in the same package <b>and</b> in subclasses (even in other packages). <code>private</code> would not be visible in Employee.</p>',
      code: code`
class Person {
    protected String name;
}
class Employee extends Person {
    int employeeId;
    Employee(String name, int employeeId) {
        this.name = name;
        this.employeeId = employeeId;
    }
    void show() {
        System.out.println("Employee " + employeeId + ": " + name);
    }
}
public class Main {
    public static void main(String[] args) {
        Employee e = new Employee("Nadia", 101);
        e.show();
    }
}`,
      output: 'Employee 101: Nadia'
    },
    {
      title: 'Appliance → WashingMachine → AutomaticWashingMachine', short: 'Multilevel inheritance',
      prompt: '<p>Appliance has turnOn(). WashingMachine inherits it and adds startWash(). AutomaticWashingMachine inherits WashingMachine and adds autoStart(). Demonstrate multilevel inheritance in main.</p>',
      idea: '<p>The grandchild inherits everything up the chain: one object can call all three methods.</p>',
      code: code`
class Appliance {
    void turnOn() {
        System.out.println("Appliance turned on");
    }
}
class WashingMachine extends Appliance {
    void startWash() {
        System.out.println("Washing started");
    }
}
class AutomaticWashingMachine extends WashingMachine {
    void autoStart() {
        System.out.println("Auto mode: detecting load and starting");
    }
}
public class Main {
    public static void main(String[] args) {
        AutomaticWashingMachine m = new AutomaticWashingMachine();
        m.turnOn();
        m.startWash();
        m.autoStart();
    }
}`,
      output: 'Appliance turned on\nWashing started\nAuto mode: detecting load and starting'
    },
    {
      title: 'Vehicle(maxSpeed) → Car(brand): constructor chaining', short: 'super(...) order',
      prompt: '<p>Vehicle has maxSpeed and a constructor that sets it. Car uses <code>super</code> to call it, adds a brand attribute, and demonstrates constructor chaining.</p>',
      idea: '<p>The prints show the order: the parent constructor finishes before the child continues.</p>',
      code: code`
class Vehicle {
    int maxSpeed;
    Vehicle(int maxSpeed) {
        this.maxSpeed = maxSpeed;
        System.out.println("Vehicle constructor: maxSpeed = " + maxSpeed);
    }
}
class Car extends Vehicle {
    String brand;
    Car(int maxSpeed, String brand) {
        super(maxSpeed);
        this.brand = brand;
        System.out.println("Car constructor: brand = " + brand);
    }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Car(220, "Toyota");
        System.out.println(c.brand + " can go " + c.maxSpeed + " km/h");
    }
}`,
      output: 'Vehicle constructor: maxSpeed = 220\nCar constructor: brand = Toyota\nToyota can go 220 km/h'
    },
    {
      title: 'Shape → Circle / Square: hierarchical inheritance', short: 'One parent, many children',
      prompt: '<p>Shape has draw(). Circle and Square inherit Shape and override draw() with different messages. Call draw() on objects of both.</p>',
      idea: '<p>Hierarchical = several classes share one parent.</p>',
      code: code`
class Shape {
    void draw() {
        System.out.println("Drawing a shape");
    }
}
class Circle extends Shape {
    void draw() {
        System.out.println("Drawing a circle");
    }
}
class Square extends Shape {
    void draw() {
        System.out.println("Drawing a square");
    }
}
public class Main {
    public static void main(String[] args) {
        new Circle().draw();
        new Square().draw();
    }
}`,
      output: 'Drawing a circle\nDrawing a square'
    },
    {
      title: 'Upcast Cat to Animal, downcast back, call a Cat-only method', short: 'Upcasting & downcasting',
      prompt: '<p>Create a Cat, upcast it to Animal, then downcast it back to Cat and call a method that exists only in Cat.</p>',
      idea: '<p>Upcasting is automatic and always safe. Through the Animal reference only Animal’s methods are visible, so a downcast (checked with <code>instanceof</code>) brings Cat’s own methods back.</p>',
      code: code`
class Animal {
    void eat() {
        System.out.println("Animal is eating");
    }
}
class Cat extends Animal {
    void meow() {
        System.out.println("Meow!");
    }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Cat();        // upcast (implicit)
        a.eat();
        // a.meow();                 // compile error: Animal has no meow()
        if (a instanceof Cat) {
            Cat c = (Cat) a;         // downcast (explicit)
            c.meow();
        }
    }
}`,
      output: 'Animal is eating\nMeow!',
      tips: ['A wrong downcast compiles but throws <code>ClassCastException</code> at runtime. Guard it with <code>instanceof</code>.']
    },
    {
      title: 'Employee[] with Manager and Developer: work()', short: 'Array of parent type',
      prompt: '<p>Employee has work(); Manager and Developer override it. In main, store both kinds in an Employee array and call work() on each.</p>',
      idea: '<p>One loop, many behaviours: each element runs its own override.</p>',
      code: code`
class Employee {
    void work() {
        System.out.println("Employee is working");
    }
}
class Manager extends Employee {
    void work() {
        System.out.println("Manager is planning");
    }
}
class Developer extends Employee {
    void work() {
        System.out.println("Developer is coding");
    }
}
public class Main {
    public static void main(String[] args) {
        Employee[] staff = { new Manager(), new Developer(), new Employee() };
        for (Employee e : staff) {
            e.work();
        }
    }
}`,
      output: 'Manager is planning\nDeveloper is coding\nEmployee is working'
    },
    {
      title: 'Abstract Employee.calculateSalary() → FullTime / PartTime', short: 'Abstract method + polymorphism',
      prompt: '<p>Abstract Employee has abstract calculateSalary(). FullTimeEmployee and PartTimeEmployee implement it. Call it on both through the parent type.</p>',
      idea: '<p>The abstract method forces each subclass to define its own formula.</p>',
      code: code`
abstract class Employee {
    abstract double calculateSalary();
}
class FullTimeEmployee extends Employee {
    double monthly = 50000;
    double calculateSalary() {
        return monthly;
    }
}
class PartTimeEmployee extends Employee {
    int hours = 80;
    double rate = 300;
    double calculateSalary() {
        return hours * rate;
    }
}
public class Main {
    public static void main(String[] args) {
        Employee[] list = { new FullTimeEmployee(), new PartTimeEmployee() };
        for (Employee e : list) {
            System.out.println(e.calculateSalary());
        }
    }
}`,
      output: '50000.0\n24000.0'
    },
    {
      title: 'Employee.getDetails() = super.getDetails() + ID', short: 'Reuse the parent’s return value',
      prompt: '<p>Person.getDetails() returns the name. Employee overrides it to return the name and the employee ID, using <code>super.getDetails()</code> to build the result.</p>',
      idea: '<p><code>super.getDetails()</code> returns the parent’s string, which you then extend.</p>',
      code: code`
class Person {
    String name;
    Person(String name) { this.name = name; }
    String getDetails() {
        return "Name: " + name;
    }
}
class Employee extends Person {
    int id;
    Employee(String name, int id) {
        super(name);
        this.id = id;
    }
    @Override
    String getDetails() {
        return super.getDetails() + ", ID: " + id;
    }
}
public class Main {
    public static void main(String[] args) {
        Person p = new Employee("Tamim", 102);
        System.out.println(p.getDetails());
    }
}`,
      output: 'Name: Tamim, ID: 102'
    },
    {
      title: 'final start() and a final Vehicle class: observe the errors', short: 'final method / final class',
      prompt: '<p>Vehicle has a final method start(). Car tries to override it: observe the error. Also try making Vehicle final and see how inheritance is affected.</p>',
      idea: '<p>Both lines in comments are compile errors. Inheriting a final method (without overriding it) is fine.</p>',
      code: code`
class Vehicle {                          // final class Vehicle → "cannot inherit from final Vehicle"
    final void start() {
        System.out.println("Vehicle starting with a key");
    }
}
class Car extends Vehicle {
    // void start() { }                  // error: start() in Car cannot override start() in Vehicle; overridden method is final
    void drive() {
        System.out.println("Car driving");
    }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Car();
        c.start();                       // the inherited final method still works
        c.drive();
    }
}`,
      output: 'Vehicle starting with a key\nCar driving',
      tips: ['<code>final</code> method → can’t be overridden. <code>final</code> class → can’t be extended at all (String is final). <code>final</code> variable → can’t be reassigned.']
    },
    {
      title: 'Professor implements Teacher and Researcher', short: '"Multiple inheritance" through interfaces',
      prompt: '<p>Interfaces Teacher and Researcher both declare work(). Professor implements both and gives one implementation of work(). Call it.</p>',
      idea: '<p>A class can’t extend two classes, but it can implement many interfaces. Both ask for the same abstract method, so one implementation satisfies both.</p>',
      code: code`
interface Teacher {
    void work();
}
interface Researcher {
    void work();
}
class Professor implements Teacher, Researcher {
    public void work() {
        System.out.println("Professor teaches classes and does research");
    }
}
public class Main {
    public static void main(String[] args) {
        Professor p = new Professor();
        p.work();
        Teacher t = p;
        Researcher r = p;
        t.work();
        r.work();
    }
}`,
      output: 'Professor teaches classes and does research\nProfessor teaches classes and does research\nProfessor teaches classes and does research'
    },
    {
      title: 'Diamond problem: A and B both have default display()', short: 'Resolve with an override',
      prompt: '<p>Interfaces A and B both have a display() method. C implements both and resolves the conflict by implementing display().</p>',
      idea: '<p>If both interfaces provide a <b>default</b> body, Java refuses to guess, so C must override. <code>A.super.display()</code> picks one explicitly.</p>',
      code: code`
interface A {
    default void display() {
        System.out.println("Display from A");
    }
}
interface B {
    default void display() {
        System.out.println("Display from B");
    }
}
class C implements A, B {
    @Override
    public void display() {
        A.super.display();
        B.super.display();
        System.out.println("Display from C");
    }
}
public class Main {
    public static void main(String[] args) {
        new C().display();
    }
}`,
      output: 'Display from A\nDisplay from B\nDisplay from C'
    }
  ]);

  // ====================================================================== POLYMORPHISM
  set('polymorphism', 'po', [
    {
      title: 'Animal → Dog / Cat makeSound()', short: 'Bark and Meow',
      prompt: '<p>Animal.makeSound() prints "Some generic animal sound." Dog and Cat override it to print "Bark" and "Meow". Call it on a Dog and a Cat.</p>',
      idea: '<p>Using Animal references shows runtime polymorphism.</p>',
      code: code`
class Animal {
    void makeSound() {
        System.out.println("Some generic animal sound.");
    }
}
class Dog extends Animal {
    void makeSound() {
        System.out.println("Bark");
    }
}
class Cat extends Animal {
    void makeSound() {
        System.out.println("Meow");
    }
}
public class Main {
    public static void main(String[] args) {
        Animal a1 = new Dog();
        Animal a2 = new Cat();
        a1.makeSound();
        a2.makeSound();
    }
}`,
      output: 'Bark\nMeow'
    },
    {
      title: 'One Shape reference, assigned a Circle then a Square', short: 'Re-pointing a parent reference',
      prompt: '<p>Shape.draw() is overridden by Circle and Square. Create a Shape reference and assign it to both objects.</p>',
      idea: '<p>The same line <code>s.draw()</code> gives different results depending on what s currently points to.</p>',
      code: code`
class Shape {
    void draw() { System.out.println("Drawing a shape"); }
}
class Circle extends Shape {
    void draw() { System.out.println("Drawing a circle"); }
}
class Square extends Shape {
    void draw() { System.out.println("Drawing a square"); }
}
public class Main {
    public static void main(String[] args) {
        Shape s;
        s = new Circle();
        s.draw();
        s = new Square();
        s.draw();
    }
}`,
      output: 'Drawing a circle\nDrawing a square'
    },
    {
      title: 'Upcast a Car to Vehicle and call move()', short: 'Dynamic binding',
      prompt: '<p>Car overrides Vehicle.move(). Create a Car, upcast it to a Vehicle reference, and call move().</p>',
      idea: '<p>The reference type is Vehicle, but the call still reaches Car’s move(): decided at run time.</p>',
      code: code`
class Vehicle {
    void move() { System.out.println("Vehicle is moving"); }
}
class Car extends Vehicle {
    void move() { System.out.println("Car is driving on the road"); }
}
public class Main {
    public static void main(String[] args) {
        Car car = new Car();
        Vehicle v = car;      // upcast
        v.move();
    }
}`,
      output: 'Car is driving on the road'
    },
    {
      title: 'Employee[] holding Manager and Developer', short: 'Polymorphic array',
      prompt: '<p>Manager and Developer override Employee.work(). Put both in an Employee array and call work() on each.</p>',
      idea: '<p>Adding a new Employee subclass later needs no change to the loop. That is the extensibility benefit.</p>',
      code: code`
class Employee {
    void work() { System.out.println("Employee working"); }
}
class Manager extends Employee {
    void work() { System.out.println("Manager managing the team"); }
}
class Developer extends Employee {
    void work() { System.out.println("Developer writing code"); }
}
public class Main {
    public static void main(String[] args) {
        Employee[] team = new Employee[3];
        team[0] = new Manager();
        team[1] = new Developer();
        team[2] = new Developer();
        for (int i = 0; i < team.length; i++) {
            team[i].work();
        }
    }
}`,
      output: 'Manager managing the team\nDeveloper writing code\nDeveloper writing code'
    },
    {
      title: 'Playable interface: Guitar and Piano', short: 'Polymorphism through an interface',
      prompt: '<p>Interface Playable has play(). Guitar and Piano implement it differently. Call play() on both.</p>',
      idea: '<p>An interface type works exactly like a parent class type for polymorphism.</p>',
      code: code`
interface Playable {
    void play();
}
class Guitar implements Playable {
    public void play() { System.out.println("Strumming the guitar"); }
}
class Piano implements Playable {
    public void play() { System.out.println("Playing the piano keys"); }
}
public class Main {
    public static void main(String[] args) {
        Playable[] band = { new Guitar(), new Piano() };
        for (Playable p : band) p.play();
    }
}`,
      output: 'Strumming the guitar\nPlaying the piano keys'
    },
    {
      title: 'Calculator overloads + ScientificCalculator override', short: 'Overloading and overriding together',
      prompt: '<p>Calculator has two overloaded add() methods (int and double). ScientificCalculator overrides add to do something different. Demonstrate both.</p>',
      idea: '<p>Overloading picks the method by <b>argument types</b> (compile time). Overriding picks it by <b>object type</b> (run time). Here only add(int, int) is overridden.</p>',
      code: code`
class Calculator {
    int add(int a, int b) {
        return a + b;
    }
    double add(double a, double b) {
        return a + b;
    }
}
class ScientificCalculator extends Calculator {
    @Override
    int add(int a, int b) {
        System.out.print("[scientific] ");
        return Math.abs(a) + Math.abs(b);
    }
}
public class Main {
    public static void main(String[] args) {
        Calculator c = new Calculator();
        Calculator s = new ScientificCalculator();
        System.out.println(c.add(2, -3));
        System.out.println(c.add(2.5, 1.5));
        System.out.println(s.add(2, -3));
        System.out.println(s.add(2.5, 1.5));
    }
}`,
      output: '-1\n4.0\n[scientific] 5\n4.0'
    },
    {
      title: 'Abstract Animal.eat(): Lion and Elephant', short: 'Runtime polymorphism with abstract',
      prompt: '<p>Abstract Animal has abstract eat(). Lion and Elephant implement it differently. Call eat() on both.</p>',
      idea: '<p>The parent can’t be instantiated; it only defines the contract.</p>',
      code: code`
abstract class Animal {
    abstract void eat();
}
class Lion extends Animal {
    void eat() { System.out.println("Lion eats meat"); }
}
class Elephant extends Animal {
    void eat() { System.out.println("Elephant eats plants"); }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Lion();
        a.eat();
        a = new Elephant();
        a.eat();
    }
}`,
      output: 'Lion eats meat\nElephant eats plants'
    },
    {
      title: 'Person reference → Teacher, then Student', short: 'getDetails() override',
      prompt: '<p>Teacher and Student override Person.getDetails(). Use a Person reference for both.</p>',
      idea: '<p>Returned strings come from the actual object’s override.</p>',
      code: code`
class Person {
    String getDetails() { return "I am a person"; }
}
class Teacher extends Person {
    String getDetails() { return "I am a teacher"; }
}
class Student extends Person {
    String getDetails() { return "I am a student"; }
}
public class Main {
    public static void main(String[] args) {
        Person p = new Teacher();
        System.out.println(p.getDetails());
        p = new Student();
        System.out.println(p.getDetails());
    }
}`,
      output: 'I am a teacher\nI am a student'
    },
    {
      title: 'Device → Phone → SmartPhone start()', short: 'Multilevel overriding',
      prompt: '<p>Device.start(); Phone extends Device and overrides start(); SmartPhone extends Phone and overrides start(). Call start() on all three.</p>',
      idea: '<p>The most specific override in the object’s class wins.</p>',
      code: code`
class Device {
    void start() { System.out.println("Device starting"); }
}
class Phone extends Device {
    void start() { System.out.println("Phone booting"); }
}
class SmartPhone extends Phone {
    void start() { System.out.println("SmartPhone booting Android"); }
}
public class Main {
    public static void main(String[] args) {
        Device[] devices = { new Device(), new Phone(), new SmartPhone() };
        for (Device d : devices) d.start();
    }
}`,
      output: 'Device starting\nPhone booting\nSmartPhone booting Android'
    },
    {
      title: 'Printer[]: LaserPrinter and InkjetPrinter', short: 'Interface array',
      prompt: '<p>Interface Printer with print(); LaserPrinter and InkjetPrinter implement it. Create an array of Printer references and call print() on each.</p>',
      idea: '<p>You can declare an array of an interface type, even though you can’t create an interface object.</p>',
      code: code`
interface Printer {
    void print();
}
class LaserPrinter implements Printer {
    public void print() { System.out.println("Laser printing: fast and sharp"); }
}
class InkjetPrinter implements Printer {
    public void print() { System.out.println("Inkjet printing: colourful"); }
}
public class Main {
    public static void main(String[] args) {
        Printer[] printers = { new LaserPrinter(), new InkjetPrinter() };
        for (Printer p : printers) p.print();
    }
}`,
      output: 'Laser printing: fast and sharp\nInkjet printing: colourful'
    },
    {
      title: 'Abstract Shape.area() + interface Drawable: Rectangle, Circle', short: 'Two reference types for one object',
      prompt: '<p>Abstract Shape with area(); interface Drawable with draw(). Rectangle and Circle extend Shape and implement Drawable. Use both Shape and Drawable references.</p>',
      idea: '<p>Each reference type only “sees” its own methods: a Shape reference can call area(), a Drawable reference can call draw().</p>',
      code: code`
abstract class Shape {
    abstract double area();
}
interface Drawable {
    void draw();
}
class Rectangle extends Shape implements Drawable {
    double w = 4, h = 5;
    double area() { return w * h; }
    public void draw() { System.out.println("Drawing a rectangle"); }
}
class Circle extends Shape implements Drawable {
    double r = 1;
    double area() { return Math.PI * r * r; }
    public void draw() { System.out.println("Drawing a circle"); }
}
public class Main {
    public static void main(String[] args) {
        Shape s = new Rectangle();
        Drawable d = new Circle();
        System.out.println(s.area());
        d.draw();
        ((Drawable) s).draw();
        System.out.println(((Shape) d).area());
    }
}`,
      output: '20.0\nDrawing a circle\nDrawing a rectangle\n3.141592653589793'
    },
    {
      title: 'Person / Employee overloaded constructors', short: 'Constructor overloading + super(...)',
      prompt: '<p>Person has overloaded constructors (no parameters; a String). Employee inherits Person and overloads its constructors as well. Create Employees with both.</p>',
      idea: '<p>Each Employee constructor picks which Person constructor to chain to.</p>',
      code: code`
class Person {
    String name;
    Person() {
        this("Unknown");
    }
    Person(String name) {
        this.name = name;
    }
}
class Employee extends Person {
    double salary;
    Employee() {
        super();
        salary = 0;
    }
    Employee(String name, double salary) {
        super(name);
        this.salary = salary;
    }
    void show() {
        System.out.println(name + " earns " + salary);
    }
}
public class Main {
    public static void main(String[] args) {
        Person p1 = new Employee();
        Person p2 = new Employee("Nadia", 55000);
        ((Employee) p1).show();
        ((Employee) p2).show();
    }
}`,
      output: 'Unknown earns 0.0\nNadia earns 55000.0'
    },
    {
      title: 'Payment reference: CreditCardPayment, PayPalPayment', short: 'Strategy-style polymorphism',
      prompt: '<p>Payment.processPayment() is overridden by CreditCardPayment and PayPalPayment. Use one Payment reference for both.</p>',
      idea: '<p>The code that processes payments doesn’t need to know which kind it has.</p>',
      code: code`
class Payment {
    void processPayment(double amount) {
        System.out.println("Processing payment of " + amount);
    }
}
class CreditCardPayment extends Payment {
    void processPayment(double amount) {
        System.out.println("Charging " + amount + " to credit card");
    }
}
class PayPalPayment extends Payment {
    void processPayment(double amount) {
        System.out.println("Sending " + amount + " via PayPal");
    }
}
public class Main {
    public static void main(String[] args) {
        Payment p = new CreditCardPayment();
        p.processPayment(1500);
        p = new PayPalPayment();
        p.processPayment(800);
    }
}`,
      output: 'Charging 1500.0 to credit card\nSending 800.0 via PayPal'
    }
  ]);

  // ====================================================================== ABSTRACT CLASS
  set('abstract', 'ab', [
    {
      title: 'Abstract Animal.sound(): Dog and Cat', short: 'The simplest abstract class',
      prompt: '<p>Abstract class Animal with abstract sound(). Dog and Cat extend Animal and implement sound(). Call it on objects of both.</p>',
      idea: '<p><code>new Animal()</code> would not compile; only concrete subclasses can be created.</p>',
      code: code`
abstract class Animal {
    abstract void sound();
}
class Dog extends Animal {
    void sound() { System.out.println("Woof"); }
}
class Cat extends Animal {
    void sound() { System.out.println("Meow"); }
}
public class Main {
    public static void main(String[] args) {
        new Dog().sound();
        new Cat().sound();
    }
}`,
      output: 'Woof\nMeow'
    },
    {
      title: 'Abstract area() + concrete description()', short: 'Mixing abstract and concrete methods',
      prompt: '<p>Abstract Shape has abstract area() and a concrete description() printing "This is a shape". Circle and Rectangle implement area(). Call both methods on both objects.</p>',
      idea: '<p>Concrete methods are inherited normally; only area() must be written by each subclass.</p>',
      code: code`
abstract class Shape {
    abstract double area();
    void description() {
        System.out.println("This is a shape");
    }
}
class Circle extends Shape {
    double r;
    Circle(double r) { this.r = r; }
    double area() { return Math.PI * r * r; }
}
class Rectangle extends Shape {
    double w, h;
    Rectangle(double w, double h) { this.w = w; this.h = h; }
    double area() { return w * h; }
}
public class Main {
    public static void main(String[] args) {
        Shape c = new Circle(2);
        Shape r = new Rectangle(3, 4);
        c.description();
        System.out.printf("Circle area: %.2f%n", c.area());
        r.description();
        System.out.println("Rectangle area: " + r.area());
    }
}`,
      output: 'This is a shape\nCircle area: 12.57\nThis is a shape\nRectangle area: 12.0'
    },
    {
      title: 'Abstract Vehicle with a constructor: Car and Bike', short: 'Abstract classes CAN have constructors',
      prompt: '<p>Abstract Vehicle has a constructor taking a String type. Car and Bike call it and provide their own getFuelType(). Demonstrate the abstract class’s constructor.</p>',
      idea: '<p>You can’t write <code>new Vehicle(...)</code>, but its constructor still runs as part of every Car/Bike creation through <code>super(...)</code>.</p>',
      code: code`
abstract class Vehicle {
    String type;
    Vehicle(String type) {
        this.type = type;
        System.out.println("Vehicle constructor: " + type);
    }
    abstract String getFuelType();
}
class Car extends Vehicle {
    Car() { super("Car"); }
    String getFuelType() { return "Petrol"; }
}
class Bike extends Vehicle {
    Bike() { super("Bike"); }
    String getFuelType() { return "Octane"; }
}
public class Main {
    public static void main(String[] args) {
        Vehicle[] list = { new Car(), new Bike() };
        for (Vehicle v : list) System.out.println(v.type + " uses " + v.getFuelType());
    }
}`,
      output: 'Vehicle constructor: Car\nVehicle constructor: Bike\nCar uses Petrol\nBike uses Octane'
    },
    {
      title: 'Abstract getSalary(): FullTime / PartTime employees', short: 'Abstract method returning a value',
      prompt: '<p>Abstract Employee with abstract getSalary() returning double. FullTimeEmployee and PartTimeEmployee implement it. Display both salaries.</p>',
      idea: '<p>The fields that differ (monthly vs hourly) live in the subclasses.</p>',
      code: code`
abstract class Employee {
    String name;
    Employee(String name) { this.name = name; }
    abstract double getSalary();
}
class FullTimeEmployee extends Employee {
    double monthlySalary;
    FullTimeEmployee(String name, double monthlySalary) {
        super(name);
        this.monthlySalary = monthlySalary;
    }
    double getSalary() { return monthlySalary; }
}
class PartTimeEmployee extends Employee {
    int hours;
    double hourlyRate;
    PartTimeEmployee(String name, int hours, double hourlyRate) {
        super(name);
        this.hours = hours;
        this.hourlyRate = hourlyRate;
    }
    double getSalary() { return hours * hourlyRate; }
}
public class Main {
    public static void main(String[] args) {
        Employee a = new FullTimeEmployee("Nadia", 60000);
        Employee b = new PartTimeEmployee("Rafi", 60, 350);
        System.out.println(a.name + ": " + a.getSalary());
        System.out.println(b.name + ": " + b.getSalary());
    }
}`,
      output: 'Nadia: 60000.0\nRafi: 21000.0'
    },
    {
      title: 'Instrument[]: Piano and Guitar play()', short: 'Array of an abstract type',
      prompt: '<p>Abstract Instrument with abstract play(). Piano and Guitar implement it. Create an Instrument array with both and call play() on each.</p>',
      idea: '<p><code>new Instrument[2]</code> creates an array of references, which is allowed. It creates no Instrument objects.</p>',
      code: code`
abstract class Instrument {
    abstract void play();
}
class Piano extends Instrument {
    void play() { System.out.println("Piano: plink plonk"); }
}
class Guitar extends Instrument {
    void play() { System.out.println("Guitar: strum strum"); }
}
public class Main {
    public static void main(String[] args) {
        Instrument[] band = new Instrument[2];
        band[0] = new Piano();
        band[1] = new Guitar();
        for (Instrument i : band) i.play();
    }
}`,
      output: 'Piano: plink plonk\nGuitar: strum strum'
    },
    {
      title: 'Appliance: abstract turnOn() + concrete powerInfo()', short: 'Shared info, specific behaviour',
      prompt: '<p>Abstract Appliance with abstract turnOn() and concrete powerInfo() printing "This appliance uses electricity." WashingMachine and Microwave implement turnOn(). Call both methods.</p>',
      idea: '<p>Shared code once in the parent; required behaviour per child.</p>',
      code: code`
abstract class Appliance {
    abstract void turnOn();
    void powerInfo() {
        System.out.println("This appliance uses electricity.");
    }
}
class WashingMachine extends Appliance {
    void turnOn() { System.out.println("Washing machine is spinning"); }
}
class Microwave extends Appliance {
    void turnOn() { System.out.println("Microwave is heating"); }
}
public class Main {
    public static void main(String[] args) {
        Appliance[] list = { new WashingMachine(), new Microwave() };
        for (Appliance a : list) {
            a.turnOn();
            a.powerInfo();
        }
    }
}`,
      output: 'Washing machine is spinning\nThis appliance uses electricity.\nMicrowave is heating\nThis appliance uses electricity.'
    },
    {
      title: 'Person: abstract getDetails() + overridable sayHello()', short: 'Implement AND override',
      prompt: '<p>Abstract Person with abstract getDetails() and concrete sayHello() printing "Hello!". Teacher and Student implement getDetails() and override sayHello() with custom greetings.</p>',
      idea: '<p>Abstract methods <b>must</b> be implemented; concrete ones <b>may</b> be overridden.</p>',
      code: code`
abstract class Person {
    String name;
    Person(String name) { this.name = name; }
    abstract String getDetails();
    void sayHello() {
        System.out.println("Hello!");
    }
}
class Teacher extends Person {
    Teacher(String name) { super(name); }
    String getDetails() { return "Teacher " + name; }
    void sayHello() { System.out.println("Good morning, class!"); }
}
class Student extends Person {
    Student(String name) { super(name); }
    String getDetails() { return "Student " + name; }
    void sayHello() { System.out.println("Hi, sir!"); }
}
public class Main {
    public static void main(String[] args) {
        Person[] people = { new Teacher("Ms. Rina"), new Student("Ayan") };
        for (Person p : people) {
            System.out.println(p.getDetails());
            p.sayHello();
        }
    }
}`,
      output: 'Teacher Ms. Rina\nGood morning, class!\nStudent Ayan\nHi, sir!'
    },
    {
      title: 'Circle extends abstract Shape and implements Drawable', short: 'Abstract class + interface in one class',
      prompt: '<p>Abstract Shape with abstract area(); interface Drawable with draw(). Circle extends Shape and implements Drawable.</p>',
      idea: '<p><code>class Circle extends Shape implements Drawable</code>: <code>extends</code> comes before <code>implements</code>.</p>',
      code: code`
abstract class Shape {
    abstract double area();
}
interface Drawable {
    void draw();
}
class Circle extends Shape implements Drawable {
    double r;
    Circle(double r) { this.r = r; }
    double area() { return Math.PI * r * r; }
    public void draw() { System.out.println("Drawing a circle of radius " + r); }
}
public class Main {
    public static void main(String[] args) {
        Circle c = new Circle(3);
        c.draw();
        System.out.printf("Area: %.2f%n", c.area());
    }
}`,
      output: 'Drawing a circle of radius 3.0\nArea: 28.27'
    },
    {
      title: 'Abstract Machine(int id): Computer and Printer via super()', short: 'Constructor chaining with abstract parent',
      prompt: '<p>Abstract Machine has a constructor taking an int id. Computer and Printer use it via super() and override start(). Demonstrate constructor chaining.</p>',
      idea: '<p>The prints show Machine’s constructor runs first for each object.</p>',
      code: code`
abstract class Machine {
    int id;
    Machine(int id) {
        this.id = id;
        System.out.println("Machine #" + id + " created");
    }
    abstract void start();
}
class Computer extends Machine {
    Computer(int id) {
        super(id);
        System.out.println("Computer ready");
    }
    void start() { System.out.println("Computer #" + id + " booting"); }
}
class Printer extends Machine {
    Printer(int id) {
        super(id);
        System.out.println("Printer ready");
    }
    void start() { System.out.println("Printer #" + id + " warming up"); }
}
public class Main {
    public static void main(String[] args) {
        Machine m1 = new Computer(1);
        Machine m2 = new Printer(2);
        m1.start();
        m2.start();
    }
}`,
      output: 'Machine #1 created\nComputer ready\nMachine #2 created\nPrinter ready\nComputer #1 booting\nPrinter #2 warming up'
    },
    {
      title: 'Device: final deviceInfo() + abstract functionality()', short: 'final + abstract in one class',
      prompt: '<p>Abstract Device with a final method deviceInfo() printing "This is a device." and an abstract functionality(). Phone and Tablet implement functionality(). Call both.</p>',
      idea: '<p>An abstract class can lock some behaviour (final) while leaving other parts open (abstract). Note that a single <i>method</i> can’t be both final and abstract.</p>',
      code: code`
abstract class Device {
    final void deviceInfo() {
        System.out.println("This is a device.");
    }
    abstract void functionality();
}
class Phone extends Device {
    void functionality() { System.out.println("Phone: make calls"); }
}
class Tablet extends Device {
    void functionality() { System.out.println("Tablet: read and draw"); }
}
public class Main {
    public static void main(String[] args) {
        Device[] list = { new Phone(), new Tablet() };
        for (Device d : list) {
            d.deviceInfo();
            d.functionality();
        }
    }
}`,
      output: 'This is a device.\nPhone: make calls\nThis is a device.\nTablet: read and draw'
    },
    {
      title: 'LivingBeing → abstract Animal → Bird', short: 'Chain of abstract classes',
      prompt: '<p>Abstract LivingBeing with abstract breathe(). Abstract Animal extends it and adds abstract move(). Bird implements both.</p>',
      idea: '<p>An abstract child doesn’t have to implement the parent’s abstract methods. The first <b>concrete</b> class must implement all of them.</p>',
      code: code`
abstract class LivingBeing {
    abstract void breathe();
}
abstract class Animal extends LivingBeing {
    abstract void move();
}
class Bird extends Animal {
    void breathe() { System.out.println("Bird breathes with lungs and air sacs"); }
    void move() { System.out.println("Bird flies"); }
}
public class Main {
    public static void main(String[] args) {
        LivingBeing b = new Bird();
        b.breathe();
        ((Animal) b).move();
    }
}`,
      output: 'Bird breathes with lungs and air sacs\nBird flies'
    },
    {
      title: 'Abstract BankAccount.calculateInterest(): Savings / Current', short: 'Polymorphic call through the abstract type',
      prompt: '<p>Abstract BankAccount with abstract calculateInterest(). SavingsAccount and CurrentAccount implement it differently. Use a BankAccount reference for both.</p>',
      idea: '<p>Shared field (balance) in the parent; the formula differs per account type.</p>',
      code: code`
abstract class BankAccount {
    double balance;
    BankAccount(double balance) { this.balance = balance; }
    abstract double calculateInterest();
}
class SavingsAccount extends BankAccount {
    SavingsAccount(double balance) { super(balance); }
    double calculateInterest() { return balance * 0.05; }
}
class CurrentAccount extends BankAccount {
    CurrentAccount(double balance) { super(balance); }
    double calculateInterest() { return balance * 0.01; }
}
public class Main {
    public static void main(String[] args) {
        BankAccount acc = new SavingsAccount(100000);
        System.out.println("Savings interest: " + acc.calculateInterest());
        acc = new CurrentAccount(100000);
        System.out.println("Current interest: " + acc.calculateInterest());
    }
}`,
      output: 'Savings interest: 5000.0\nCurrent interest: 1000.0'
    }
  ]);

  // ====================================================================== INTERFACE
  set('interface', 'if', [
    {
      title: 'Animal interface: Dog and Cat sound()', short: 'implements',
      prompt: '<p>Interface Animal with sound(). Dog and Cat implement it. Call sound() on both.</p>',
      idea: '<p>Interface methods are implicitly <code>public abstract</code>, so the implementations must be <code>public</code>.</p>',
      code: code`
interface Animal {
    void sound();
}
class Dog implements Animal {
    public void sound() { System.out.println("Dog: Woof"); }
}
class Cat implements Animal {
    public void sound() { System.out.println("Cat: Meow"); }
}
public class Main {
    public static void main(String[] args) {
        new Dog().sound();
        new Cat().sound();
    }
}`,
      output: 'Dog: Woof\nCat: Meow',
      tips: ['Writing <code>void sound()</code> without <code>public</code> in the class is a compile error: “attempting to assign weaker access privileges”.']
    },
    {
      title: 'Shape interface: Circle and Rectangle draw()', short: 'Two implementations',
      prompt: '<p>Interface Shape with draw(); Circle and Rectangle implement it. Call draw() on both.</p>',
      idea: '<p>Same contract, different code.</p>',
      code: code`
interface Shape {
    void draw();
}
class Circle implements Shape {
    public void draw() { System.out.println("Drawing Circle"); }
}
class Rectangle implements Shape {
    public void draw() { System.out.println("Drawing Rectangle"); }
}
public class Main {
    public static void main(String[] args) {
        Shape s1 = new Circle();
        Shape s2 = new Rectangle();
        s1.draw();
        s2.draw();
    }
}`,
      output: 'Drawing Circle\nDrawing Rectangle'
    },
    {
      title: 'MathConstants.PI used by Circle', short: 'Interface constants',
      prompt: '<p>Interface MathConstants with a constant PI = 3.14. Circle implements it and computes its area with PI.</p>',
      idea: '<p>Interface fields are automatically <code>public static final</code>: constants shared by every implementing class.</p>',
      code: code`
interface MathConstants {
    double PI = 3.14;            // public static final
}
class Circle implements MathConstants {
    double radius;
    Circle(double radius) { this.radius = radius; }
    double area() {
        return PI * radius * radius;
    }
}
public class Main {
    public static void main(String[] args) {
        Circle c = new Circle(10);
        System.out.println("Area: " + c.area());
        System.out.println("PI from interface: " + MathConstants.PI);
    }
}`,
      output: 'Area: 314.0\nPI from interface: 3.14',
      tips: ['<code>PI = 3.1416;</code> inside Circle would be a compile error: interface constants are final.']
    },
    {
      title: 'Printer: default connect() + LaserPrinter print()', short: 'default methods (Java 8+)',
      prompt: '<p>Interface Printer with a default method connect() printing "Printer connected". LaserPrinter implements Printer and provides print(). Use the default method in main.</p>',
      idea: '<p>A <code>default</code> method has a body in the interface and is inherited by implementing classes (they may override it).</p>',
      code: code`
interface Printer {
    void print();
    default void connect() {
        System.out.println("Printer connected");
    }
}
class LaserPrinter implements Printer {
    public void print() { System.out.println("Laser printing document"); }
}
public class Main {
    public static void main(String[] args) {
        Printer p = new LaserPrinter();
        p.connect();
        p.print();
    }
}`,
      output: 'Printer connected\nLaser printing document'
    },
    {
      title: 'Vehicle: abstract start() + default service()', short: 'abstract and default together',
      prompt: '<p>Interface Vehicle with abstract start() and a default service() printing "Service required". Car implements start(). Call both.</p>',
      idea: '<p>Car must implement start() but gets service() for free.</p>',
      code: code`
interface Vehicle {
    void start();
    default void service() {
        System.out.println("Service required");
    }
}
class Car implements Vehicle {
    public void start() { System.out.println("Car engine started"); }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Car();
        c.start();
        c.service();
    }
}`,
      output: 'Car engine started\nService required'
    },
    {
      title: 'MediaPlayer implements Playable and Recordable', short: 'Multiple interfaces',
      prompt: '<p>Interfaces Playable (play()) and Recordable (record()). MediaPlayer implements both.</p>',
      idea: '<p>Separate interfaces with a comma: <code>implements Playable, Recordable</code>.</p>',
      code: code`
interface Playable {
    void play();
}
interface Recordable {
    void record();
}
class MediaPlayer implements Playable, Recordable {
    public void play() { System.out.println("Playing audio"); }
    public void record() { System.out.println("Recording audio"); }
}
public class Main {
    public static void main(String[] args) {
        MediaPlayer m = new MediaPlayer();
        m.record();
        m.play();
    }
}`,
      output: 'Recording audio\nPlaying audio'
    },
    {
      title: 'Pet extends Animal (interface inheritance): Dog', short: 'interface extends interface',
      prompt: '<p>Interface Animal with eat(); interface Pet extends Animal and adds play(). Dog implements Pet and provides both.</p>',
      idea: '<p>An interface <b>extends</b> another interface; a class <b>implements</b> an interface. Implementing Pet means implementing Animal’s methods too.</p>',
      code: code`
interface Animal {
    void eat();
}
interface Pet extends Animal {
    void play();
}
class Dog implements Pet {
    public void eat() { System.out.println("Dog eats kibble"); }
    public void play() { System.out.println("Dog plays fetch"); }
}
public class Main {
    public static void main(String[] args) {
        Pet p = new Dog();
        p.eat();
        p.play();
        Animal a = p;
        a.eat();
    }
}`,
      output: 'Dog eats kibble\nDog plays fetch\nDog eats kibble'
    },
    {
      title: 'Calculator.add() as a static interface method', short: 'static methods in interfaces',
      prompt: '<p>Interface Calculator with a static method add(int a, int b). Call it from main without creating any object.</p>',
      idea: '<p>Static interface methods are called on the interface name: <code>Calculator.add(…)</code>. They are not inherited by implementing classes.</p>',
      code: code`
interface Calculator {
    static int add(int a, int b) {
        return a + b;
    }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(Calculator.add(7, 8));
    }
}`,
      output: '15'
    },
    {
      title: 'Payment interface: CreditCard and PayPal', short: 'Polymorphism via interface',
      prompt: '<p>Interface Payment with processPayment(). CreditCardPayment and PayPalPayment implement it. Use one Payment reference for both.</p>',
      idea: '<p>The reference type is the interface; the object decides what runs.</p>',
      code: code`
interface Payment {
    void processPayment(double amount);
}
class CreditCardPayment implements Payment {
    public void processPayment(double amount) {
        System.out.println("Paid " + amount + " by credit card");
    }
}
class PayPalPayment implements Payment {
    public void processPayment(double amount) {
        System.out.println("Paid " + amount + " with PayPal");
    }
}
public class Main {
    public static void main(String[] args) {
        Payment p = new CreditCardPayment();
        p.processPayment(2500);
        p = new PayPalPayment();
        p.processPayment(990.5);
    }
}`,
      output: 'Paid 2500.0 by credit card\nPaid 990.5 with PayPal'
    },
    {
      title: 'AllInOnePrinter implements Printer and Scanner (same connect())', short: 'Same abstract method in two interfaces',
      prompt: '<p>Interfaces Printer and Scanner both declare connect(). AllInOnePrinter implements both with a single connect().</p>',
      idea: '<p>Two <b>abstract</b> methods with the same signature don’t conflict; one implementation satisfies both. Only two <b>default</b> bodies would clash.</p>',
      code: code`
interface Printer {
    void connect();
}
interface Scanner {
    void connect();
}
class AllInOnePrinter implements Printer, Scanner {
    public void connect() {
        System.out.println("All-in-one connected once for printing and scanning");
    }
}
public class Main {
    public static void main(String[] args) {
        AllInOnePrinter device = new AllInOnePrinter();
        Printer p = device;
        Scanner s = device;
        p.connect();
        s.connect();
    }
}`,
      output: 'All-in-one connected once for printing and scanning\nAll-in-one connected once for printing and scanning'
    },
    {
      title: 'InterfaceA / InterfaceB default show(): ClassC overrides', short: 'Default-method conflict',
      prompt: '<p>InterfaceA and InterfaceB both have a default show(). ClassC implements both and overrides show() to resolve the conflict.</p>',
      idea: '<p>Without the override, <code>class ClassC implements InterfaceA, InterfaceB</code> doesn’t compile (“inherits unrelated defaults”).</p>',
      code: code`
interface InterfaceA {
    default void show() {
        System.out.println("Show from A");
    }
}
interface InterfaceB {
    default void show() {
        System.out.println("Show from B");
    }
}
class ClassC implements InterfaceA, InterfaceB {
    @Override
    public void show() {
        InterfaceB.super.show();
        System.out.println("ClassC decided to use B's version");
    }
}
public class Main {
    public static void main(String[] args) {
        new ClassC().show();
    }
}`,
      output: "Show from B\nClassC decided to use B's version"
    },
    {
      title: 'operateAppliance(Appliance a): WashingMachine / AirConditioner', short: 'Interface as a parameter type',
      prompt: '<p>Interface Appliance with start(); WashingMachine and AirConditioner implement it. Write operateAppliance(Appliance a) that calls start(), and pass both kinds of object.</p>',
      idea: '<p>One method accepts any present or future Appliance.</p>',
      code: code`
interface Appliance {
    void start();
}
class WashingMachine implements Appliance {
    public void start() { System.out.println("Washing machine started"); }
}
class AirConditioner implements Appliance {
    public void start() { System.out.println("Air conditioner cooling"); }
}
public class Main {
    static void operateAppliance(Appliance a) {
        a.start();
    }
    public static void main(String[] args) {
        operateAppliance(new WashingMachine());
        operateAppliance(new AirConditioner());
    }
}`,
      output: 'Washing machine started\nAir conditioner cooling'
    }
  ]);
})();

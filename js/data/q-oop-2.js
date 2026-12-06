// Inheritance & Polymorphism (incl. abstract classes and interfaces): write-code, fix and theory questions.
(function () {
  const { Q, code } = OOP;
  const O = q => Q(Object.assign({ topic: 'oop' }, q));

  // ============================================================ INHERITANCE & SUPER
  O({
    id: '261-q2', paper: '261', qno: '2', marks: 7, sub: ['inheritance', 'overriding'], type: 'code',
    title: 'Animal / Dog: infer the fields, constructor and getInfo()',
    prompt: '<p>Complete Animal (declare the variables, implement the constructor and the method used by Dog) and override the right method in Dog, so Main prints the output.</p>',
    given: code`
class Animal {
    // TODO: Declare necessary variables
    // TODO: Implement constructor
    void makeSound() {
        System.out.println("Animal makes a sound");
    }
    // TODO: Implement method
}
class Dog extends Animal {
    Dog(String name, int age) {
        super(name, age);
    }
    // TODO: Override method
    void showDetails() {
        System.out.println(super.getInfo());
        System.out.println("This is a dog.");
    }
}
public class Main {
    public static void main(String[] args) {
        Dog d = new Dog("Buddy", 3);
        d.makeSound();
        d.showDetails();
    }
}`,
    givenOut: 'Buddy barks\nName: Buddy, Age: 3\nThis is a dog.',
    run: code`
class Animal {
    String name;
    int age;
    Animal(String name, int age) {
        this.name = name;
        this.age = age;
    }
    void makeSound() {
        System.out.println("Animal makes a sound");
    }
    String getInfo() {
        return "Name: " + name + ", Age: " + age;
    }
}
class Dog extends Animal {
    Dog(String name, int age) {
        super(name, age);
    }
    @Override
    void makeSound() {
        System.out.println(name + " barks");
    }
    void showDetails() {
        System.out.println(super.getInfo());
        System.out.println("This is a dog.");
    }
}
public class Main {
    public static void main(String[] args) {
        Dog d = new Dog("Buddy", 3);
        d.makeSound();
        d.showDetails();
    }
}`,
    answer: {
      code: code`
class Animal {
    String name;                 // default/protected so Dog can read it
    int age;

    Animal(String name, int age) {          // needed by super(name, age)
        this.name = name;
        this.age = age;
    }
    void makeSound() {
        System.out.println("Animal makes a sound");
    }
    String getInfo() {                       // used as super.getInfo() → returns a String
        return "Name: " + name + ", Age: " + age;
    }
}
// in Dog:
@Override
void makeSound() {
    System.out.println(name + " barks");
}`,
      output: 'Buddy barks\nName: Buddy, Age: 3\nThis is a dog.',
      html: '<p>Infer from usage: <code>super(name, age)</code> → Animal(String, int). <code>println(super.getInfo())</code> → getInfo() returns a String. "Buddy barks" (not "Animal makes a sound") → Dog overrides makeSound().</p>'
    },
    tips: ['“Complete the missing parts” questions: read every call in main and in the child. Each one tells you a signature you must write.']
  });

  O({
    id: '251-q2', paper: '251', qno: '2', marks: 6, sub: ['inheritance', 'overriding'], type: 'code',
    title: 'Burger → BeefBurger / VeggieBurger: prepare() reuses the base message',
    prompt: '<p>Burger has private name and size and <code>prepare()</code> printing a base message. BeefBurger and VeggieBurger add <code>flavor</code> (String) and <code>price</code> (int), and their prepare() prints the base message, then flavor and price. Don’t change the given code.</p>',
    given: code`
class Burger {
    private String name;
    private String size;
    public Burger(String name, String size) {
        this.name = name;
        this.size = size;
    }
    // always print the base message
    public void prepare() {
        System.out.println("Preparing " + name + " " + size + " burger");
    }
}
class MainBurger {
    public static void main(String[] args) {
        Burger beefBurger = new BeefBurger("Double Decker", "Large", "Spicy", 400);
        beefBurger.prepare();
        Burger veggieBurger = new VeggieBurger("Mushroom Delight", "Small", "Sweet", 300);
        veggieBurger.prepare();
    }
}`,
    givenOut: 'Preparing Double Decker Large burger\nFlavor: Spicy\nPrice: 400\nPreparing Mushroom Delight Small burger\nFlavor: Sweet\nPrice: 300',
    run: code`
class Burger {
    private String name;
    private String size;
    public Burger(String name, String size) {
        this.name = name;
        this.size = size;
    }
    public void prepare() {
        System.out.println("Preparing " + name + " " + size + " burger");
    }
}
class BeefBurger extends Burger {
    private String flavor;
    private int price;
    public BeefBurger(String name, String size, String flavor, int price) {
        super(name, size);
        this.flavor = flavor;
        this.price = price;
    }
    @Override
    public void prepare() {
        super.prepare();
        System.out.println("Flavor: " + flavor);
        System.out.println("Price: " + price);
    }
}
class VeggieBurger extends Burger {
    private String flavor;
    private int price;
    public VeggieBurger(String name, String size, String flavor, int price) {
        super(name, size);
        this.flavor = flavor;
        this.price = price;
    }
    @Override
    public void prepare() {
        super.prepare();
        System.out.println("Flavor: " + flavor);
        System.out.println("Price: " + price);
    }
}
public class MainBurger {
    public static void main(String[] args) {
        Burger beefBurger = new BeefBurger("Double Decker", "Large", "Spicy", 400);
        beefBurger.prepare();
        Burger veggieBurger = new VeggieBurger("Mushroom Delight", "Small", "Sweet", 300);
        veggieBurger.prepare();
    }
}`,
    answer: {
      code: code`
class BeefBurger extends Burger {
    private String flavor;
    private int price;

    public BeefBurger(String name, String size, String flavor, int price) {
        super(name, size);            // name/size are private in Burger → only super can set them
        this.flavor = flavor;
        this.price = price;
    }
    @Override
    public void prepare() {
        super.prepare();              // base message first
        System.out.println("Flavor: " + flavor);
        System.out.println("Price: " + price);
    }
}
// VeggieBurger is identical except for the class name.`,
      output: 'Preparing Double Decker Large burger\nFlavor: Spicy\nPrice: 400\nPreparing Mushroom Delight Small burger\nFlavor: Sweet\nPrice: 300'
    }
  });

  O({
    id: '242-q2', paper: '242', qno: '2', marks: 6, sub: ['inheritance', 'overriding'], type: 'code',
    title: 'Car extends Vehicle: invoke parent constructor + overriding honk()',
    prompt: '<p>I. Write Car’s constructor and invoke the parent constructor. II. Override honk(): print "A vehicle horn is a sound-making device." and then invoke the overridden method.</p>',
    given: code`
class Vehicle {
    protected String brand;
    public Vehicle(String brand) {
        this.brand = brand;
    }
    public void honk() {
        System.out.println("Tuut, tuut!");
    }
}
public class Car extends Vehicle {
    private String modelName;
    // Invoke parent class constructor;
    // Invoking overriding method;
    public static void main(String[] args) {
        Car myCar = new Car("Ford", "Mustang");
        myCar.honk();
        System.out.println(myCar.brand + " " + myCar.modelName);
    }
}`,
    givenOut: 'A vehicle horn is a sound-making device.\nTuut, tuut!\nFord Mustang',
    run: code`
class Vehicle {
    protected String brand;
    public Vehicle(String brand) {
        this.brand = brand;
    }
    public void honk() {
        System.out.println("Tuut, tuut!");
    }
}
public class Car extends Vehicle {
    private String modelName;
    public Car(String brand, String modelName) {
        super(brand);
        this.modelName = modelName;
    }
    @Override
    public void honk() {
        System.out.println("A vehicle horn is a sound-making device.");
        super.honk();
    }
    public static void main(String[] args) {
        Car myCar = new Car("Ford", "Mustang");
        myCar.honk();
        System.out.println(myCar.brand + " " + myCar.modelName);
    }
}`,
    answer: {
      code: code`
public Car(String brand, String modelName) {
    super(brand);                 // must be the first statement
    this.modelName = modelName;
}
@Override
public void honk() {
    System.out.println("A vehicle horn is a sound-making device.");
    super.honk();                 // the overridden (parent) version
}`,
      output: 'A vehicle horn is a sound-making device.\nTuut, tuut!\nFord Mustang',
      html: '<p><code>myCar.modelName</code> works even though it is private, because main is inside Car.</p>'
    }
  });

  O({
    id: '243-q2', paper: '243', qno: '2', marks: 6, sub: ['inheritance', 'ctor-chain', 'overriding'], type: 'fix',
    title: 'Vehicle with this(brand); this(serial); + Car honk()',
    prompt: '<p>Write Car’s constructor (invoke the parent constructor) and override honk() to print "A vehicle horn is a sound-making device." then call the overridden method. <span class="muted">The given Vehicle also contains errors. Fix them.</span></p>',
    given: code`
class Vehicle {
    protected String brand;
    protected int serial;

    public Vehicle(String brand) {
        this.brand = brand;
    }
    public Vehicle(int serial) {
        this.serial = serial;
    }
    public Vehicle(String brand. int serial) {
        this(brand);
        this(serial);
    }
    public boolean honk() {
        System.out.println("Tuut, tuut!);
        return true;
    }
}
public class Car extends Vehicle {
    private String modelName;
    // Invoke parent class constructor;
    // Invoking overriding method;
    public static void main(String[] args) {
        Car car1 = new Car("Honda", 20245, "Integra");
        car1.honk();
        System.out.println(car1.brand + " " + car1.modelName);
    }
}`,
    givenOut: 'A vehicle horn is a sound-making device.\nTuut, tuut!\nHonda Integra',
    run: code`
class Vehicle {
    protected String brand;
    protected int serial;
    public Vehicle(String brand) {
        this.brand = brand;
    }
    public Vehicle(int serial) {
        this.serial = serial;
    }
    public Vehicle(String brand, int serial) {
        this(brand);
        this.serial = serial;
    }
    public boolean honk() {
        System.out.println("Tuut, tuut!");
        return true;
    }
}
public class Car extends Vehicle {
    private String modelName;
    public Car(String brand, int serial, String modelName) {
        super(brand, serial);
        this.modelName = modelName;
    }
    @Override
    public boolean honk() {
        System.out.println("A vehicle horn is a sound-making device.");
        return super.honk();
    }
    public static void main(String[] args) {
        Car car1 = new Car("Honda", 20245, "Integra");
        car1.honk();
        System.out.println(car1.brand + " " + car1.modelName);
    }
}`,
    answer: {
      html: `<p><b>Errors in Vehicle:</b></p><ol><li><code>(String brand. int serial)</code>: a dot instead of a comma.</li>
<li><code>this(brand); this(serial);</code>: a constructor can call <b>only one</b> other constructor, and it must be the first statement. Keep <code>this(brand);</code> and replace the second with <code>this.serial = serial;</code></li>
<li><code>"Tuut, tuut!);</code>: missing closing quote.</li></ol>`,
      code: code`
public Car(String brand, int serial, String modelName) {
    super(brand, serial);
    this.modelName = modelName;
}
@Override
public boolean honk() {                     // same return type as the parent's boolean honk()
    System.out.println("A vehicle horn is a sound-making device.");
    return super.honk();
}`,
      output: 'A vehicle horn is a sound-making device.\nTuut, tuut!\nHonda Integra'
    },
    traps: ['An override must keep the <b>same return type</b>: honk() returns boolean here, so the override must too.']
  });

  O({
    id: '232-q2', paper: '232', qno: '2', marks: 5, sub: ['inheritance', 'encapsulation'], type: 'code',
    title: 'Smartphone extends ElectronicDevice: read-only IMEI',
    prompt: '<p>Create Smartphone (child of ElectronicDevice) with model, operatingSystem and IMEI (String). IMEI must not be settable from outside the class, but it must be fetchable. The constructor takes all five values and invokes the parent constructor. displayInfo() shows brand, price, model and OS, and invokes the parent’s displayInfo().</p>',
    given: code`
public class ElectronicDevice {
    String brand;
    double price;
    public ElectronicDevice(String brand, double price) {
        this.brand = brand;
        this.price = price;
    }
    public void displayInfo() {
        System.out.println("Brand: " + brand);
        System.out.println("Price: $" + price);
    }
}`,
    run: code`
class ElectronicDevice {
    String brand;
    double price;
    public ElectronicDevice(String brand, double price) {
        this.brand = brand;
        this.price = price;
    }
    public void displayInfo() {
        System.out.println("Brand: " + brand);
        System.out.println("Price: $" + price);
    }
}
class Smartphone extends ElectronicDevice {
    String model;
    String operatingSystem;
    private String IMEI;
    public Smartphone(String brand, double price, String model, String operatingSystem, String IMEI) {
        super(brand, price);
        this.model = model;
        this.operatingSystem = operatingSystem;
        this.IMEI = IMEI;
    }
    @Override
    public void displayInfo() {
        super.displayInfo();
        System.out.println("Model: " + model);
        System.out.println("OS: " + operatingSystem);
    }
    public String getIMEI() {
        return IMEI;
    }
}
public class Main {
    public static void main(String[] args) {
        Smartphone s = new Smartphone("Samsung", 799.99, "Galaxy S23", "Android", "356938035643809");
        s.displayInfo();
        System.out.println("IMEI: " + s.getIMEI());
    }
}`,
    answer: {
      code: code`
class Smartphone extends ElectronicDevice {
    String model;
    String operatingSystem;
    private String IMEI;                       // private + no setter = can't be set from outside

    public Smartphone(String brand, double price, String model, String operatingSystem, String IMEI) {
        super(brand, price);
        this.model = model;
        this.operatingSystem = operatingSystem;
        this.IMEI = IMEI;
    }
    @Override
    public void displayInfo() {
        super.displayInfo();                   // brand + price
        System.out.println("Model: " + model);
        System.out.println("OS: " + operatingSystem);
    }
    public String getIMEI() {                  // fetchable from outside
        return IMEI;
    }
}`,
      output: 'Brand: Samsung\nPrice: $799.99\nModel: Galaxy S23\nOS: Android\nIMEI: 356938035643809'
    }
  });

  O({
    id: '213-q2b', paper: '213', qno: '2(B)', marks: 3, sub: ['inheritance', 'polymorphism'], type: 'code',
    title: 'Electronics → Mobile / Laptop / Smartwatch printInfo()',
    prompt: '<p>Write the missing code so Test.main prints the four lines.</p>',
    given: code`
class Electronics {
    void printInfo() {
        System.out.println("A typical electronic device.");
    }
}
class Test {
    public static void main(String[] args) {
        Electronics elc;
        elc = new Electronics();
        elc.printInfo();
        elc = new Mobile();
        elc.printInfo();
        elc = new Laptop();
        elc.printInfo();
        elc = new Smartwatch();
        elc.printInfo();
    }
}`,
    givenOut: 'A typical electronic device.\nA mobile is a portable telephone.\nA laptop is a small, portable personal computer.\nA smartwatch is a wearable computer in the form of a watch.',
    run: code`
class Electronics {
    void printInfo() {
        System.out.println("A typical electronic device.");
    }
}
class Mobile extends Electronics {
    void printInfo() {
        System.out.println("A mobile is a portable telephone.");
    }
}
class Laptop extends Electronics {
    void printInfo() {
        System.out.println("A laptop is a small, portable personal computer.");
    }
}
class Smartwatch extends Electronics {
    void printInfo() {
        System.out.println("A smartwatch is a wearable computer in the form of a watch.");
    }
}
public class Test {
    public static void main(String[] args) {
        Electronics elc;
        elc = new Electronics();
        elc.printInfo();
        elc = new Mobile();
        elc.printInfo();
        elc = new Laptop();
        elc.printInfo();
        elc = new Smartwatch();
        elc.printInfo();
    }
}`,
    answer: {
      code: code`
class Mobile extends Electronics {
    void printInfo() { System.out.println("A mobile is a portable telephone."); }
}
class Laptop extends Electronics {
    void printInfo() { System.out.println("A laptop is a small, portable personal computer."); }
}
class Smartwatch extends Electronics {
    void printInfo() { System.out.println("A smartwatch is a wearable computer in the form of a watch."); }
}`,
      output: 'A typical electronic device.\nA mobile is a portable telephone.\nA laptop is a small, portable personal computer.\nA smartwatch is a wearable computer in the form of a watch.'
    }
  });

  O({
    id: '213-q5b', paper: '213', qno: '5(B)', marks: 3, sub: ['ctor-chain', 'overriding'], type: 'code',
    title: 'Bus extends Vehicle: constructor + display() calling the parent',
    prompt: '<p>Fill the highlighted areas: Bus(String license_no) must initialise mph, model and year (via the parent) and set license_no as the second statement; display() must call Vehicle’s display(); main creates a Bus with an appropriate constructor.</p>',
    given: code`
class Vehicle {
    double mph;
    String model;
    int year;
    Vehicle() {
        System.out.println("We are dealing " + "with a vehicle class ");
    }
    Vehicle(String model, double mph, int year) {
        this.model = model;
        this.mph = mph;
        this.year = year;
    }
    void display() {
        System.out.println(" Parent class method ");
    }
}
class Bus extends Vehicle {
    String license_no;
    Bus(String license_no) {
        // Write here
    }
    @Override
    void display() {
        // Write here
        System.out.println("Inside bus class ");
    }
}
class MainAccess {
    public static void main(String args[]) {
        // Write here
    }
}`,
    run: code`
class Vehicle {
    double mph;
    String model;
    int year;
    Vehicle() {
        System.out.println("We are dealing " + "with a vehicle class ");
    }
    Vehicle(String model, double mph, int year) {
        this.model = model;
        this.mph = mph;
        this.year = year;
    }
    void display() {
        System.out.println(" Parent class method ");
    }
}
class Bus extends Vehicle {
    String license_no;
    Bus(String license_no) {
        super("Volvo 9400", 80.5, 2020);
        this.license_no = license_no;
    }
    @Override
    void display() {
        super.display();
        System.out.println("Inside bus class ");
    }
}
public class MainAccess {
    public static void main(String args[]) {
        Bus b = new Bus("DHA-11-2345");
        b.display();
    }
}`,
    answer: {
      code: code`
Bus(String license_no) {
    super("Volvo 9400", 80.5, 2020);    // 1st statement: initialise mph, model, year
    this.license_no = license_no;        // 2nd statement
}
@Override
void display() {
    super.display();
    System.out.println("Inside bus class ");
}
// main:
Bus b = new Bus("DHA-11-2345");
b.display();`,
      output: ' Parent class method \nInside bus class ',
      html: '<p>Using the 3-arg parent constructor means "We are dealing with a vehicle class" is <b>not</b> printed. If Bus’s constructor didn’t call super(...), the no-arg Vehicle() would run and print it.</p>'
    }
  });

  O({
    id: '203-q3', paper: '203', qno: '3', marks: 8, sub: ['inheritance', 'overriding', 'encapsulation'], type: 'code',
    title: 'Child of Flower: private flowerName + printFlower(Flower a)',
    prompt: '<p>(a) Write a child class of Flower with a private <code>flowerName</code>, a constructor initialising all variables (including inherited ones), and a getter/setter for flowerName. (b) <code>void printFlower(Flower a) { a.printName(); }</code>: I. What happens if an object of your child class is passed? II. Modify the child so it prints the flower’s name.</p>',
    given: code`
public class Flower {
    private int nPetals;
    private String color;
    public Flower(int nPetals, String color) {
        this.nPetals = nPetals;
        this.color = color;
    }
    public void printName() {
        System.out.println("Flower");
    }
}`,
    run: code`
class Flower {
    private int nPetals;
    private String color;
    public Flower(int nPetals, String color) {
        this.nPetals = nPetals;
        this.color = color;
    }
    public void printName() {
        System.out.println("Flower");
    }
}
class Rose extends Flower {
    private String flowerName;
    public Rose(int nPetals, String color, String flowerName) {
        super(nPetals, color);
        this.flowerName = flowerName;
    }
    public String getFlowerName() { return flowerName; }
    public void setFlowerName(String flowerName) { this.flowerName = flowerName; }
    @Override
    public void printName() {
        System.out.println(flowerName);
    }
}
public class Main {
    static void printFlower(Flower a) {
        a.printName();
    }
    public static void main(String[] args) {
        printFlower(new Flower(5, "Yellow"));
        printFlower(new Rose(32, "Red", "Rose"));
    }
}`,
    answer: {
      code: code`
public class Rose extends Flower {
    private String flowerName;

    public Rose(int nPetals, String color, String flowerName) {
        super(nPetals, color);          // nPetals/color are private in Flower
        this.flowerName = flowerName;
    }
    public String getFlowerName() { return flowerName; }
    public void setFlowerName(String flowerName) { this.flowerName = flowerName; }

    // (b) II. override so printFlower prints the name
    @Override
    public void printName() {
        System.out.println(flowerName);
    }
}`,
      output: 'Flower\nRose',
      html: '<p><b>(b) I.</b> Before the override, a Rose IS-A Flower, so it can be passed to printFlower. It prints "<b>Flower</b>" (the inherited printName()). <b>II.</b> After overriding printName(), the same call prints the flower’s name (dynamic binding). The output shows a plain Flower, then a Rose.</p>'
    }
  });

  O({
    id: '202-q1a', paper: '202', qno: '1(A)', marks: 2, sub: ['inheritance', 'access'], type: 'fix',
    title: 'Animal (package living) / Tiger (package zoo.exotic): 4 errors',
    prompt: '<p>The code has 4 errors. Fix them (write only the changed/added lines; you can’t remove lines).</p>',
    given: code`
package living;

class Animal {
    String type;
    int age;
}

package zoo.exotic;

class Tiger extends Animal {
    String region;

    void display() {
        System.out.println("This is a " + type);
        System.out.println("It's age is " + age);
        System.out.println("It lives in " + region);
    }
}`,
    answer: {
      code: code`
package living;
public class Animal {           // 1. must be public to be used from another package
    protected String type;      // 2. default access is invisible in zoo.exotic
    protected int age;          // 3. same
}

package zoo.exotic;
import living.Animal;           // 4. import the parent class
class Tiger extends Animal { ... }`,
      html: '<p>Default (package-private) access stops at the package boundary, <b>even for subclasses</b>. <code>protected</code> is the minimum that lets a subclass in another package see the fields.</p>'
    }
  });

  O({
    id: '202-q1b', paper: '202', qno: '1(B)', marks: 3, sub: ['ctor-chain', 'overriding'], type: 'code',
    title: 'Child of Parent(private var1, var2): print "10 20" then "30"',
    prompt: '<p>Complete Child so the code prints the output. You can’t remove lines or add instance variables.</p>',
    given: code`
class Parent {
    private int var1;
    private int var2;
    public Parent(int var1, int var2) {
        this.var1 = var1;
        this.var2 = var2;
    }
    void display() {
        System.out.println(var1 + " " + var2);
    }
}
class Child extends Parent {
    int var3;
    // Your code here
    void display() {
        // Your code here
        System.out.println(var3);
    }
}
class Main {
    public static void main(String[] args) {
        Child childObj = new Child(10, 20, 30);
        childObj.display();
    }
}`,
    givenOut: '10 20\n30',
    run: code`
class Parent {
    private int var1;
    private int var2;
    public Parent(int var1, int var2) {
        this.var1 = var1;
        this.var2 = var2;
    }
    void display() {
        System.out.println(var1 + " " + var2);
    }
}
class Child extends Parent {
    int var3;
    Child(int var1, int var2, int var3) {
        super(var1, var2);
        this.var3 = var3;
    }
    void display() {
        super.display();
        System.out.println(var3);
    }
}
public class Main {
    public static void main(String[] args) {
        Child childObj = new Child(10, 20, 30);
        childObj.display();
    }
}`,
    answer: {
      code: code`
Child(int var1, int var2, int var3) {
    super(var1, var2);        // var1/var2 are private: only the parent constructor can set them
    this.var3 = var3;
}
void display() {
    super.display();          // prints "10 20"
    System.out.println(var3);
}`,
      output: '10 20\n30'
    }
  });

  O({
    id: '212-q2', paper: '212', qno: '2', marks: 4, sub: ['ctor-chain', 'overriding'], type: 'code',
    title: 'EBook extends Book: constructors + printSummary() override',
    prompt: '<p>Complete EBook (constructors and overrides as needed) without changing other classes, and write the output of main.</p>',
    given: code`
class Book {
    public int chapters;
    public int pages;
    public Book(int chapters, int pages) {
        this.chapters = chapters;
        this.pages = pages;
    }
    public void printSummary() {
        System.out.println("Chapters: " + chapters);
        System.out.println("Pages: " + pages);
    }
}
class EBook extends Book {
    public String format;
}
public class InheritanceTest {
    public static void main(String[] args) {
        EBook java = new EBook();
        int chapters = 8, pages = 500;
        EBook c = new EBook(chapters, pages, "pdf");
        Book b = java;
        b.printSummary();
        b = c;
        b.printSummary();
    }
}`,
    run: code`
class Book {
    public int chapters;
    public int pages;
    public Book(int chapters, int pages) {
        this.chapters = chapters;
        this.pages = pages;
    }
    public void printSummary() {
        System.out.println("Chapters: " + chapters);
        System.out.println("Pages: " + pages);
    }
}
class EBook extends Book {
    public String format;
    public EBook() {
        this(0, 0, "unknown");
    }
    public EBook(int chapters, int pages, String format) {
        super(chapters, pages);
        this.format = format;
    }
    @Override
    public void printSummary() {
        super.printSummary();
        System.out.println("Format: " + format);
    }
}
public class InheritanceTest {
    public static void main(String[] args) {
        EBook java = new EBook();
        int chapters = 8, pages = 500;
        EBook c = new EBook(chapters, pages, "pdf");
        Book b = java;
        b.printSummary();
        b = c;
        b.printSummary();
    }
}`,
    answer: {
      code: code`
class EBook extends Book {
    public String format;

    public EBook() {                              // needed for new EBook()
        this(0, 0, "unknown");
    }
    public EBook(int chapters, int pages, String format) {
        super(chapters, pages);                   // Book has no no-arg constructor
        this.format = format;
    }
    @Override
    public void printSummary() {
        super.printSummary();
        System.out.println("Format: " + format);
    }
}`,
      output: 'Chapters: 0\nPages: 0\nFormat: unknown\nChapters: 8\nPages: 500\nFormat: pdf',
      html: '<p>Book has only Book(int, int), so <b>both</b> EBook constructors must end up calling it (directly or through <code>this(...)</code>). <code>b.printSummary()</code> runs EBook’s override even though b is a Book reference.</p>'
    }
  });

  O({
    id: '221-q2', paper: '221', qno: '2', marks: 6, sub: ['ctor-chain', 'overriding', 'encapsulation'], type: 'code',
    title: 'Base / Override / Override2: getter-setter, copy constructor, show()',
    prompt: '<p>a. Public getter/setter for private b. b. Override: a 3-parameter constructor (first two to super, third sets c). c. Override.show() prints a + b + c. d. Override2: a constructor taking an object, passed to super. e. Override2.show() prints a + b.</p>',
    given: code`
class Base {
    public int a;
    private double b;
    Base(int a, double b) {
        this.a = a;     this.b = b;
    }
    Base(Base ob) {
        a = ob.a;       b = ob.b;
    }
    // Code for a
    void show() {
        System.out.println("Sum of variables" + "In the Base class " + a + b);
    }
}
class Override extends Base {
    int c;
    // Code for b
    // Code for c
}
class Override2 extends Base {
    Override2(int a, double b) {
        super(a, b);
    }
    // Code for d
    // Code for e
}
class MethodOverride {
    public static void main(String[] args) {
        Override obj = new Override(10, 20.5, 12);
        obj.show();
        Override2 obj2 = new Override2(6, 10);
        obj2.show();
        Override2 obj3 = new Override2(obj2);
        obj3.show();
    }
}`,
    run: code`
class Base {
    public int a;
    private double b;
    Base(int a, double b) {
        this.a = a;     this.b = b;
    }
    Base(Base ob) {
        a = ob.a;       b = ob.b;
    }
    public double getB() { return b; }
    public void setB(double b) { this.b = b; }
    void show() {
        System.out.println("Sum of variables" + "In the Base class " + a + b);
    }
}
class Override extends Base {
    int c;
    Override(int a, double b, int c) {
        super(a, b);
        this.c = c;
    }
    void show() {
        System.out.println("Sum of a, b and c: " + (a + getB() + c));
    }
}
class Override2 extends Base {
    Override2(int a, double b) {
        super(a, b);
    }
    Override2(Override2 ob) {
        super(ob);
    }
    void show() {
        System.out.println("Sum of a and b: " + (a + getB()));
    }
}
public class MethodOverride {
    public static void main(String[] args) {
        Override obj = new Override(10, 20.5, 12);
        obj.show();
        Override2 obj2 = new Override2(6, 10);
        obj2.show();
        Override2 obj3 = new Override2(obj2);
        obj3.show();
    }
}`,
    answer: {
      code: code`
// a. in Base
public double getB() { return b; }
public void setB(double b) { this.b = b; }

// b, c. in Override
Override(int a, double b, int c) {
    super(a, b);
    this.c = c;
}
void show() {
    System.out.println("Sum of a, b and c: " + (a + getB() + c));   // b is private → getter
}

// d, e. in Override2
Override2(Override2 ob) {
    super(ob);                        // Base(Base ob): an Override2 IS-A Base
}
void show() {
    System.out.println("Sum of a and b: " + (a + getB()));
}`,
      output: 'Sum of a, b and c: 42.5\nSum of a and b: 16.0\nSum of a and b: 16.0',
      html: '<p>Note the parentheses around the sum. Without them, <code>"..." + a + b</code> would concatenate (that’s exactly the bug in Base.show(), which would print "…Base class 620.5"-style text).</p>'
    }
  });

  O({
    id: '222-q2', paper: '222', qno: '2', marks: 6, sub: ['inheritance', 'polymorphism', 'ctor-chain'], type: 'code',
    title: 'Food → Fastfood (5-arg) / Homemade (4-arg) + subclass polymorphism',
    prompt: '<p>Create Fastfood and Homemade subclasses of Food. Fastfood: a five-parameter constructor using super(…) and Fastfoodreview(). Homemade: a four-parameter constructor using super(…), Homemadereview(), and an override of description(). In Foodmain, invoke Homemadereview() through a Food reference f1 and Fastfoodreview() through a Food reference f2. <span class="muted">(The diagram’s extra attributes aren’t in the text; brand/price and cook are used here.)</span></p>',
    given: code`
public class Food {
    Double calories, fat, carb;
    Food(Double calories, Double fat, Double carb) {
        this.calories = calories;
        this.fat = fat;
        this.carb = carb;
    }
    void description() {
        System.out.println("Inside Food class");
    }
}`,
    run: code`
class Food {
    Double calories, fat, carb;
    Food(Double calories, Double fat, Double carb) {
        this.calories = calories;
        this.fat = fat;
        this.carb = carb;
    }
    void description() {
        System.out.println("Inside Food class");
    }
}
class Fastfood extends Food {
    String brand;
    Double price;
    Fastfood(Double calories, Double fat, Double carb, String brand, Double price) {
        super(calories, fat, carb);
        this.brand = brand;
        this.price = price;
    }
    void Fastfoodreview() {
        System.out.println("Inside the review method of Fastfood class.");
    }
}
class Homemade extends Food {
    String cook;
    Homemade(Double calories, Double fat, Double carb, String cook) {
        super(calories, fat, carb);
        this.cook = cook;
    }
    void Homemadereview() {
        System.out.println("Inside the review method of Homemade class.");
    }
    @Override
    void description() {
        System.out.println("Inside Homemade class, cooked by " + cook);
    }
}
public class Foodmain {
    public static void main(String[] args) {
        Food f1 = new Homemade(350.0, 12.0, 40.0, "Mom");
        Food f2 = new Fastfood(800.0, 35.0, 90.0, "KFC", 450.0);
        ((Homemade) f1).Homemadereview();
        ((Fastfood) f2).Fastfoodreview();
        f1.description();
        f2.description();
    }
}`,
    answer: {
      code: code`
class Fastfood extends Food {
    String brand;
    Double price;
    Fastfood(Double calories, Double fat, Double carb, String brand, Double price) {
        super(calories, fat, carb);
        this.brand = brand;
        this.price = price;
    }
    void Fastfoodreview() {
        System.out.println("Inside the review method of Fastfood class.");
    }
}
class Homemade extends Food {
    String cook;
    Homemade(Double calories, Double fat, Double carb, String cook) {
        super(calories, fat, carb);
        this.cook = cook;
    }
    void Homemadereview() {
        System.out.println("Inside the review method of Homemade class.");
    }
    @Override
    void description() {
        System.out.println("Inside Homemade class, cooked by " + cook);
    }
}
public class Foodmain {
    public static void main(String[] args) {
        Food f1 = new Homemade(350.0, 12.0, 40.0, "Mom");      // subclass polymorphism
        Food f2 = new Fastfood(800.0, 35.0, 90.0, "KFC", 450.0);
        ((Homemade) f1).Homemadereview();                     // child-only method → cast
        ((Fastfood) f2).Fastfoodreview();
        f1.description();
        f2.description();
    }
}`,
      output: 'Inside the review method of Homemade class.\nInside the review method of Fastfood class.\nInside Homemade class, cooked by Mom\nInside Food class',
      html: '<p>The review methods exist only in the children, so calling them through a Food reference needs a downcast. <code>Double</code> (wrapper) parameters accept <code>350.0</code> through autoboxing, but not <code>350</code> (an int can’t box to Double).</p>'
    },
    traps: ['With <code>Double</code> (capital D) parameters, <code>new Homemade(350, …)</code> does <b>not</b> compile. Write 350.0.']
  });

  O({
    id: '223-q4', paper: '223', qno: '4', marks: 6, sub: ['ctor-chain', 'overriding'], type: 'code',
    title: 'Fifa / BrazilFans / ArgentinaFans: this(), super(), toString()',
    prompt: '<p>Fifa: private noOfGoals (int), venue (String); Fifa() prints " Who will be winner?"; Fifa(int, String) calls Fifa() with this() and sets both fields; toString() in the given format; getNoOfGoals(). BrazilFans / ArgentinaFans: private havingWorldCups; a 3-parameter constructor (first two to super); toString(); incrementWorldCups(). Mid.main: create both, increment the team with more goals, so that the output below is produced.</p>',
    givenOut: `Who will be winner?
Argentina will win
Who will be winner?
Brazil will win
ArgentinaFans -> [Fifa -> noofGoals: 10, venue:Qatar], havingWorldCups:2
BrazilFans -> [Fifa -> noofGoals: 7, venue:Qatar], havingWorldCups:5
ArgentinaFans -> [Fifa -> noofGoals: 10, venue:Qatar], havingWorldCups:3
BrazilFans -> [Fifa -> noofGoals: 7, venue:Qatar], havingWorldCups:5`,
    run: code`
class Fifa {
    private int noOfGoals;
    private String venue;
    public Fifa() {
        System.out.println("Who will be winner?");
    }
    public Fifa(int noOfGoals, String venue) {
        this();
        this.noOfGoals = noOfGoals;
        this.venue = venue;
    }
    public int getNoOfGoals() { return noOfGoals; }
    public String toString() {
        return "Fifa -> noofGoals: " + noOfGoals + ", venue:" + venue;
    }
}
class ArgentinaFans extends Fifa {
    private int havingWorldCups;
    public ArgentinaFans(int noOfGoals, String venue, int havingWorldCups) {
        super(noOfGoals, venue);
        this.havingWorldCups = havingWorldCups;
        System.out.println("Argentina will win");
    }
    public void incrementWorldCups() { havingWorldCups++; }
    public String toString() {
        return "ArgentinaFans -> [" + super.toString() + "], havingWorldCups:" + havingWorldCups;
    }
}
class BrazilFans extends Fifa {
    private int havingWorldCups;
    public BrazilFans(int noOfGoals, String venue, int havingWorldCups) {
        super(noOfGoals, venue);
        this.havingWorldCups = havingWorldCups;
        System.out.println("Brazil will win");
    }
    public void incrementWorldCups() { havingWorldCups++; }
    public String toString() {
        return "BrazilFans -> [" + super.toString() + "], havingWorldCups:" + havingWorldCups;
    }
}
public class Mid {
    public static void main(String[] args) {
        ArgentinaFans arg = new ArgentinaFans(10, "Qatar", 2);
        BrazilFans bra = new BrazilFans(7, "Qatar", 5);
        System.out.println(arg);
        System.out.println(bra);
        if (arg.getNoOfGoals() > bra.getNoOfGoals()) arg.incrementWorldCups();
        else bra.incrementWorldCups();
        System.out.println(arg);
        System.out.println(bra);
    }
}`,
    answer: {
      code: '',
      output: `Who will be winner?
Argentina will win
Who will be winner?
Brazil will win
ArgentinaFans -> [Fifa -> noofGoals: 10, venue:Qatar], havingWorldCups:2
BrazilFans -> [Fifa -> noofGoals: 7, venue:Qatar], havingWorldCups:5
ArgentinaFans -> [Fifa -> noofGoals: 10, venue:Qatar], havingWorldCups:3
BrazilFans -> [Fifa -> noofGoals: 7, venue:Qatar], havingWorldCups:5`,
      html: '<p>Full program below (the "run" shown under Solution code). The chain for each fan object is: child constructor → <code>super(goals, venue)</code> → <code>Fifa(int, String)</code> → <code>this()</code> → <code>Fifa()</code> prints the question. Then the fields are set, then the child prints "… will win". <code>super.toString()</code> reuses the parent’s text inside the child’s format.</p>'
    }
  });

  O({
    id: '253-q4', paper: '253', qno: '4', marks: 7, sub: ['inheritance', 'ctor-chain', 'overriding'], type: 'code',
    title: 'Product → Toiletries → Shampoo / Soap (multilevel)',
    prompt: '<p>Implement the hierarchy: Product (-name: String, -code: int, -price: Double, +final getCode(), +show()) → Toiletries (-expiry_date: String) → Shampoo (-hair_type: String) and Soap (-liquid: Boolean), with constructors and overrides, so that the given main produces the output.</p>',
    given: code`
public static void main(String[] args) {
    Shampoo s = new Shampoo("Sunsilk", 600.0, 123, "10/10/25", "Dry");
    s.show();
    System.out.println("Code: " + s.get_code());
}`,
    givenOut: 'Name: Sunsilk Price: 600.0\nExpiry Date 10/10/25\nHair Type: Dry\nCode: 123',
    run: code`
class Product {
    private String name;
    private int code;
    private Double price;
    public Product(String name, Double price, int code) {
        this.name = name;
        this.price = price;
        this.code = code;
    }
    public final int get_code() {
        return code;
    }
    public void show() {
        System.out.println("Name: " + name + " Price: " + price);
    }
}
class Toiletries extends Product {
    private String expiry_date;
    public Toiletries(String name, Double price, int code, String expiry_date) {
        super(name, price, code);
        this.expiry_date = expiry_date;
    }
    @Override
    public void show() {
        super.show();
        System.out.println("Expiry Date " + expiry_date);
    }
}
class Shampoo extends Toiletries {
    private String hair_type;
    public Shampoo(String name, Double price, int code, String expiry_date, String hair_type) {
        super(name, price, code, expiry_date);
        this.hair_type = hair_type;
    }
    @Override
    public void show() {
        super.show();
        System.out.println("Hair Type: " + hair_type);
    }
}
class Soap extends Toiletries {
    private Boolean liquid;
    public Soap(String name, Double price, int code, String expiry_date, Boolean liquid) {
        super(name, price, code, expiry_date);
        this.liquid = liquid;
    }
    @Override
    public void show() {
        super.show();
        System.out.println("Liquid: " + liquid);
    }
}
public class Main {
    public static void main(String[] args) {
        Shampoo s = new Shampoo("Sunsilk", 600.0, 123, "10/10/25", "Dry");
        s.show();
        System.out.println("Code: " + s.get_code());
    }
}`,
    answer: {
      output: 'Name: Sunsilk Price: 600.0\nExpiry Date 10/10/25\nHair Type: Dry\nCode: 123',
      html: '<p>Each level’s constructor passes the parent’s part up with <code>super(...)</code>; each show() calls <code>super.show()</code> and adds one line, so the output builds top-down. <code>get_code()</code> is <code>final</code>: inherited, but nobody may override it. (The diagram names it getCode() while main calls get_code(); use the name main uses.) Full code in the solution below.</p>'
    },
    traps: ['Watch the argument order in main: (name, price, code, …), not the field order in the diagram.']
  });

  O({
    id: '212-q5', paper: '212', qno: '5', marks: 4, sub: ['abstract', 'interface', 'polymorphism'], type: 'code',
    title: 'Dhaka Road Simulator: Vehicle / MotorVehicle / Rickshaw / CNG / Car / Bus',
    prompt: '<p>Define classes with proper abstraction (concrete / abstract / interface) and make method implementations common wherever possible, so the given main prints the output.</p>',
    given: code`
public class Main {
    public static void main(String[] args) {
        Vehicle rickshaw = new Rickshaw();
        Vehicle cng = new CNG();
        Vehicle car = new Car();
        Vehicle bus = new Bus();

        rickshaw.move();
        cng.move();
        car.move();
        bus.move();
        System.out.println();
        rickshaw.permission();
        cng.permission();
        car.permission();
        bus.permission();
        System.out.println();
        ((MotorVehicle) cng).refill_tank();
        ((MotorVehicle) car).refill_tank();
        ((MotorVehicle) bus).refill_tank();
    }
}`,
    run: code`
interface Vehicle {
    void move();
    void permission();
}
class Rickshaw implements Vehicle {
    public void move() {
        System.out.println("Paddling the chain");
    }
    public void permission() {
        System.out.println("Rickshaw can move in narrow streets");
    }
}
abstract class MotorVehicle implements Vehicle {
    public void move() {
        System.out.println("Burning engine fuel");
    }
    public void refill_tank() {
        System.out.println("Filled with fuel");
    }
}
class CNG extends MotorVehicle {
    public void permission() {
        System.out.println("CNG can move in city streets");
    }
}
class Car extends MotorVehicle {
    public void permission() {
        System.out.println("Car can move in highway");
    }
}
class Bus extends MotorVehicle {
    public void permission() {
        System.out.println("Bus can move in expressway");
    }
}
public class Main {
    public static void main(String[] args) {
        Vehicle rickshaw = new Rickshaw();
        Vehicle cng = new CNG();
        Vehicle car = new Car();
        Vehicle bus = new Bus();
        rickshaw.move();
        cng.move();
        car.move();
        bus.move();
        System.out.println();
        rickshaw.permission();
        cng.permission();
        car.permission();
        bus.permission();
        System.out.println();
        ((MotorVehicle) cng).refill_tank();
        ((MotorVehicle) car).refill_tank();
        ((MotorVehicle) bus).refill_tank();
    }
}`,
    answer: {
      code: code`
interface Vehicle {                         // what EVERY vehicle can do
    void move();
    void permission();
}
class Rickshaw implements Vehicle {
    public void move() { System.out.println("Paddling the chain"); }
    public void permission() { System.out.println("Rickshaw can move in narrow streets"); }
}
abstract class MotorVehicle implements Vehicle {   // common code for all motor vehicles
    public void move() { System.out.println("Burning engine fuel"); }
    public void refill_tank() { System.out.println("Filled with fuel"); }
    // permission() stays abstract: every motor vehicle differs
}
class CNG extends MotorVehicle {
    public void permission() { System.out.println("CNG can move in city streets"); }
}
class Car extends MotorVehicle {
    public void permission() { System.out.println("Car can move in highway"); }
}
class Bus extends MotorVehicle {
    public void permission() { System.out.println("Bus can move in expressway"); }
}`,
      output: 'Paddling the chain\nBurning engine fuel\nBurning engine fuel\nBurning engine fuel\n\nRickshaw can move in narrow streets\nCNG can move in city streets\nCar can move in highway\nBus can move in expressway\n\nFilled with fuel\nFilled with fuel\nFilled with fuel',
      html: '<p>“Common implementations” → put <code>move()</code> and <code>refill_tank()</code> once in an abstract MotorVehicle. Vehicle can be an interface (or an abstract class); it must declare move() and permission() so main can call them through a Vehicle reference.</p>'
    }
  });

  // ============================================================ CONSTRUCTOR CHAINING FIXES
  O({
    id: '183-q4a', paper: '183', qno: '4(a)', marks: 4, sub: ['ctor-chain', 'encapsulation'], type: 'fix',
    title: 'A / B: private ai, missing constructors, this(0, bi), intai',
    prompt: '<p>Fix the code and rewrite the correct one.</p>',
    given: code`
class A {
    private int ai;
    public A(int ai) { this.ai = ai; }
    void set() {
        this.ai = 0;
    }
    void set(int ai) {
        this.ai = ai;
    }
}
class B extends A {
    private int bi;
    public B() {}
    public B(int bi) {
        this(0, bi);
    }
    void set() {
        ai = 0;
        bi = 0;
    }
    void set(intai, int bi) {
        this.ai = ai;
        this.bi = ai;
    }
}`,
    run: code`
class A {
    private int ai;
    public A(int ai) { this.ai = ai; }
    void set() {
        this.ai = 0;
    }
    void set(int ai) {
        this.ai = ai;
    }
    int getAi() { return ai; }
}
class B extends A {
    private int bi;
    public B() { this(0, 0); }
    public B(int bi) {
        this(0, bi);
    }
    public B(int ai, int bi) {
        super(ai);
        this.bi = bi;
    }
    void set() {
        super.set();
        bi = 0;
    }
    void set(int ai, int bi) {
        super.set(ai);
        this.bi = bi;
    }
    public String toString() { return getAi() + " " + bi; }
}
public class Main {
    public static void main(String[] args) {
        B b = new B(7);
        System.out.println(b);
        b.set(3, 4);
        System.out.println(b);
        b.set();
        System.out.println(b);
    }
}`,
    answer: {
      code: code`
class A {
    private int ai;
    public A(int ai) { this.ai = ai; }
    void set() { this.ai = 0; }
    void set(int ai) { this.ai = ai; }
    int getAi() { return ai; }
}
class B extends A {
    private int bi;
    public B() { this(0, 0); }                // implicit super() would fail: A has no A()
    public B(int bi) { this(0, bi); }
    public B(int ai, int bi) {                // the constructor this(0, bi) needs
        super(ai);
        this.bi = bi;
    }
    void set() {
        super.set();                          // ai is private in A → use A's method
        bi = 0;
    }
    void set(int ai, int bi) {                // "intai" → "int ai"
        super.set(ai);
        this.bi = bi;                         // was this.bi = ai (logic bug)
    }
}`,
      output: '0 7\n3 4\n0 0',
      html: `<ol><li><code>public B() {}</code> → implicit <code>super()</code>, but A has only A(int) → call a constructor explicitly.</li>
<li><code>this(0, bi)</code> → there is no B(int, int) → add it (it calls <code>super(ai)</code>).</li>
<li><code>ai</code> is <b>private</b> in A, so B can’t read or write it → use A’s set methods.</li>
<li><code>intai</code> → <code>int ai</code>; and <code>this.bi = ai</code> should be <code>this.bi = bi</code>.</li></ol><p>The output is from a small test main (in the solution code).</p>`
    }
  });

  O({
    id: '192-q2b', paper: '192', qno: '2(b)', marks: 3, sub: ['polymorphism', 'access'], type: 'fix',
    title: 'Shape s = new Triangle(); S.calcArea(); (edit only main)',
    prompt: '<p>Is there any error? You may only edit main (no adding or deleting lines). Write the outputs after modification.</p>',
    given: code`
Package pack;
public class Shape {
    void introduce() {
        System.out.println(“It is shape class”);
    }
}

Package pack;
public class Triangle extends Shape {
    @Override
    void introduce() {
        System.out.println(“It is Triangle class”);
    }
    Void calcArea() {
        System.out.println(“Calculate Area”);
    }
}

Package pack;
Public class Test {
    public static void main(String[] args) {
        Shape s = new Triangle();
        s.introduce();
        S.calcArea();
    }
}`,
    run: code`
class Shape {
    void introduce() {
        System.out.println("It is shape class");
    }
}
class Triangle extends Shape {
    @Override
    void introduce() {
        System.out.println("It is Triangle class");
    }
    void calcArea() {
        System.out.println("Calculate Area");
    }
}
public class Test {
    public static void main(String[] args) {
        Shape s = new Triangle();
        s.introduce();
        ((Triangle) s).calcArea();
    }
}`,
    answer: {
      code: code`
Shape s = new Triangle();
s.introduce();
((Triangle) s).calcArea();      // was: S.calcArea();`,
      output: 'It is Triangle class\nCalculate Area',
      html: '<p>In main: <code>S</code> doesn’t exist (Java is case-sensitive), and calcArea() exists only in Triangle → cast. (The other typos, <code>Package</code>, <code>Public</code>, <code>Void</code> and curly quotes, are word-processor artefacts; mention them, since they are also compile errors.)</p>'
    }
  });

  O({
    id: '193-q4a', paper: '193', qno: '4(a)', marks: 4, sub: ['inheritance', 'access'], type: 'fix',
    title: 'Vehicle / Car / Bike in pack1 and pack1.pack2',
    prompt: '<p>Find and fix the errors (point out, explain, fix). You can’t change package names, the access modifiers of instance variables, or delete lines; you may change methods’ access modifiers.</p>',
    given: code`
package pack1;
public class Vehicle {
    protected int id;
    String name;
    public Vehicle(String name) {
        this.name = name;
    }
}

package pack1.pack2;
public class Car extends Vehicle {
    public Car(String name, int id) {
        super(name);
        this.id = id;
    }
    void print() {
        System.out.println(name + " " + id);
    }
}

package pack1;
public class Bike extends Vehicle {
    public Bike(String name, int id) {
        super(name);
        this.id = id;
    }
    void print() {
        System.out.println(name + " " + id);
    }
}

package pack1.pack2;
import pack1.*;
public class Main {
    public static void main(String args[]) {
        Vehicle v = new Vehicle("Cart");
        System.out.println(v.name);
        Car c = new Car("BMW", 101);
        c.print();
        Bike b = new Bike("Pulsar", 102);
        b.print();
    }
}`,
    run: code`
class Vehicle {
    protected int id;
    String name;
    public Vehicle(String name) {
        this.name = name;
    }
    public String getName() { return name; }
}
class Car extends Vehicle {
    public Car(String name, int id) {
        super(name);
        this.id = id;
    }
    void print() {
        System.out.println(getName() + " " + id);
    }
}
class Bike extends Vehicle {
    public Bike(String name, int id) {
        super(name);
        this.id = id;
    }
    public void print() {
        System.out.println(name + " " + id);
    }
}
public class Main {
    public static void main(String args[]) {
        Vehicle v = new Vehicle("Cart");
        System.out.println(v.getName());
        Car c = new Car("BMW", 101);
        c.print();
        Bike b = new Bike("Pulsar", 102);
        b.print();
    }
}`,
    answer: {
      html: `<ol><li><b>Car</b> (pack1.pack2) has no <code>import pack1.Vehicle;</code> → add it.</li>
<li><code>name</code> is package-private in pack1 → invisible in Car and Main (pack1.pack2 is a different package). We may not change the field’s modifier → add <code>public String getName()</code> to Vehicle and use it in Car.print() and in main (<code>v.getName()</code>).</li>
<li><code>Bike.print()</code> has default access in pack1 → Main (pack1.pack2) can’t call it → make it <code>public</code>.</li></ol>
<p>(<code>id</code> is protected, so subclasses may use it, and Car.print() is called from its own package.)</p>`,
      output: 'Cart\nBMW 101\nPulsar 102'
    }
  });

  // ============================================================ ABSTRACT CLASSES
  O({
    id: '233-q5', paper: '233', qno: '5', marks: 6, sub: ['abstract'], type: 'code',
    title: 'Abstract ReadingMaterial → Book / Magazine (+ 2 theory questions)',
    prompt: '<p>(a) Can you define an abstract method in a non-abstract class? (b) “An abstract class cannot contain variables”: agree? (c) Abstract class ReadingMaterial: private title, author, year; constructor; abstract displayDetails(). (d) Book adds private genre. (e) Magazine adds private issueNumber. Both override displayDetails().</p>',
    run: code`
abstract class ReadingMaterial {
    private String title;
    private String author;
    private int year;
    public ReadingMaterial(String title, String author, int year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }
    public String getTitle() { return title; }
    public String getAuthor() { return author; }
    public int getYear() { return year; }
    public abstract void displayDetails();
}
class Book extends ReadingMaterial {
    private String genre;
    public Book(String title, String author, int year, String genre) {
        super(title, author, year);
        this.genre = genre;
    }
    @Override
    public void displayDetails() {
        System.out.println("Book: " + getTitle() + " by " + getAuthor() + " (" + getYear() + "), genre: " + genre);
    }
}
class Magazine extends ReadingMaterial {
    private int issueNumber;
    public Magazine(String title, String author, int year, int issueNumber) {
        super(title, author, year);
        this.issueNumber = issueNumber;
    }
    @Override
    public void displayDetails() {
        System.out.println("Magazine: " + getTitle() + " by " + getAuthor() + " (" + getYear() + "), issue #" + issueNumber);
    }
}
public class Library {
    public static void main(String[] args) {
        ReadingMaterial[] items = {
            new Book("Himu", "Humayun Ahmed", 1990, "Fiction"),
            new Magazine("Kishor Alo", "Prothom Alo", 2024, 112)
        };
        for (ReadingMaterial r : items) r.displayDetails();
    }
}`,
    answer: {
      html: `<p><b>(a) No.</b> A class with an abstract method is incomplete (that method has no body), so it can’t be instantiated. Java forces the class itself to be declared <code>abstract</code>.</p>
<p><b>(b) Disagree.</b> An abstract class can have fields, constructors and concrete methods, just like a normal class. It only can’t be instantiated with <code>new</code>. (Interfaces are the ones limited to constants.)</p>`,
      output: 'Book: Himu by Humayun Ahmed (1990), genre: Fiction\nMagazine: Kishor Alo by Prothom Alo (2024), issue #112',
      code: code`
abstract class ReadingMaterial {
    private String title;
    private String author;
    private int year;

    public ReadingMaterial(String title, String author, int year) {   // abstract classes CAN have constructors
        this.title = title;
        this.author = author;
        this.year = year;
    }
    public String getTitle() { return title; }     // private fields → getters for subclasses
    public String getAuthor() { return author; }
    public int getYear() { return year; }
    public abstract void displayDetails();         // no body
}
class Book extends ReadingMaterial {
    private String genre;
    public Book(String title, String author, int year, String genre) {
        super(title, author, year);
        this.genre = genre;
    }
    @Override
    public void displayDetails() {
        System.out.println("Book: " + getTitle() + " by " + getAuthor() + " (" + getYear() + "), genre: " + genre);
    }
}
class Magazine extends ReadingMaterial {
    private int issueNumber;
    public Magazine(String title, String author, int year, int issueNumber) {
        super(title, author, year);
        this.issueNumber = issueNumber;
    }
    @Override
    public void displayDetails() {
        System.out.println("Magazine: " + getTitle() + " by " + getAuthor() + " (" + getYear() + "), issue #" + issueNumber);
    }
}`
    }
  });

  O({
    id: '232-q5a', paper: '232', qno: '5(A)', marks: 3, sub: ['abstract', 'final'], type: 'theory',
    title: 'abstract + final? empty abstract class? why must the class be abstract?',
    prompt: '<p>i. Can a class be abstract and final simultaneously? ii. Why might you create an abstract class with no variables or methods? iii. Why does a class with an abstract method need to be declared abstract? ("Compiler will give an error" gets no marks.)</p>',
    answer: {
      html: `<ol><li><b>No.</b> <code>abstract</code> means “this class must be extended to be useful”; <code>final</code> means “this class can never be extended”. Together they would describe a class that can never be used, so Java rejects the combination.</li>
<li>To act as a common <b>type / marker</b>: it groups related classes under one parent (e.g. <code>abstract class Animal {}</code>), so you can write <code>Animal[]</code> or <code>speak(Animal a)</code>, while making sure nobody creates a meaningless plain Animal object.</li>
<li>An abstract method has <b>no body</b>. If such a class could be instantiated, calling that method would have no code to run. Declaring the class abstract guarantees no object of it exists, so every object that does exist comes from a subclass that has supplied the body.</li></ol>`
    }
  });

  O({
    id: '232-q5b', paper: '232', qno: '5(B)', marks: 3, sub: ['polymorphism', 'abstract'], type: 'code',
    title: 'speak(Animal target): instanceof Baby / Cat / other',
    prompt: '<p>Complete <code>speak(Animal target)</code> so it prints "WAAHHH" for a Baby, "Meow" for a Cat, and "Grrrrr" for any other Animal subclass. Change nothing else.</p>',
    given: code`
abstract class Animal {}
class Baby extends Animal {
    public double age;
}
class Cat extends Animal {
    public void sleep(int time) {
        System.out.println("Sleeping");
    }
}
public class Main {
    public void speak(Animal target) {
        // write your code here
    }
}`,
    run: code`
abstract class Animal {}
class Baby extends Animal {
    public double age;
}
class Cat extends Animal {
    public void sleep(int time) {
        System.out.println("Sleeping");
    }
}
class Dog extends Animal {}
public class Main {
    public void speak(Animal target) {
        if (target instanceof Baby) {
            System.out.println("WAAHHH");
        } else if (target instanceof Cat) {
            System.out.println("Meow");
        } else {
            System.out.println("Grrrrr");
        }
    }
    public static void main(String[] args) {
        Main m = new Main();
        m.speak(new Baby());
        m.speak(new Cat());
        m.speak(new Dog());
    }
}`,
    answer: {
      code: code`
public void speak(Animal target) {
    if (target instanceof Baby) {
        System.out.println("WAAHHH");
    } else if (target instanceof Cat) {
        System.out.println("Meow");
    } else {
        System.out.println("Grrrrr");
    }
}`,
      output: 'WAAHHH\nMeow\nGrrrrr',
      html: '<p><code>instanceof</code> checks the <b>actual object’s</b> type. Tested with a Baby, a Cat and an extra Dog subclass.</p>'
    }
  });

  O({
    id: '221-q4', paper: '221', qno: '4', marks: 6, sub: ['abstract'], type: 'code',
    title: 'Abstract GeometricShape → Sphere / Cylinder volume()',
    prompt: '<p><code>abstract class GeometricShape { double PI = 3.14; abstract double volume(); }</code>. a) Sphere: field radius, constructor (radius), volume = (4/3)·π·r³. b) Cylinder: fields radius and height, constructor (radius, height), volume = π·r²·h.</p>',
    run: code`
abstract class GeometricShape {
    double PI = 3.14;
    abstract double volume();
}
class Sphere extends GeometricShape {
    double radius;
    Sphere(double radius) {
        this.radius = radius;
    }
    double volume() {
        return (4.0 / 3.0) * PI * radius * radius * radius;
    }
}
class Cylinder extends GeometricShape {
    double radius, height;
    Cylinder(double radius, double height) {
        this.radius = radius;
        this.height = height;
    }
    double volume() {
        return PI * radius * radius * height;
    }
}
public class Main {
    public static void main(String[] args) {
        GeometricShape s = new Sphere(3);
        GeometricShape c = new Cylinder(2, 5);
        System.out.println(s.volume());
        System.out.println(c.volume());
    }
}`,
    answer: {
      code: code`
class Sphere extends GeometricShape {
    double radius;
    Sphere(double radius) {
        this.radius = radius;
    }
    double volume() {
        return (4.0 / 3.0) * PI * radius * radius * radius;   // NOT 4/3 (= 1)
    }
}
class Cylinder extends GeometricShape {
    double radius, height;
    Cylinder(double radius, double height) {
        this.radius = radius;
        this.height = height;
    }
    double volume() {
        return PI * radius * radius * height;
    }
}`,
      output: '113.03999999999998\n62.800000000000004',
      html: '<p>Test: Sphere(3) and Cylinder(2, 5). Mathematically these are 113.04 and 62.8; the long tails are normal <code>double</code> rounding (3.14 and 4.0/3.0 can’t be stored exactly in binary). In an exam, 113.04 is accepted. Use <code>printf("%.2f")</code> for clean output.</p>'
    },
    traps: ['<code>(4/3)</code> in Java is integer division = 1. Write <code>4.0 / 3</code>.']
  });

  O({
    id: '183-q5', paper: '183', qno: '5', marks: 5, sub: ['abstract'], type: 'code',
    title: 'Abstract Employee → DailySalariedEmployee / HourlySalariedEmployee',
    prompt: '<p>Abstract class Employee (name, age, abstract calculateMonthlySalary()). Concrete subclasses DailySalariedEmployee (dailySalary) and HourlySalariedEmployee (hourlySalary), with constructors. A month has 22 working days and 176 working hours.</p>',
    run: code`
abstract class Employee {
    protected String name;
    protected int age;
    public Employee(String name, int age) {
        this.name = name;
        this.age = age;
    }
    public abstract double calculateMonthlySalary();
}
class DailySalariedEmployee extends Employee {
    private double dailySalary;
    public DailySalariedEmployee(String name, int age, double dailySalary) {
        super(name, age);
        this.dailySalary = dailySalary;
    }
    public double calculateMonthlySalary() {
        return dailySalary * 22;
    }
}
class HourlySalariedEmployee extends Employee {
    private double hourlySalary;
    public HourlySalariedEmployee(String name, int age, double hourlySalary) {
        super(name, age);
        this.hourlySalary = hourlySalary;
    }
    public double calculateMonthlySalary() {
        return hourlySalary * 176;
    }
}
public class Payroll {
    public static void main(String[] args) {
        Employee[] staff = { new DailySalariedEmployee("Rafi", 30, 1500), new HourlySalariedEmployee("Mitu", 25, 200) };
        for (Employee e : staff) System.out.println(e.name + ": " + e.calculateMonthlySalary());
    }
}`,
    answer: {
      code: code`
abstract class Employee {
    protected String name;
    protected int age;
    public Employee(String name, int age) {
        this.name = name;
        this.age = age;
    }
    public abstract double calculateMonthlySalary();
}
class DailySalariedEmployee extends Employee {
    private double dailySalary;
    public DailySalariedEmployee(String name, int age, double dailySalary) {
        super(name, age);
        this.dailySalary = dailySalary;
    }
    public double calculateMonthlySalary() { return dailySalary * 22; }
}
class HourlySalariedEmployee extends Employee {
    private double hourlySalary;
    public HourlySalariedEmployee(String name, int age, double hourlySalary) {
        super(name, age);
        this.hourlySalary = hourlySalary;
    }
    public double calculateMonthlySalary() { return hourlySalary * 176; }
}`,
      output: 'Rafi: 33000.0\nMitu: 35200.0'
    }
  });

  O({
    id: '193-q1b', paper: '193', qno: '1(b)', marks: 4, sub: ['abstract'], type: 'code',
    title: 'Abstract Car (protected fields, abstract accelerate/brake) → Audi',
    prompt: '<p>Abstract class Car with protected model (String), color (String), maxSpeed (int) and abstract accelerate() and brake(). Create Audi inheriting Car, with the needed methods and a constructor initialising all fields.</p>',
    run: code`
abstract class Car {
    protected String model;
    protected String color;
    protected int maxSpeed;
    abstract void accelerate();
    abstract void brake();
}
class Audi extends Car {
    Audi(String model, String color, int maxSpeed) {
        this.model = model;
        this.color = color;
        this.maxSpeed = maxSpeed;
    }
    void accelerate() {
        System.out.println(color + " Audi " + model + " accelerating up to " + maxSpeed + " km/h");
    }
    void brake() {
        System.out.println("Audi " + model + " braking");
    }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Audi("A4", "Black", 240);
        c.accelerate();
        c.brake();
    }
}`,
    answer: {
      code: code`
abstract class Car {
    protected String model;
    protected String color;
    protected int maxSpeed;
    abstract void accelerate();
    abstract void brake();
}
class Audi extends Car {
    Audi(String model, String color, int maxSpeed) {
        this.model = model;          // protected → directly accessible in the subclass
        this.color = color;
        this.maxSpeed = maxSpeed;
    }
    void accelerate() {
        System.out.println(color + " Audi " + model + " accelerating up to " + maxSpeed + " km/h");
    }
    void brake() {
        System.out.println("Audi " + model + " braking");
    }
}`,
      output: 'Black Audi A4 accelerating up to 240 km/h\nAudi A4 braking'
    }
  });

  O({
    id: '192-q4c', paper: '192', qno: '4(c)', marks: 3, sub: ['abstract', 'inheritance'], type: 'code',
    title: 'Box → Cube / DifferentShapedBox, then the abstract version',
    prompt: '<p>Write class Box (width, height, depth; double volume(); one constructor) and two subclasses Cube and DifferentShapedBox. Can it be written with an abstract class? If so: i) complete it, ii) what is the advantage?</p>',
    run: code`
abstract class Box {
    double width, height, depth;
    Box(double width, double height, double depth) {
        this.width = width;
        this.height = height;
        this.depth = depth;
    }
    double volume() {
        return width * height * depth;
    }
    abstract String describe();
}
class Cube extends Box {
    Cube(double side) {
        super(side, side, side);
    }
    String describe() { return "Cube"; }
}
class DifferentShapedBox extends Box {
    DifferentShapedBox(double w, double h, double d) {
        super(w, h, d);
    }
    String describe() { return "Box"; }
}
public class Main {
    public static void main(String[] args) {
        Box[] boxes = { new Cube(3), new DifferentShapedBox(2, 3, 4) };
        for (Box b : boxes) System.out.println(b.describe() + " volume = " + b.volume());
    }
}`,
    answer: {
      code: code`
abstract class Box {
    double width, height, depth;
    Box(double width, double height, double depth) {
        this.width = width;
        this.height = height;
        this.depth = depth;
    }
    double volume() {                 // shared, concrete
        return width * height * depth;
    }
    abstract String describe();       // every real box must say what it is
}
class Cube extends Box {
    Cube(double side) { super(side, side, side); }
    String describe() { return "Cube"; }
}
class DifferentShapedBox extends Box {
    DifferentShapedBox(double w, double h, double d) { super(w, h, d); }
    String describe() { return "Box"; }
}`,
      output: 'Cube volume = 27.0\nBox volume = 24.0',
      html: '<p><b>Yes.</b> <b>Advantages:</b> a generic “Box” with no concrete shape shouldn’t be creatable, and abstract prevents <code>new Box(...)</code>; shared code (fields, constructor, volume()) is written once; abstract methods <b>force</b> every subclass to provide its specific part; and all subclasses can be handled uniformly through a <code>Box</code> reference/array.</p>'
    }
  });

  O({
    id: '182-q1c', paper: '182', qno: '1(c)', marks: 3, sub: ['abstract', 'ctor-chain'], type: 'fix',
    title: 'abstract class A: new A() must not happen (Hello World)',
    prompt: '<p>Underline the error and write the fixed code. You can’t add or delete lines. The fixed code should print <b>Hello World</b>.</p>',
    given: code`
abstract class A {
    A() {
        System.out.print("Hello ");
    }
}
class B extends A {
    B() {
        System.out.println("World");
    }
}
public class HelloWorld {
    public static void main(String[] args) {
        A a = new A();
        a = new B();
    }
}`,
    run: code`
abstract class A {
    A() {
        System.out.print("Hello ");
    }
}
class B extends A {
    B() {
        System.out.println("World");
    }
}
public class HelloWorld {
    public static void main(String[] args) {
        A a;
        a = new B();
    }
}`,
    answer: {
      code: code`
A a;              // was: A a = new A();  → an abstract class can't be instantiated
a = new B();`,
      output: 'Hello World',
      html: '<p><code>new A()</code> is illegal because A is abstract. Declaring the reference without creating an object fixes it. <code>new B()</code> then runs A() (implicit super(), prints "Hello ") and then B() ("World"). Changing the line to <code>A a = new B();</code> would also compile, but it would print "Hello World" twice.</p>'
    }
  });

  O({
    id: '191-q6b', paper: '191', qno: '6(b)', marks: 2.5, sub: ['abstract', 'overriding'], type: 'fix',
    title: 'abstract class Bike: private abstract, body on abstract, weaker access',
    prompt: '<p>Will the code run without errors? If not, specify the errors; otherwise write the output.</p>',
    given: code`
abstract class Bike {
    int brandType;
    private abstract void velocity();
    abstract void showType() {
        System.out.println("brandType is " + brandType);
    }
    public void firstCall() {
        System.out.println("A bike is being made");
    }
}
public class Runner extends Bike {
    protected void firstCall() {
        super.firstCall();
        System.out.println("A Runner is being made");
    }
    private void velocity() {
        System.out.println("Max velocity is 125");
    }
    public static void main(String[] args) {
        Bike obj = new Runner();
        obj.firstCall();
    }
}`,
    run: code`
abstract class Bike {
    int brandType;
    abstract void velocity();
    void showType() {
        System.out.println("brandType is " + brandType);
    }
    public void firstCall() {
        System.out.println("A bike is being made");
    }
}
public class Runner extends Bike {
    public void firstCall() {
        super.firstCall();
        System.out.println("A Runner is being made");
    }
    void velocity() {
        System.out.println("Max velocity is 125");
    }
    public static void main(String[] args) {
        Bike obj = new Runner();
        obj.firstCall();
    }
}`,
    answer: {
      html: `<p><b>No, it has errors:</b></p><ol><li><code>private abstract void velocity();</code>: private and abstract can’t be combined (a private method can’t be seen by subclasses, so it could never be implemented). Remove <code>private</code>.</li>
<li><code>abstract void showType() { … }</code>: an abstract method can’t have a body. Remove <code>abstract</code>.</li>
<li><code>protected void firstCall()</code> in Runner overrides a <b>public</b> method with weaker access. It must be <code>public</code>.</li>
<li>Runner’s <code>private void velocity()</code> can’t implement the inherited abstract method (weaker access). Make it default/public.</li></ol>`,
      output: 'A bike is being made\nA Runner is being made'
    }
  });

  O({
    id: '181-q4a', paper: '181', qno: '4(a)', marks: 4, sub: ['abstract', 'polymorphism'], type: 'code',
    title: 'Cat and Dog from abstract Pet (heated at 50 vs 80)',
    prompt: '<p>Create concrete classes Cat and Dog so that main produces the output. Don’t modify Pet or Main. A cat’s body is heated if its temperature is at least 50 units; for a dog it is 80.</p>',
    given: code`
abstract public class Pet {
    int bodyTemperature;
    public Pet(int bodyTemperature) {
        this.bodyTemperature = bodyTemperature;
    }
    abstract void make_noise();
    boolean is_heated() {
        return (bodyTemperature >= 80);
    }
    final void sleep() {
        System.out.println("Pet sleeping");
    }
}
public class Main {
    public static void main(String[] args) {
        Pet[] pets = new Pet[2];
        pets[0] = new Cat(50);
        pets[1] = new Dog(60);
        for (Pet p : pets) {
            p.make_noise();
            System.out.println("Warm: " + p.is_heated());
            p.sleep();
        }
    }
}`,
    givenOut: 'Meow\nWarm: true\nPet sleeping\nGhew\nWarm: false\nPet sleeping',
    run: code`
abstract class Pet {
    int bodyTemperature;
    public Pet(int bodyTemperature) {
        this.bodyTemperature = bodyTemperature;
    }
    abstract void make_noise();
    boolean is_heated() {
        return (bodyTemperature >= 80);
    }
    final void sleep() {
        System.out.println("Pet sleeping");
    }
}
class Cat extends Pet {
    Cat(int bodyTemperature) { super(bodyTemperature); }
    void make_noise() { System.out.println("Meow"); }
    @Override
    boolean is_heated() { return bodyTemperature >= 50; }
}
class Dog extends Pet {
    Dog(int bodyTemperature) { super(bodyTemperature); }
    void make_noise() { System.out.println("Ghew"); }
}
public class Main {
    public static void main(String[] args) {
        Pet[] pets = new Pet[2];
        pets[0] = new Cat(50);
        pets[1] = new Dog(60);
        for (Pet p : pets) {
            p.make_noise();
            System.out.println("Warm: " + p.is_heated());
            p.sleep();
        }
    }
}`,
    answer: {
      code: code`
class Cat extends Pet {
    Cat(int bodyTemperature) { super(bodyTemperature); }   // Pet has no no-arg constructor
    void make_noise() { System.out.println("Meow"); }
    @Override
    boolean is_heated() { return bodyTemperature >= 50; }  // cats heat up sooner
}
class Dog extends Pet {
    Dog(int bodyTemperature) { super(bodyTemperature); }
    void make_noise() { System.out.println("Ghew"); }
    // is_heated() inherited: >= 80 is already right for dogs
}`,
      output: 'Meow\nWarm: true\nPet sleeping\nGhew\nWarm: false\nPet sleeping',
      html: '<p>Each subclass must implement the abstract make_noise(). sleep() is final, so it can’t be overridden, and it doesn’t need to be.</p>'
    }
  });

  O({
    id: '182-q3a', paper: '182', qno: '3(a)', marks: 4, sub: ['inheritance', 'overriding'], type: 'code',
    title: 'Employee → PlatinumEmployee (15%) / SilverEmployee (7%) printSalary()',
    prompt: '<p>Employee has name (String) and salary (floating point), set with <code>this</code>, and <code>void printSalary()</code>. PlatinumEmployee overrides printSalary(): it calls the parent method, prints the name and a 15% bonus, then the total. SilverEmployee does the same with 7%.</p>',
    run: code`
class Employee {
    protected String name;
    protected double salary;
    public Employee(String name, double salary) {
        this.name = name;
        this.salary = salary;
    }
    void printSalary() {
        System.out.println(name + "'s salary: " + salary);
    }
}
class PlatinumEmployee extends Employee {
    public PlatinumEmployee(String name, double salary) { super(name, salary); }
    @Override
    void printSalary() {
        super.printSalary();
        double bonus = salary * 0.15;
        System.out.println(name + "'s bonus: " + bonus);
        System.out.println("Total salary: " + (salary + bonus));
    }
}
class SilverEmployee extends Employee {
    public SilverEmployee(String name, double salary) { super(name, salary); }
    @Override
    void printSalary() {
        super.printSalary();
        double bonus = salary * 0.07;
        System.out.println(name + "'s bonus: " + bonus);
        System.out.println("Total salary: " + (salary + bonus));
    }
}
public class Main {
    public static void main(String[] args) {
        Employee[] list = { new PlatinumEmployee("Nadia", 60000), new SilverEmployee("Tamim", 40000) };
        for (Employee e : list) e.printSalary();
    }
}`,
    answer: {
      code: code`
class Employee {
    protected String name;
    protected double salary;
    public Employee(String name, double salary) {
        this.name = name;
        this.salary = salary;
    }
    void printSalary() {
        System.out.println(name + "'s salary: " + salary);
    }
}
class PlatinumEmployee extends Employee {
    public PlatinumEmployee(String name, double salary) { super(name, salary); }
    @Override
    void printSalary() {
        super.printSalary();
        double bonus = salary * 0.15;
        System.out.println(name + "'s bonus: " + bonus);
        System.out.println("Total salary: " + (salary + bonus));
    }
}
class SilverEmployee extends Employee {
    public SilverEmployee(String name, double salary) { super(name, salary); }
    @Override
    void printSalary() {
        super.printSalary();
        double bonus = salary * 0.07;
        System.out.println(name + "'s bonus: " + bonus);
        System.out.println("Total salary: " + (salary + bonus));
    }
}`,
      output: "Nadia's salary: 60000.0\nNadia's bonus: 9000.0\nTotal salary: 69000.0\nTamim's salary: 40000.0\nTamim's bonus: 2800.0000000000005\nTotal salary: 42800.0",
      html: '<p>The ugly <code>2800.0000000000005</code> is real double rounding (0.07 isn’t exact in binary). In an exam, writing 2800.0 is fine. Use <code>printf("%.2f")</code> if you need clean output.</p>'
    }
  });

  O({
    id: '173-q5', paper: '173', qno: '5', marks: 6, sub: ['inheritance', 'overriding', 'encapsulation'], type: 'code',
    title: 'TeachingAssistant → Grader / LabAssistant printEarnings()',
    prompt: '<p>TeachingAssistant has name and id (set with <code>this</code>) and <code>void printEarnings()</code> printing name and id. Grader overrides it: calls the parent method, then prints count × payPerAssignment. LabAssistant does the same with hour × hourlyPay. Use appropriate access modifiers.</p>',
    run: code`
class TeachingAssistant {
    private String name;
    private String id;
    public TeachingAssistant(String name, String id) {
        this.name = name;
        this.id = id;
    }
    public void printEarnings() {
        System.out.println("Name: " + name + ", ID: " + id);
    }
}
class Grader extends TeachingAssistant {
    private int count;
    private double payPerAssignment;
    public Grader(String name, String id, int count, double payPerAssignment) {
        super(name, id);
        this.count = count;
        this.payPerAssignment = payPerAssignment;
    }
    @Override
    public void printEarnings() {
        super.printEarnings();
        System.out.println("Grader earning: " + (count * payPerAssignment));
    }
}
class LabAssistant extends TeachingAssistant {
    private int hour;
    private double hourlyPay;
    public LabAssistant(String name, String id, int hour, double hourlyPay) {
        super(name, id);
        this.hour = hour;
        this.hourlyPay = hourlyPay;
    }
    @Override
    public void printEarnings() {
        super.printEarnings();
        System.out.println("Lab assistant earning: " + (hour * hourlyPay));
    }
}
public class Main {
    public static void main(String[] args) {
        TeachingAssistant[] tas = { new Grader("Rafi", "011201001", 40, 50), new LabAssistant("Mitu", "011201002", 12, 300) };
        for (TeachingAssistant t : tas) t.printEarnings();
    }
}`,
    answer: {
      code: code`
class TeachingAssistant {
    private String name;                  // private: only reached through methods
    private String id;
    public TeachingAssistant(String name, String id) {
        this.name = name;
        this.id = id;
    }
    public void printEarnings() {
        System.out.println("Name: " + name + ", ID: " + id);
    }
}
class Grader extends TeachingAssistant {
    private int count;
    private double payPerAssignment;
    public Grader(String name, String id, int count, double payPerAssignment) {
        super(name, id);
        this.count = count;
        this.payPerAssignment = payPerAssignment;
    }
    @Override
    public void printEarnings() {
        super.printEarnings();
        System.out.println("Grader earning: " + (count * payPerAssignment));
    }
}
class LabAssistant extends TeachingAssistant {
    private int hour;
    private double hourlyPay;
    public LabAssistant(String name, String id, int hour, double hourlyPay) {
        super(name, id);
        this.hour = hour;
        this.hourlyPay = hourlyPay;
    }
    @Override
    public void printEarnings() {
        super.printEarnings();
        System.out.println("Lab assistant earning: " + (hour * hourlyPay));
    }
}`,
      output: 'Name: Rafi, ID: 011201001\nGrader earning: 2000.0\nName: Mitu, ID: 011201002\nLab assistant earning: 3600.0'
    }
  });

  O({
    id: '181-q1or', paper: '181', qno: '1(a) OR', marks: 4, sub: ['inheritance', 'encapsulation'], type: 'code',
    title: 'Animal (private vegetarian, eats, noOfLegs) → Cat (private color)',
    prompt: '<p>Write Animal (private vegetarian, eats, noOfLegs), Cat (private color, inherits Animal) and AnimalHeredityTest. Create Cat c1 and display its properties and its parent’s. Use an OOP feature to access the private variables.</p>',
    run: code`
class Animal {
    private boolean vegetarian;
    private String eats;
    private int noOfLegs;
    public Animal(boolean vegetarian, String eats, int noOfLegs) {
        this.vegetarian = vegetarian;
        this.eats = eats;
        this.noOfLegs = noOfLegs;
    }
    public boolean isVegetarian() { return vegetarian; }
    public String getEats() { return eats; }
    public int getNoOfLegs() { return noOfLegs; }
}
class Cat extends Animal {
    private String color;
    public Cat(boolean vegetarian, String eats, int noOfLegs, String color) {
        super(vegetarian, eats, noOfLegs);
        this.color = color;
    }
    public String getColor() { return color; }
}
public class AnimalHeredityTest {
    public static void main(String[] args) {
        Cat c1 = new Cat(false, "milk", 4, "White");
        System.out.println("Cat is Vegetarian? " + c1.isVegetarian());
        System.out.println("Cat eats " + c1.getEats());
        System.out.println("Cat has " + c1.getNoOfLegs() + " legs.");
        System.out.println("Cat color is " + c1.getColor());
    }
}`,
    answer: {
      code: '',
      output: 'Cat is Vegetarian? false\nCat eats milk\nCat has 4 legs.\nCat color is White',
      html: '<p>The OOP feature is <b>encapsulation</b>: keep the fields private and expose public getters. Cat inherits Animal’s getters, so <code>c1.getEats()</code> works on a Cat. The private parent fields are set through <code>super(...)</code>. (Full code in “Solution”.)</p>'
    }
  });

  // ============================================================ INTERFACES
  O({
    id: '182-q1d', paper: '182', qno: '1(d)', marks: 3, sub: ['interface'], type: 'fix',
    title: 'interface ABC { method1(int); greeter(); }: class C misses method1',
    prompt: '<p>Explain what is wrong with this code and fix it. You can’t add or delete lines. (The same question appeared in Spring 2019 Q5(b).)</p>',
    given: code`
interface ABC {
    String s = "123";
    void method1(int a);
    void greeter();
}
class C implements ABC {
    String s = "new";
    public void greeter() {
        System.out.println("Hi");
    }
}`,
    run: code`
interface ABC {
    String s = "123";
    void method1(int a);
    void greeter();
}
abstract class C implements ABC {
    String s = "new";
    public void greeter() {
        System.out.println("Hi");
    }
}
class D extends C {
    public void method1(int a) { }
}
public class Main {
    public static void main(String[] args) {
        C c = new D();
        c.greeter();
        System.out.println(ABC.s + " " + c.s);
    }
}`,
    answer: {
      html: `<p><b>Problem:</b> a concrete class that implements an interface must implement <b>all</b> of its methods. C implements greeter() but not <code>method1(int)</code> → compile error.</p>
<p><b>Fix (editing one line, no new lines):</b> declare the class <code>abstract class C implements ABC</code>. Or, in Java 8+, edit the interface line to <code>default void method1(int a) {}</code>.</p>
<p>Note: <code>String s = "new"</code> in C is legal. It <b>hides</b> the interface constant ABC.s ("123"); it doesn’t change it.</p>`,
      code: code`
abstract class C implements ABC {     // edited line
    String s = "new";
    public void greeter() {
        System.out.println("Hi");
    }
}`,
      output: 'Hi\n123 new'
    },
    traps: ['Interface methods are implicitly <code>public abstract</code>, so the implementation must be <code>public</code>; <code>void greeter()</code> without public would also be an error.']
  });
  O({
    id: '191-q5b', paper: '191', qno: '5(b)', marks: 2.5, sub: ['interface'], type: 'fix',
    title: 'interface ABC again (same as Summer 2018 Q1(d))',
    prompt: '<p>Explain what is wrong with this code and fix it, without adding or deleting lines.</p>',
    given: code`
interface ABC {
    String s = "123";
    void method1(int a);
    void greeter();
}
class C implements ABC {
    String s = "new";
    public void greeter() {
        System.out.println("Hi");
    }
}`,
    answer: { html: '<p>Identical to <a href="#/q/182-q1d">Summer 2018 Q1(d)</a>: C doesn’t implement <code>method1(int)</code>. Make C <code>abstract</code> (or make method1 a <code>default</code> method in the interface).</p>' }
  });

  // ============================================================ THEORY
  O({
    id: '182-q1b', paper: '182', qno: '1(b)', marks: 2, sub: ['abstract', 'interface'], type: 'theory',
    title: 'True/False: abstract classes and interfaces',
    prompt: '<p>i. An abstract class must have at least one abstract method. ii. An abstract class can have concrete methods. iii. In Java a class cannot implement multiple interfaces. iv. In Java a class cannot implement (extend) multiple abstract classes.</p>',
    answer: { html: '<ol><li><b>F</b>: an abstract class may have zero abstract methods.</li><li><b>T</b></li><li><b>F</b>: a class can implement any number of interfaces.</li><li><b>T</b>: a class extends at most one class, abstract or not.</li></ol>' }
  });
  O({
    id: '191-q3b', paper: '191', qno: '3(b)', marks: 1, sub: ['abstract'], type: 'theory',
    title: 'Must an abstract class have abstract methods?',
    prompt: '<p>Is it a must for abstract classes to have abstract method(s)?</p>',
    answer: { html: '<p><b>No.</b> <code>abstract class A { void f() {} }</code> is legal. Marking it abstract only stops <code>new A()</code>. The reverse is required, though: if a class has an abstract method, the class must be abstract.</p>' }
  });
  O({
    id: '181-q3c', paper: '181', qno: '3(c)', marks: 2, sub: ['abstract'], type: 'theory',
    title: 'Can an abstract method be private?',
    prompt: '<p>Can an abstract method be declared private? Explain.</p>',
    answer: { html: '<p><b>No.</b> An abstract method exists only to be implemented (overridden) by a subclass, but private methods are invisible to subclasses and can’t be overridden. So <code>private abstract</code> is a contradiction and a compile error. (Likewise <code>static abstract</code> and <code>final abstract</code> are illegal.)</p>' }
  });
  O({
    id: '173-q3b', paper: '173', qno: '3(b)', marks: 2, sub: ['abstract'], type: 'theory',
    title: 'Why an abstract Printer for InkPrinter and LaserPrinter?',
    prompt: '<p>InkPrinter and LaserPrinter inherit abstract class Printer, which has a concrete getPaper() and an abstract print(). They print differently but get paper the same way. Explain why the abstract class is necessary here.</p>',
    answer: {
      html: '<p>The abstract class lets us <b>write the shared part once</b> (getPaper() is inherited by both) while <b>forcing</b> every printer to supply its own print(), because a subclass that doesn’t implement it won’t compile. A generic “Printer” that doesn’t know how to print makes no sense, and abstract stops anyone from creating one. Code can still treat all printers uniformly: <code>Printer p = new LaserPrinter(); p.getPaper(); p.print();</code></p>',
      code: code`
abstract class Printer {
    void getPaper() { System.out.println("Taking paper from tray"); }   // common
    abstract void print();                                              // differs
}
class InkPrinter extends Printer {
    void print() { System.out.println("Spraying ink"); }
}
class LaserPrinter extends Printer {
    void print() { System.out.println("Fusing toner with a laser"); }
}`
    }
  });
  O({
    id: '183-q3b', paper: '183', qno: '3(b)', marks: 1, sub: ['polymorphism'], type: 'theory',
    title: 'Static binding vs dynamic binding',
    prompt: '<p>What is the difference between static binding and dynamic binding?</p>',
    answer: { html: '<table><tr><th></th><th>Static (early) binding</th><th>Dynamic (late) binding</th></tr><tr><td>Decided</td><td>at <b>compile time</b></td><td>at <b>run time</b></td></tr><tr><td>Based on</td><td>the reference/declared type</td><td>the actual object’s type</td></tr><tr><td>Used for</td><td>static, private and final methods; overloaded methods; fields</td><td>overridden instance methods</td></tr><tr><td>Example</td><td><code>calc.add(2, 3.5)</code> picks add(int, double)</td><td><code>Animal a = new Dog(); a.sound();</code> runs Dog’s sound()</td></tr></table>' }
  });
  O({
    id: '193-q3b', paper: '193', qno: '3(b)', marks: 2, sub: ['overriding', 'final'], type: 'theory',
    title: 'Overriding a final get(): allowed?',
    prompt: '<p>Is this allowed? Answer yes/no with a reason.</p>',
    given: code`
class Vertebrate {
    public final void get() {
        System.out.println("This is a vertebrate");
    }
}
class Human extends Vertebrate {
    @override
    public void get() {
        System.out.println("This is a human");
    }
}`,
    answer: { html: '<p><b>No.</b> <code>get()</code> is <code>final</code> in Vertebrate, and a final method can’t be overridden in a subclass. Also, the annotation is <code>@Override</code> (capital O); <code>@override</code> doesn’t exist and is another compile error.</p>' }
  });

  // ============================================================ FOOD ITEM (heterogeneous refs)
  O({
    id: '241-q4', paper: '241', qno: '4', marks: 7.5, sub: ['polymorphism', 'inheritance'], type: 'code',
    title: 'FoodItem → Vegetable / Fish: price of 3 kg small fish + 2 kg cauliflower',
    prompt: '<p>Using the given FoodItem, Vegetable and Fish classes, write MyTest.main to find your total purchase price for 3 kg of fish of type <b>small</b> and 2 kg of vegetable of type <b>Cauliflower</b>. Make two FoodItem references pointing to child objects, and call setparameter() and getprice().</p>',
    given: code`
public class FoodItem {
    public double c, z;
    public String t;
    public double getprice(double amount) {
        return c * amount * (1 + z / 100);
    }
}
public class Vegetable extends FoodItem {
    public void setparameter() {
        if (t == "Spinach") { c = 20; z = 15; }
        else if (t == "Cauliflower") { c = 25; z = 18; }
    }
    public Vegetable(String t) {
        this.t = t;
    }
}
public class Fish extends FoodItem {
    public void setparameter() {
        if (t == "Carp") { c = 20; z = 15; }
        else if (t == "medium") { c = 25; z = 20; }
        else if (t == "small") { c = 200; z = 25; }
    }
    public Fish(String t) {
        this.t = t;
    }
}`,
    run: code`
class FoodItem {
    public double c, z;
    public String t;
    public double getprice(double amount) {
        return c * amount * (1 + z / 100);
    }
}
class Vegetable extends FoodItem {
    public void setparameter() {
        if (t == "Spinach") { c = 20; z = 15; }
        else if (t == "Cauliflower") { c = 25; z = 18; }
    }
    public Vegetable(String t) {
        this.t = t;
    }
}
class Fish extends FoodItem {
    public void setparameter() {
        if (t == "Carp") { c = 20; z = 15; }
        else if (t == "medium") { c = 25; z = 20; }
        else if (t == "small") { c = 200; z = 25; }
    }
    public Fish(String t) {
        this.t = t;
    }
}
public class MyTest {
    public static void main(String[] args) {
        FoodItem f1 = new Fish("small");
        FoodItem f2 = new Vegetable("Cauliflower");
        ((Fish) f1).setparameter();
        ((Vegetable) f2).setparameter();
        double total = f1.getprice(3) + f2.getprice(2);
        System.out.println("Fish: " + f1.getprice(3));
        System.out.println("Vegetable: " + f2.getprice(2));
        System.out.println("Total: " + total);
    }
}`,
    answer: {
      code: code`
public class MyTest {
    public static void main(String[] args) {
        FoodItem f1 = new Fish("small");              // parent reference → child object
        FoodItem f2 = new Vegetable("Cauliflower");
        ((Fish) f1).setparameter();                   // setparameter() isn't in FoodItem → cast
        ((Vegetable) f2).setparameter();
        double total = f1.getprice(3) + f2.getprice(2);
        System.out.println("Total: " + total);
    }
}`,
      output: 'Fish: 750.0\nVegetable: 59.0\nTotal: 809.0',
      html: '<p>Fish small: 200 × 3 × 1.25 = 750. Cauliflower: 25 × 2 × 1.18 = 59. Total = <b>809.0</b>.</p><p><b>Design notes worth one line in the exam:</b> setparameter() should be declared in FoodItem (e.g. abstract) so no cast is needed; compare Strings with <code>.equals()</code>, not <code>==</code> (it works here only because both sides are string literals); and the Fish code doesn’t match the table for Carp and medium (300/15, 250/20).</p>'
    },
    traps: ['<code>t == "small"</code> compares references. It happens to work with literals, but use <code>t.equals("small")</code>.']
  });

  O({
    id: '213-q4', paper: '213', qno: '4', marks: 5, sub: ['inheritance', 'encapsulation', 'ctor-chain'], type: 'code',
    title: 'Member (5 private fields) → Employee with changedesignation()',
    prompt: '<p>Class <b>Member</b> has five private instance variables: name (String), age (int), number (String), salary (double), experience (double). i. A constructor that initialises all five. ii. Setters and getters for each.</p><p>Class <b>Employee</b> inherits Member and has designation (String). iii. A constructor that takes all the Member values, passes them with the <b>super constructor</b>, and initialises designation. iv. <code>changedesignation()</code> changes the designation if experience is greater than 5; otherwise prints that the change is not possible. v. <code>getdesignation()</code> returns the designation.</p><p>In <b>Mainclass</b>, create an Employee and call changedesignation() to check whether the designation changed.</p>',
    run: code`
class Member {
    private String name;
    private int age;
    private String number;
    private double salary;
    private double experience;

    public Member(String name, int age, String number, double salary, double experience) {
        this.name = name;
        this.age = age;
        this.number = number;
        this.salary = salary;
        this.experience = experience;
    }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }
    public String getNumber() { return number; }
    public void setNumber(String number) { this.number = number; }
    public double getSalary() { return salary; }
    public void setSalary(double salary) { this.salary = salary; }
    public double getExperience() { return experience; }
    public void setExperience(double experience) { this.experience = experience; }
}

class Employee extends Member {
    private String designation;

    public Employee(String name, int age, String number, double salary, double experience, String designation) {
        super(name, age, number, salary, experience);
        this.designation = designation;
    }
    public void changedesignation() {
        if (getExperience() > 5) {
            designation = "Senior " + designation;
            System.out.println("Designation changed for " + getName());
        } else {
            System.out.println("Designation change is not possible for " + getName());
        }
    }
    public String getdesignation() { return designation; }
}

public class Mainclass {
    public static void main(String[] args) {
        Employee e1 = new Employee("Rahim", 32, "01711000000", 60000, 7, "Engineer");
        System.out.println("Before: " + e1.getdesignation());
        e1.changedesignation();
        System.out.println("After: " + e1.getdesignation());

        Employee e2 = new Employee("Karim", 25, "01811000000", 35000, 2.5, "Engineer");
        e2.changedesignation();
        System.out.println("After: " + e2.getdesignation());
    }
}`,
    answer: {
      codeTitle: 'Key parts (full program below)',
      code: code`
class Employee extends Member {
    private String designation;

    public Employee(String name, int age, String number, double salary, double experience, String designation) {
        super(name, age, number, salary, experience);   // must be the first line
        this.designation = designation;
    }
    public void changedesignation() {
        if (getExperience() > 5) {                      // experience is private in Member → use the getter
            designation = "Senior " + designation;
            System.out.println("Designation changed for " + getName());
        } else {
            System.out.println("Designation change is not possible for " + getName());
        }
    }
    public String getdesignation() { return designation; }
}`,
      output: 'Before: Engineer\nDesignation changed for Rahim\nAfter: Senior Engineer\nDesignation change is not possible for Karim\nAfter: Engineer',
      html: '<p>The paper doesn’t say what the new designation is, so any reasonable change is accepted (a <code>String</code> parameter, e.g. <code>changedesignation(String newDesignation)</code>, is also fine; say so in one line).</p>'
    },
    traps: ['Writing <code>if (experience &gt; 5)</code> inside Employee doesn’t compile: experience is <b>private</b> in Member. Use <code>getExperience()</code>.', 'Without <code>super(...)</code> Java inserts <code>super()</code>, and Member has no no-arg constructor → compile error.'],
    tips: ['The same skeleton as the Lab Mid Person class: private fields + getters/setters in the parent, super(...) in the child.']
  });
})();

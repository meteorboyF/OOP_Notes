// Lab Problem Sets 05 (Shape2D hierarchy), 06 (OOP principles scenarios) and 07 (abstract classes & interfaces).
(function () {
  const { code } = OOP;
  const add = OOP.labAdd;

  // ====================================================================== PS05
  add('lm-ps5', [
    {
      id: 'p5-1', title: 'Shape2D → Rectangle, Circle, Triangle', short: 'Children reuse the parent’s area() / perimeter() through super',
      prompt: `<ul><li><b>Shape2D</b>: length, width (int); a 2-argument constructor; <code>area()</code> = length × width; <code>perimeter()</code> = 2 × (length + width).</li>
<li><b>Rectangle extends Shape2D</b>: a constructor using the parent’s constructor; area()/perimeter() only if necessary; <code>diagonal()</code>.</li>
<li><b>Circle extends Shape2D</b> (length = width = radius): a 1-parameter constructor; area() and perimeter() that <b>use the parent’s</b> area() and perimeter().</li>
<li><b>Triangle extends Shape2D</b> (length = base, width = height, right-angled): a 2-parameter constructor; area() and perimeter() that use the parent’s methods.</li></ul>`,
      idea: `<p>The trick is to express each formula in terms of the parent’s result:</p><ul>
<li>Rectangle: the parent’s formulas are already right, so <b>don’t override</b> (“if necessary”).</li>
<li>Circle: parent area = r × r → πr² = <code>Math.PI * super.area()</code>. Parent perimeter = 2(r + r) = 4r → 2πr = <code>Math.PI / 2 * super.perimeter()</code>.</li>
<li>Triangle: area = <code>0.5 * super.area()</code>. Parent perimeter / 2 = base + height; add the hypotenuse √(b² + h²).</li></ul>`,
      code: code`
class Shape2D {
    int length, width;

    Shape2D(int length, int width) {
        this.length = length;
        this.width = width;
    }
    double area() { return length * width; }
    double perimeter() { return 2 * (length + width); }
}

class Rectangle extends Shape2D {
    Rectangle(int length, int width) { super(length, width); }
    // area() and perimeter() are inherited: no need to override
    double diagonal() { return Math.sqrt(length * length + width * width); }
}

class Circle extends Shape2D {
    int radius;

    Circle(int radius) {
        super(radius, radius);
        this.radius = radius;
    }
    @Override
    double area() { return Math.PI * super.area(); }            // π · r · r
    @Override
    double perimeter() { return Math.PI / 2 * super.perimeter(); }  // π/2 · 4r = 2πr
}

class Triangle extends Shape2D {
    Triangle(int base, int height) { super(base, height); }
    @Override
    double area() { return 0.5 * super.area(); }
    @Override
    double perimeter() {
        double hyp = Math.sqrt(length * length + width * width);
        return super.perimeter() / 2 + hyp;                       // base + height + hypotenuse
    }
}

public class Main {
    public static void main(String[] args) {
        Rectangle r = new Rectangle(3, 4);
        System.out.println("Rectangle area " + r.area() + ", perimeter " + r.perimeter() + ", diagonal " + r.diagonal());
        Circle c = new Circle(2);
        System.out.printf("Circle area %.2f, perimeter %.2f%n", c.area(), c.perimeter());
        Triangle t = new Triangle(3, 4);
        System.out.println("Triangle area " + t.area() + ", perimeter " + t.perimeter());

        Shape2D[] shapes = {r, c, t};
        double total = 0;
        for (Shape2D s : shapes) total += s.area();
        System.out.printf("Total area %.2f%n", total);
    }
}`,
      explain: '<p>A 3-4-5 triangle: area 6.0, perimeter 3 + 4 + 5 = 12.0. The Shape2D[] loop is polymorphic: each element uses its own area().</p>'
    },
    {
      id: 'p5-2', title: 'Shape3D → Sphere, Cuboid', short: 'volume() from the parent’s area(); multi-level inheritance',
      prompt: `<ul><li><b>Shape3D extends Shape2D</b>: adds height; a 3-parameter constructor using the parent’s; <code>volume()</code> using the parent’s area(); <code>surfaceArea()</code> = 2(lw + wh + hl).</li>
<li><b>Sphere extends Shape3D</b>: a 1-parameter (radius) constructor; volume() and surfaceArea() that use the parent’s.</li>
<li><b>Cuboid extends Shape3D</b>: a 3-parameter constructor; volume() and surfaceArea() that use the parent’s.</li></ul>`,
      idea: '<p>Sphere passes r three times. Parent volume = r³ → 4/3 πr³ = <code>4.0 / 3 * Math.PI * super.volume()</code>. Parent surface = 2(3r²) = 6r² → 4πr² = <code>2 * Math.PI / 3 * super.surfaceArea()</code>. Cuboid’s formulas match the parent’s, so it just returns <code>super.volume()</code>.</p>',
      code: code`
class Shape2D {
    int length, width;
    Shape2D(int length, int width) {
        this.length = length;
        this.width = width;
    }
    double area() { return length * width; }
    double perimeter() { return 2 * (length + width); }
}

class Shape3D extends Shape2D {
    int height;

    Shape3D(int length, int width, int height) {
        super(length, width);
        this.height = height;
    }
    double volume() { return area() * height; }               // uses the parent's area()
    double surfaceArea() {
        return 2 * (length * width + width * height + height * length);
    }
}

class Sphere extends Shape3D {
    Sphere(int radius) { super(radius, radius, radius); }
    @Override
    double volume() { return 4.0 / 3 * Math.PI * super.volume(); }        // 4/3 π r³
    @Override
    double surfaceArea() { return 2 * Math.PI / 3 * super.surfaceArea(); } // 2π/3 · 6r² = 4πr²
}

class Cuboid extends Shape3D {
    Cuboid(int length, int width, int height) { super(length, width, height); }
    @Override
    double volume() { return super.volume(); }
    @Override
    double surfaceArea() { return super.surfaceArea(); }
}

public class Main {
    public static void main(String[] args) {
        Cuboid cu = new Cuboid(3, 2, 4);
        System.out.println("Cuboid volume " + cu.volume() + ", surface " + cu.surfaceArea());
        Sphere sp = new Sphere(3);
        System.out.printf("Sphere volume %.2f, surface %.2f%n", sp.volume(), sp.surfaceArea());

        Shape3D[] solids = {cu, sp, new Shape3D(1, 2, 3)};
        for (Shape3D s : solids)
            System.out.printf("%s: %.2f%n", s.getClass().getSimpleName(), s.volume());
    }
}`,
      explain: '<p>Cuboid (3, 2, 4): volume = 6 × 4 = 24.0, surface = 2(6 + 8 + 12) = 52.0. Sphere r = 3: 4/3 π · 27 ≈ 113.10, 4π · 9 ≈ 113.10 (equal only for r = 3). <code>getClass().getSimpleName()</code> prints the real class name of each object.</p>'
    }
  ]);

  // ====================================================================== PS06
  add('lm-ps6', [
    {
      id: 'p6-1', title: '1. Bank account management', short: 'Savings (compound) vs Current (simple − fee) interest',
      prompt: '<p>BankAccount (private accountNumber, balance; validating setBalance, deposit, withdraw, summary(), calculateInterest(months) returning 0). SavingsAccount (annualRate, monthly compounding) and CurrentAccount (annualRate, monthlyFee, simple interest minus fees) override calculateInterest. Main: create both, valid/invalid deposits and withdrawals, 6-month interest and projected balance, then a BankAccount[] loop.</p>',
      idea: '<p>The children can’t touch the private balance, so they use <code>getBalance()</code> inside their formulas. deposit/withdraw validate and print a message when rejected.</p>',
      code: code`
class BankAccount {
    private String accountNumber;
    private double balance;

    BankAccount(String accountNumber, double balance) {
        this.accountNumber = accountNumber;
        setBalance(balance);
    }
    public double getBalance() { return balance; }
    public String getAccountNumber() { return accountNumber; }
    public void setBalance(double balance) {
        if (balance >= 0) this.balance = balance;
        else System.out.println("Balance cannot be negative");
    }
    public void deposit(double amt) {
        if (amt > 0) balance += amt;
        else System.out.println("Invalid deposit: " + amt);
    }
    public void withdraw(double amt) {
        if (amt > 0 && amt <= balance) balance -= amt;
        else System.out.println("Withdrawal of " + amt + " refused");
    }
    public double calculateInterest(int months) { return 0; }
    public String summary() {
        return String.format("%s [%s] balance %.2f", getClass().getSimpleName(), accountNumber, balance);
    }
}

class SavingsAccount extends BankAccount {
    private double annualRate;
    SavingsAccount(String no, double balance, double annualRate) {
        super(no, balance);
        this.annualRate = annualRate;
    }
    @Override
    public double calculateInterest(int months) {
        return getBalance() * (Math.pow(1 + annualRate / 12, months) - 1);
    }
}

class CurrentAccount extends BankAccount {
    private double monthlyFee, annualRate;
    CurrentAccount(String no, double balance, double annualRate, double monthlyFee) {
        super(no, balance);
        this.annualRate = annualRate;
        this.monthlyFee = monthlyFee;
    }
    @Override
    public double calculateInterest(int months) {
        return getBalance() * (annualRate / 12) * months - monthlyFee * months;
    }
}

public class Main {
    public static void main(String[] args) {
        SavingsAccount s = new SavingsAccount("S-001", 50000, 0.04);
        CurrentAccount c = new CurrentAccount("C-001", 20000, 0.01, 100);

        s.deposit(5000);
        s.deposit(-200);
        c.withdraw(25000);
        c.withdraw(5000);

        System.out.printf("Savings 6-month interest %.2f, projected %.2f%n", s.calculateInterest(6), s.getBalance() + s.calculateInterest(6));
        System.out.printf("Current 6-month interest %.2f, projected %.2f%n", c.calculateInterest(6), c.getBalance() + c.calculateInterest(6));

        BankAccount[] accounts = {s, c};
        for (BankAccount a : accounts)
            System.out.printf("%s, interest(6) = %.2f%n", a.summary(), a.calculateInterest(6));
    }
}`,
      explain: '<p>The current account’s interest is negative: 15000 × 0.01/12 × 6 = 75, minus 600 in fees = −525. <code>a.calculateInterest(6)</code> in the loop runs each subclass’s formula.</p>'
    },
    {
      id: 'p6-2', title: '2. Employee hierarchy', short: 'role() / totalComp() overridden; raise via setter',
      prompt: '<p>Employee (private name, baseSalary ≥ 0; role() "Employee"; totalComp() = baseSalary). Manager (department, allowance) and Developer (language, bonus) override role() and totalComp(). Main: 1 Manager + 2 Developers in an Employee[]; print role and totalComp polymorphically; raise one developer’s salary with the setter and print before/after.</p>',
      idea: '<p>baseSalary is private in Employee, so the overrides use <code>getBaseSalary()</code>.</p>',
      code: code`
class Employee {
    private String name;
    private double baseSalary;

    Employee(String name, double baseSalary) {
        this.name = name;
        setBaseSalary(baseSalary);
    }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public double getBaseSalary() { return baseSalary; }
    public void setBaseSalary(double s) {
        if (s >= 0) baseSalary = s;
        else System.out.println("Invalid salary " + s);
    }
    public String role() { return "Employee"; }
    public double totalComp() { return baseSalary; }
}

class Manager extends Employee {
    private String department;
    private double allowance;
    Manager(String name, double baseSalary, String department, double allowance) {
        super(name, baseSalary);
        this.department = department;
        this.allowance = allowance;
    }
    @Override public String role() { return "Manager"; }
    @Override public double totalComp() { return getBaseSalary() + allowance; }
}

class Developer extends Employee {
    private String language;
    private double bonus;
    Developer(String name, double baseSalary, String language, double bonus) {
        super(name, baseSalary);
        this.language = language;
        this.bonus = bonus;
    }
    @Override public String role() { return "Developer"; }
    @Override public double totalComp() { return getBaseSalary() + bonus; }
}

public class Main {
    public static void main(String[] args) {
        Employee[] staff = {
            new Manager("Nadia", 90000, "Sales", 15000),
            new Developer("Rahim", 70000, "Java", 8000),
            new Developer("Sumi", 65000, "Python", 6000)
        };
        for (Employee e : staff)
            System.out.println(e.getName() + " (" + e.role() + "): " + e.totalComp());

        Employee dev = staff[1];
        System.out.println("Before raise: " + dev.getBaseSalary());
        dev.setBaseSalary(-5);
        dev.setBaseSalary(80000);
        System.out.println("After raise: " + dev.getBaseSalary() + ", total " + dev.totalComp());
    }
}`,
      explain: '<p>Through an <code>Employee</code> reference, role() and totalComp() still run the Manager/Developer versions (dynamic binding).</p>'
    },
    {
      id: 'p6-3', title: '3. Vehicle rental system', short: 'quote(days): Car discount, Bike 15% cheaper, Truck +500',
      prompt: '<p>Vehicle (private plate, baseRate; quote(days) = days × baseRate, 0 if days ≤ 0; type()). Car: 10% off for ≥ 7 days. Bike: always 0.85×. Truck: +500. Main: a Vehicle[] with one of each; print type and quote for 3 and 7 days; show days = 0 returns 0.</p>',
      idea: '<p>Every override should first apply the days ≤ 0 rule. Reuse the parent: <code>super.quote(days)</code> already returns 0 for invalid days, so <code>0.9 * super.quote(days)</code> is still 0.</p>',
      code: code`
class Vehicle {
    private String plate;
    private double baseRate;

    Vehicle(String plate, double baseRate) {
        this.plate = plate;
        setBaseRate(baseRate);
    }
    public String getPlate() { return plate; }
    public double getBaseRate() { return baseRate; }
    public void setBaseRate(double r) { if (r >= 0) baseRate = r; }
    public double quote(int days) {
        if (days <= 0) return 0;
        return days * baseRate;
    }
    public String type() { return "Vehicle"; }
}

class Car extends Vehicle {
    Car(String plate, double rate) { super(plate, rate); }
    @Override
    public double quote(int days) {
        return days >= 7 ? 0.9 * super.quote(days) : super.quote(days);
    }
    @Override public String type() { return "Car"; }
}

class Bike extends Vehicle {
    Bike(String plate, double rate) { super(plate, rate); }
    @Override public double quote(int days) { return 0.85 * super.quote(days); }
    @Override public String type() { return "Bike"; }
}

class Truck extends Vehicle {
    Truck(String plate, double rate) { super(plate, rate); }
    @Override
    public double quote(int days) {
        if (days <= 0) return 0;
        return super.quote(days) + 500;
    }
    @Override public String type() { return "Truck"; }
}

public class Main {
    public static void main(String[] args) {
        Vehicle[] fleet = { new Car("DHA-1234", 3000), new Bike("DHA-55", 800), new Truck("CTG-900", 5000) };
        int[] plans = {3, 7, 0};
        for (int days : plans) {
            System.out.println("For " + days + " day(s):");
            for (Vehicle v : fleet)
                System.out.printf("  %-5s %-9s %.2f%n", v.type(), v.getPlate(), v.quote(days));
        }
    }
}`,
      explain: '<p>For 7 days the car is 0.9 × 21000 = 18900. Truck must check days ≤ 0 itself, otherwise it would charge the flat 500 for 0 days.</p>'
    },
    {
      id: 'p6-4', title: '4. Library book management', short: 'Constructor overloading + issue() / returnBook() state',
      prompt: '<p>Book (private title, author, issued). Book(title) → author "Unknown"; Book(title, author); issued = false by default. issue() and returnBook() change the state or print "Book already issued: &lt;title&gt;" / "Book is not issued: &lt;title&gt;". getDetails(). Main: 3 books (two constructors), issue two, issue one again, return one, print all.</p>',
      idea: '<p>A boolean field starts as false automatically. The second constructor is the “full” one; the first calls it with <code>this(title, "Unknown")</code>.</p>',
      code: code`
class Book {
    private String title;
    private String author;
    private boolean issued;      // false by default

    Book(String title) { this(title, "Unknown"); }
    Book(String title, String author) {
        this.title = title;
        this.author = author;
    }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }
    public boolean isIssued() { return issued; }
    public void setIssued(boolean issued) { this.issued = issued; }

    public void issue() {
        if (!issued) issued = true;
        else System.out.println("Book already issued: " + title);
    }
    public void returnBook() {
        if (issued) issued = false;
        else System.out.println("Book is not issued: " + title);
    }
    public String getDetails() {
        return "Title: " + title + ", Author: " + author + ", Issued: " + issued;
    }
}

public class Main {
    public static void main(String[] args) {
        Book[] books = { new Book("Gitanjali"), new Book("Clean Code", "Robert Martin"), new Book("Lalsalu") };
        for (Book b : books) System.out.println(b.getDetails());

        books[0].issue();
        books[1].issue();
        books[1].issue();        // already issued
        books[0].returnBook();
        books[2].returnBook();   // never issued

        System.out.println("After changes:");
        for (Book b : books) System.out.println(b.getDetails());
    }
}`,
      explain: '<p>For a boolean field the getter is conventionally named <code>isIssued()</code>.</p>'
    },
    {
      id: 'p6-5', title: '5. Shape area calculator', short: 'Overridden area() vs overloaded area(int), area(int, int)',
      prompt: '<p>Shape (area() = 0, name() = "Shape"). Rectangle (length, width; a 2-arg and a no-arg constructor; overloads <code>int area(int side)</code>, <code>int area(int l, int w)</code>; overrides <code>double area()</code>), Circle, Triangle. Main: Shape[] {Rectangle(4,6), Circle(3), Triangle(5,2)}; print name and area; call <code>new Rectangle().area(5)</code> and <code>new Rectangle().area(3, 7)</code>.</p>',
      idea: '<p>Three methods called area in one class: <code>area()</code> overrides Shape’s; <code>area(int)</code> and <code>area(int, int)</code> are overloads chosen by the compiler from the argument list. The overloads can’t be called through a Shape reference: Shape has no area(int).</p>',
      code: code`
class Shape {
    double area() { return 0; }
    String name() { return "Shape"; }
}

class Rectangle extends Shape {
    int length, width;
    Rectangle(int length, int width) { this.length = length; this.width = width; }
    Rectangle() { }
    int area(int side) { return side * side; }       // overload
    int area(int l, int w) { return l * w; }         // overload
    @Override double area() { return length * width; }
    @Override String name() { return "Rectangle"; }
}

class Circle extends Shape {
    double radius;
    Circle(double radius) { this.radius = radius; }
    @Override double area() { return Math.PI * radius * radius; }
    @Override String name() { return "Circle"; }
}

class Triangle extends Shape {
    double base, height;
    Triangle(double base, double height) { this.base = base; this.height = height; }
    @Override double area() { return 0.5 * base * height; }
    @Override String name() { return "Triangle"; }
}

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Rectangle(4, 6), new Circle(3), new Triangle(5, 2) };
        for (Shape s : shapes)
            System.out.printf("%s: %.2f%n", s.name(), s.area());

        System.out.println("Square area(5): " + new Rectangle().area(5));
        System.out.println("Rectangle area(3, 7): " + new Rectangle().area(3, 7));
        // shapes[0].area(5);   // ERROR: Shape has no area(int)
    }
}`,
      explain: '<p><b>Overriding</b> is chosen at run time by the object; <b>overloading</b> at compile time by the arguments. The commented line fails because the compiler only looks at the reference type (Shape).</p>'
    },
    {
      id: 'p6-6', title: '6. School system', short: 'Person → Student / Teacher, describe(), age validation',
      prompt: '<p>Person (private name, age; setter validates 0 &lt; age &lt; 120; describe()). Student (grade) and Teacher (subject) call super(name, age) and override describe(). Main: one of each, test valid and invalid ages, Person[] loop.</p>',
      idea: '<p>Reuse the parent text with <code>super.describe()</code> and append the extra field.</p>',
      code: code`
class Person {
    private String name;
    private int age;
    Person(String name, int age) { this.name = name; setAge(age); }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getAge() { return age; }
    public void setAge(int age) {
        if (age > 0 && age < 120) this.age = age;
        else System.out.println("Invalid age " + age + " for " + name);
    }
    public String describe() { return name + " (" + age + ")"; }
}

class Student extends Person {
    String grade;
    Student(String name, int age, String grade) { super(name, age); this.grade = grade; }
    @Override public String describe() { return "Student " + super.describe() + ", grade " + grade; }
}

class Teacher extends Person {
    String subject;
    Teacher(String name, int age, String subject) { super(name, age); this.subject = subject; }
    @Override public String describe() { return "Teacher " + super.describe() + ", teaches " + subject; }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Mitu", 15, "Class 10");
        Teacher t = new Teacher("Mr. Hasan", 42, "Physics");
        s.setAge(-3);
        s.setAge(16);
        t.setAge(130);
        Person[] people = {s, t};
        for (Person p : people) System.out.println(p.describe());
    }
}`,
      explain: '<p>Only the valid change (16) is applied; Mr. Hasan stays 42.</p>'
    },
    {
      id: 'p6-7', title: '7. Online payment system', short: 'pay(1000) with different fees',
      prompt: '<p>Payment.pay(amount) returns a generic receipt. CreditCard: × 1.02. PayPal: × 1.03 + 5. Cash: exact. Store in a Payment[], call pay(1000) and compare totals.</p>',
      idea: '<p>Each override returns a String receipt; Main only prints the return values.</p>',
      code: code`
class Payment {
    String pay(double amount) { return String.format("Paid %.2f", amount); }
}
class CreditCardPayment extends Payment {
    @Override String pay(double amount) { return String.format("Credit card: %.2f + 2%% fee = %.2f", amount, amount * 1.02); }
}
class PayPalPayment extends Payment {
    @Override String pay(double amount) { return String.format("PayPal: %.2f + 3%% + 5 = %.2f", amount, amount * 1.03 + 5); }
}
class CashPayment extends Payment {
    @Override String pay(double amount) { return String.format("Cash: %.2f", amount); }
}

public class Main {
    public static void main(String[] args) {
        Payment[] methods = { new CreditCardPayment(), new PayPalPayment(), new CashPayment(), new Payment() };
        for (Payment p : methods) System.out.println(p.pay(1000));
    }
}`,
      explain: '<p>In <code>String.format</code>, a literal percent sign is written <code>%%</code>.</p>'
    },
    {
      id: 'p6-8', title: '8. Animal sound simulation', short: 'Animal[] + static chorus(Animal[])',
      prompt: '<p>Animal.makeSound() = "Some sound"; Dog, Cat, Cow override it. A mixed Animal[]; loop and print; a static helper <code>chorus(Animal[])</code> in the Main class.</p>',
      idea: '<p>A static method in Main can be called directly from main without an object.</p>',
      code: code`
class Animal { String makeSound() { return "Some sound"; } }
class Dog extends Animal { @Override String makeSound() { return "Woof"; } }
class Cat extends Animal { @Override String makeSound() { return "Meow"; } }
class Cow extends Animal { @Override String makeSound() { return "Moo"; } }

public class Main {
    static void chorus(Animal[] animals) {
        StringBuilder sb = new StringBuilder("Chorus:");
        for (Animal a : animals) sb.append(" ").append(a.makeSound());
        System.out.println(sb);
    }

    public static void main(String[] args) {
        Animal[] animals = { new Dog(), new Cat(), new Cow(), new Dog(), new Animal() };
        for (Animal a : animals)
            System.out.println(a.getClass().getSimpleName() + ": " + a.makeSound());
        chorus(animals);
    }
}`,
      explain: '<p>Without StringBuilder, <code>System.out.print(a.makeSound() + " ")</code> in a loop works too.</p>'
    },
    {
      id: 'p6-9', title: '9. University staff system', short: 'Staff → Professor / Clerk, staffSummary, instanceof',
      prompt: '<p>Staff (private id &gt; 0, name not empty; displayRole()). Professor (field) and Clerk (desk) override displayRole(). Main: create one of each, rename with the setter (one invalid), Staff[] loop, a static <code>staffSummary(Staff[])</code>, then a bigger array with 2 more staff, and the bonus: typecasting with instanceof.</p>',
      idea: '<p>Arrays have a fixed size, so “update the array” means making a new, larger array and copying the references across.</p>',
      code: code`
class Staff {
    private int id;
    private String name;
    Staff(int id, String name) { setId(id); setName(name); }
    public int getId() { return id; }
    public void setId(int id) { if (id > 0) this.id = id; else System.out.println("Invalid id " + id); }
    public String getName() { return name; }
    public void setName(String name) {
        if (name != null && !name.isEmpty()) this.name = name;
        else System.out.println("Name cannot be empty");
    }
    public String displayRole() { return "Staff " + name + ", ID: " + id; }
}

class Professor extends Staff {
    String field;
    Professor(int id, String name, String field) { super(id, name); this.field = field; }
    @Override public String displayRole() { return "Professor " + getName() + ", ID: " + getId() + ", Field: " + field; }
}

class Clerk extends Staff {
    String desk;
    Clerk(int id, String name, String desk) { super(id, name); this.desk = desk; }
    @Override public String displayRole() { return "Clerk " + getName() + ", ID: " + getId() + ", Desk: " + desk; }
}

public class Main {
    static void staffSummary(Staff[] staffMembers) {
        System.out.println("--- Staff summary (" + staffMembers.length + ") ---");
        for (int i = 0; i < staffMembers.length; i++)
            System.out.println((i + 1) + ". " + staffMembers[i].displayRole());
    }

    public static void main(String[] args) {
        Professor p = new Professor(1, "Dr. Rahman", "AI");
        Clerk c = new Clerk(2, "Jamal", "D-12");
        System.out.println(c.displayRole());
        c.setName("");
        c.setName("Jamal Uddin");
        System.out.println(c.displayRole());

        Staff[] staff = {p, c};
        staffSummary(staff);

        Staff[] bigger = new Staff[4];
        for (int i = 0; i < staff.length; i++) bigger[i] = staff[i];
        bigger[2] = new Professor(3, "Dr. Sultana", "Networks");
        bigger[3] = new Clerk(4, "Karim", "D-07");
        staffSummary(bigger);

        for (Staff s : bigger) {
            if (s instanceof Professor) System.out.println(s.getName() + " researches " + ((Professor) s).field);
            else if (s instanceof Clerk) System.out.println(s.getName() + " sits at desk " + ((Clerk) s).desk);
        }
    }
}`,
      explain: '<p><code>((Professor) s).field</code>: the cast lets you reach a child-only field. Without the instanceof check, casting a Clerk to Professor would throw ClassCastException.</p>'
    },
    {
      id: 'p6-10', title: '10. Calculator (overloading)', short: 'add(int,int), add(double,double), add(int,int,int), add(int[])',
      prompt: '<p>Overload <code>add</code> for (int, int), (double, double), (int, int, int), (int[]), (double[]). Call each, then <code>add(5, 6.0)</code> and explain why <code>add(5, 6, 7.0)</code> doesn’t compile.</p>',
      idea: '<p>Overload resolution: exact match first, then widening (int → double). add(5, 6.0): no (int, double) version, but 5 widens to double → add(double, double). add(5, 6, 7.0): the only 3-parameter version takes ints, and a double can’t narrow to int automatically → compile error.</p>',
      code: code`
class Calculator {
    int add(int a, int b) { return a + b; }
    double add(double a, double b) { return a + b; }
    int add(int a, int b, int c) { return a + b + c; }
    int add(int[] nums) {
        int sum = 0;
        for (int n : nums) sum += n;
        return sum;
    }
    double add(double[] nums) {
        double sum = 0;
        for (double n : nums) sum += n;
        return sum;
    }
}

public class Main {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        System.out.println(calc.add(2, 3));
        System.out.println(calc.add(2.5, 3.7));
        System.out.println(calc.add(1, 2, 3));
        System.out.println(calc.add(new int[]{1, 2, 3, 4, 5}));
        System.out.println(calc.add(new double[]{1.5, 2.5}));
        System.out.println(calc.add(5, 6.0));     // 5 is widened to 5.0 → add(double, double)
        // calc.add(5, 6, 7.0);  // ERROR: incompatible types: possible lossy conversion from double to int
    }
}`,
      explain: '<p>2.5 + 3.7 prints <code>6.2</code>. add(5, 6.0) prints <code>11.0</code> (a double).</p>'
    },
    {
      id: 'p6-11', title: '11. E-commerce product system', short: 'Product → Electronics / Clothing, discount, sort by price',
      prompt: '<p>Product (private id, name, price ≥ 0; details(); applyDiscount(percent)). Electronics (warrantyMonths) and Clothing (size) append to details(). Main: Product[] loop, 10% discount via the setter, an invalid negative price, more products, then print sorted by price.</p>',
      idea: '<p>Sorting an array of objects by a field: a simple bubble sort that swaps references when <code>a[j].getPrice() &gt; a[j+1].getPrice()</code>.</p>',
      code: code`
class Product {
    private int id;
    private String name;
    private double price;
    Product(int id, String name, double price) { this.id = id; this.name = name; setPrice(price); }
    public double getPrice() { return price; }
    public void setPrice(double price) {
        if (price >= 0) this.price = price;
        else System.out.println("Invalid price " + price + " for " + name);
    }
    public void applyDiscount(double percent) { setPrice(price * (1 - percent / 100)); }
    public String details() { return String.format("#%d %s %.2f Tk", id, name, price); }
}

class Electronics extends Product {
    int warrantyMonths;
    Electronics(int id, String name, double price, int w) { super(id, name, price); warrantyMonths = w; }
    @Override public String details() { return super.details() + ", Warranty: " + warrantyMonths + " months"; }
}

class Clothing extends Product {
    String size;
    Clothing(int id, String name, double price, String size) { super(id, name, price); this.size = size; }
    @Override public String details() { return super.details() + ", Size: " + size; }
}

public class Main {
    public static void main(String[] args) {
        Product[] items = { new Electronics(1, "Headphones", 3500, 12), new Clothing(2, "T-shirt", 800, "M") };
        for (Product p : items) System.out.println(p.details());

        items[0].setPrice(items[0].getPrice() * 0.9);
        items[1].setPrice(-100);
        for (Product p : items) System.out.println(p.details());

        Product[] all = { items[0], items[1], new Electronics(3, "Phone", 25000, 24), new Clothing(4, "Jacket", 2200, "L") };
        all[3].applyDiscount(50);
        for (int i = 0; i < all.length - 1; i++)
            for (int j = 0; j < all.length - 1 - i; j++)
                if (all[j].getPrice() > all[j + 1].getPrice()) {
                    Product tmp = all[j]; all[j] = all[j + 1]; all[j + 1] = tmp;
                }
        System.out.println("Sorted by price:");
        for (Product p : all) System.out.println("  " + p.details());
    }
}`,
      explain: '<p>applyDiscount goes through setPrice, so the validation also protects discounts.</p>'
    },
    {
      id: 'p6-12', title: '12. Transport ticket booking', short: 'Bus / Train / Flight fares, seat codes, static distance helper',
      prompt: '<p>Transport.bookTicket(from, to) returns a generic receipt. Bus (1.0/km), Train (0.5/km), Flight (3.0/km + 500 tax) override it with their own fare, seat code and format. A static <code>computeDistance(from, to)</code> with a fixed map (−1 for unknown cities). Book several routes in a loop, keep unique seat codes, and total the fares.</p>',
      idea: '<p>A <b>static counter</b> in Transport makes every seat code unique across all bookings. Each class also adds its fare to a static total.</p>',
      code: code`
class Transport {
    static int bookingNo = 0;
    static double totalFares = 0;

    static int computeDistance(String from, String to) {
        String key = from + "-" + to;
        if (key.equals("CityA-CityB") || key.equals("CityB-CityA")) return 100;
        if (key.equals("CityA-CityC") || key.equals("CityC-CityA")) return 250;
        if (key.equals("CityB-CityC") || key.equals("CityC-CityB")) return 180;
        return -1;
    }
    String bookTicket(String from, String to) { return "Ticket from " + from + " to " + to; }

    String book(String kind, String from, String to, double perKm, double extra, String seatPrefix) {
        int d = computeDistance(from, to);
        if (d < 0) return kind + ": unknown route " + from + " -> " + to;
        double fare = d * perKm + extra;
        totalFares += fare;
        bookingNo++;
        return String.format("%s %s->%s %d km, seat %s%03d, fare %.2f", kind, from, to, d, seatPrefix, bookingNo, fare);
    }
}
class Bus extends Transport {
    @Override String bookTicket(String from, String to) { return book("Bus", from, to, 1.0, 0, "B"); }
}
class Train extends Transport {
    @Override String bookTicket(String from, String to) { return book("Train", from, to, 0.5, 0, "T"); }
}
class Flight extends Transport {
    @Override String bookTicket(String from, String to) { return book("Flight", from, to, 3.0, 500, "F"); }
}

public class Main {
    public static void main(String[] args) {
        Transport[] options = { new Bus(), new Train(), new Flight() };
        String[][] routes = { {"CityA", "CityB"}, {"CityB", "CityC"}, {"CityA", "Mars"} };
        for (String[] r : routes)
            for (Transport t : options)
                System.out.println(t.bookTicket(r[0], r[1]));
        System.out.printf("Total fares collected: %.2f%n", Transport.totalFares);
    }
}`,
      explain: '<p><code>%03d</code> pads the booking number to 3 digits (B001). The unknown route returns an error message without crashing and without using a booking number.</p>'
    },
    {
      id: 'p6-13', title: '13. Sports team management', short: 'Player → CricketPlayer / FootballPlayer, totals, instanceof',
      prompt: '<p>Player (private name, age &gt; 0; stats()). CricketPlayer (runs, wickets) and FootballPlayer (goals, assists) override stats() and have setters. Main: 2 + 2 players in a Player[], update stats with setters (before/after), polymorphic stats(), a static <code>teamSummary</code>, totals of runs and goals, and instanceof messages.</p>',
      idea: '<p>To total runs, check <code>instanceof CricketPlayer</code> and cast, because runs exists only in the subclass.</p>',
      code: code`
class Player {
    private String name;
    private int age;
    Player(String name, int age) { this.name = name; setAge(age); }
    public String getName() { return name; }
    public int getAge() { return age; }
    public void setAge(int age) { if (age > 0) this.age = age; }
    public String stats() { return name + " (" + age + ")"; }
}

class CricketPlayer extends Player {
    private int runs, wickets;
    CricketPlayer(String n, int a, int runs, int wickets) { super(n, a); this.runs = runs; this.wickets = wickets; }
    public int getRuns() { return runs; }
    public void setRuns(int runs) { if (runs >= 0) this.runs = runs; }
    public void setWickets(int w) { if (w >= 0) wickets = w; }
    @Override public String stats() { return super.stats() + " runs " + runs + ", wickets " + wickets; }
}

class FootballPlayer extends Player {
    private int goals, assists;
    FootballPlayer(String n, int a, int goals, int assists) { super(n, a); this.goals = goals; this.assists = assists; }
    public int getGoals() { return goals; }
    public void setGoals(int g) { if (g >= 0) goals = g; }
    @Override public String stats() { return super.stats() + " goals " + goals + ", assists " + assists; }
}

public class Main {
    static void teamSummary(Player[] squad) {
        System.out.printf("%-10s | %s%n", "Type", "Stats");
        for (Player p : squad) System.out.printf("%-10s | %s%n", p.getClass().getSimpleName().replace("Player", ""), p.stats());
    }

    public static void main(String[] args) {
        Player[] squad = {
            new CricketPlayer("Shakib", 37, 7500, 300), new CricketPlayer("Mushfiq", 36, 7000, 0),
            new FootballPlayer("Jamal", 34, 12, 20), new FootballPlayer("Topu", 30, 5, 8)
        };
        CricketPlayer c = (CricketPlayer) squad[1];
        System.out.println("Before: " + c.stats());
        c.setRuns(7100);
        c.setWickets(-1);
        System.out.println("After:  " + c.stats());

        teamSummary(squad);

        int runs = 0, goals = 0;
        for (Player p : squad) {
            if (p instanceof CricketPlayer) {
                runs += ((CricketPlayer) p).getRuns();
                System.out.println(p.getName() + ": this player is a cricket specialist");
            } else if (p instanceof FootballPlayer) {
                goals += ((FootballPlayer) p).getGoals();
                System.out.println(p.getName() + ": this player is a football specialist");
            }
        }
        System.out.println("Total runs " + runs + ", total goals " + goals);
    }
}`,
      explain: '<p>setWickets(-1) is rejected, so wickets stays 0. <code>%-10s</code> left-aligns in a 10-character column.</p>'
    },
    {
      id: 'p6-14', title: '14. Smart device hierarchy', short: 'turnOn() overridden, call() overloaded, Tablet.browse()',
      prompt: '<p>Device (turnOn, turnOff). Phone overrides turnOn and overloads call(number) / call(number, minutes). Laptop overrides turnOn. Bonus: Tablet with browse(url), a static deviceStatus(Device[]), and typecasting to call the Phone’s call().</p>',
      idea: '<p>turnOff() is not overridden, so every device prints the same base message.</p>',
      code: code`
class Device {
    boolean on = false;
    void turnOn() { on = true; System.out.println("Device powering on..."); }
    void turnOff() { on = false; System.out.println("Device shutting down..."); }
}
class Phone extends Device {
    @Override void turnOn() { on = true; System.out.println("Phone booting with animation..."); }
    void call(String number) { System.out.println("Calling " + number + "..."); }
    void call(String number, int minutes) { System.out.println("Calling " + number + " for " + minutes + " minutes..."); }
}
class Laptop extends Device {
    @Override void turnOn() { on = true; System.out.println("Laptop starting OS..."); }
}
class Tablet extends Device {
    @Override void turnOn() { on = true; System.out.println("Tablet waking up..."); }
    void browse(String url) { System.out.println("Opening " + url); }
}

public class Main {
    static void deviceStatus(Device[] devices) {
        for (Device d : devices)
            System.out.println(d.getClass().getSimpleName() + " is " + (d.on ? "ON" : "OFF"));
    }

    public static void main(String[] args) {
        Device[] devices = { new Phone(), new Laptop(), new Tablet() };
        for (Device d : devices) d.turnOn();
        deviceStatus(devices);

        for (Device d : devices) {
            if (d instanceof Phone) {
                Phone p = (Phone) d;
                p.call("01711-000000");
                p.call("01711-000000", 5);
            } else if (d instanceof Tablet) {
                ((Tablet) d).browse("uiu.ac.bd");
            }
        }
        for (Device d : devices) d.turnOff();
        deviceStatus(devices);
    }
}`,
      explain: '<p><code>condition ? "ON" : "OFF"</code> picks the text from a boolean.</p>'
    },
    {
      id: 'p6-15', title: '15. Employee bonus calculation', short: 'protected baseSalary, bonus() overridden, threshold',
      prompt: '<p>Employee (private name, <b>protected</b> baseSalary; bonus() = 0; displayCompensation()). Permanent: 20% bonus. Contract: 5000 if baseSalary &gt; 30000, else 2000. Change salaries across the threshold, a static companyBonusReport, instanceof messages, increaseSalary(percent).</p>',
      idea: '<p><code>protected</code> means the subclasses can read baseSalary directly (unlike private). displayCompensation() calls bonus(), which is dynamically bound.</p>',
      code: code`
class Employee {
    private String name;
    protected double baseSalary;
    Employee(String name, double baseSalary) { this.name = name; this.baseSalary = baseSalary; }
    public String getName() { return name; }
    public double getBaseSalary() { return baseSalary; }
    public void setBaseSalary(double s) { if (s >= 0) baseSalary = s; }
    public void increaseSalary(double percent) { baseSalary += baseSalary * percent / 100; }
    public double bonus() { return 0; }
    public String displayCompensation() {
        return String.format("%s: base %.0f, bonus %.0f", name, baseSalary, bonus());
    }
}
class PermanentEmployee extends Employee {
    PermanentEmployee(String n, double s) { super(n, s); }
    @Override public double bonus() { return baseSalary * 0.20; }
}
class ContractEmployee extends Employee {
    ContractEmployee(String n, double s) { super(n, s); }
    @Override public double bonus() { return baseSalary > 30000 ? 5000 : 2000; }
}

public class Main {
    static void companyBonusReport(Employee[] staff) {
        double total = 0;
        for (Employee e : staff) total += e.bonus();
        System.out.printf("Total bonuses: %.0f%n", total);
    }

    public static void main(String[] args) {
        Employee[] staff = { new PermanentEmployee("Rina", 50000), new ContractEmployee("Tanvir", 28000) };
        for (Employee e : staff) System.out.println(e.displayCompensation());
        companyBonusReport(staff);

        staff[1].setBaseSalary(32000);        // crosses the threshold
        staff[0].increaseSalary(10);
        for (Employee e : staff) {
            System.out.println(e.displayCompensation());
            if (e instanceof ContractEmployee) System.out.println("  (contract staff)");
            else if (e instanceof PermanentEmployee) System.out.println("  (permanent staff)");
        }
        companyBonusReport(staff);
    }
}`,
      explain: '<p>Tanvir’s bonus jumps from 2000 to 5000 after crossing 30000. Rina: 55000 × 0.2 = 11000.</p>'
    },
    {
      id: 'p6-16', title: '16. Banking loan system (Scanner input)', short: 'Loan → HomeLoan / CarLoan EMI, validation, summary table',
      prompt: '<p>Loan (private amount &gt; 0, rate ≥ 0; calculateEMI() = 0; loanDetails()). HomeLoan: EMI = amount × rate / 12. CarLoan: amount × rate / 12 + 100. <b>Input</b> the amount and rate of one HomeLoan and one CarLoan, store them in a Loan[], print details and EMI, try invalid values, a static displayLoanSummary(Loan[]) and the total EMI.</p>',
      idea: '<p>Read the numbers with <code>nextDouble()</code>. Rate is entered as a fraction (0.08 = 8%).</p>',
      stdin: '5000000 0.08\n1500000 0.1',
      code: code`
import java.util.Scanner;

class Loan {
    private double amount, rate;
    Loan(double amount, double rate) { setAmount(amount); setRate(rate); }
    public double getAmount() { return amount; }
    public double getRate() { return rate; }
    public void setAmount(double a) { if (a > 0) amount = a; else System.out.println("Invalid amount " + a); }
    public void setRate(double r) { if (r >= 0) rate = r; else System.out.println("Invalid rate " + r); }
    public double calculateEMI() { return 0; }
    public String loanDetails() { return String.format("amount %.0f at %.1f%%", amount, rate * 100); }
}
class HomeLoan extends Loan {
    HomeLoan(double a, double r) { super(a, r); }
    @Override public double calculateEMI() { return getAmount() * getRate() / 12; }
}
class CarLoan extends Loan {
    CarLoan(double a, double r) { super(a, r); }
    @Override public double calculateEMI() { return getAmount() * getRate() / 12 + 100; }
}

public class Main {
    static void displayLoanSummary(Loan[] loans) {
        double total = 0;
        System.out.printf("%-9s %-22s %10s%n", "Type", "Details", "EMI");
        for (Loan l : loans) {
            System.out.printf("%-9s %-22s %10.2f%n", l.getClass().getSimpleName(), l.loanDetails(), l.calculateEMI());
            total += l.calculateEMI();
        }
        System.out.printf("Total EMI: %.2f%n", total);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Home loan amount and rate: ");
        HomeLoan h = new HomeLoan(sc.nextDouble(), sc.nextDouble());
        System.out.print("Car loan amount and rate: ");
        CarLoan c = new CarLoan(sc.nextDouble(), sc.nextDouble());
        System.out.println();

        Loan[] loans = {h, c};
        for (Loan l : loans) System.out.printf("%s, EMI %.2f%n", l.loanDetails(), l.calculateEMI());

        c.setAmount(-1000);
        h.setRate(-0.05);

        displayLoanSummary(loans);
        for (Loan l : loans)
            if (l instanceof HomeLoan) System.out.println("Home loan with benefits");
            else if (l instanceof CarLoan) System.out.println("Car loan: processing fee included");
    }
}`,
      explain: '<p>Both invalid updates are rejected, so the summary shows the original values.</p>'
    },
    {
      id: 'p6-17', title: '17. Online store checkout', short: 'Overridden calculateBill() + overloads (credit / debit)',
      prompt: '<p>Checkout (calculateBill(), checkoutDetails()). OnlineCheckout: items + shipping; overloads <code>calculateBill(String creditCard)</code> and <code>calculateBill(String debitCard, boolean applyReward)</code>. OfflineCheckout: items + tax, store location. Bonus: GiftCheckout with a wrapping fee.</p>',
      idea: '<p>Keep the item prices in a <code>double[]</code> in the base class with a helper <code>itemsTotal()</code>, so every subclass reuses it.</p>',
      code: code`
class Checkout {
    double[] prices;
    String payment = "N/A";
    Checkout(double[] prices) { this.prices = prices; }
    double itemsTotal() {
        double sum = 0;
        for (double p : prices) sum += p;
        return sum;
    }
    double calculateBill() { return itemsTotal(); }
    String checkoutDetails() { return String.format("Receipt: %.2f", calculateBill()); }
}

class OnlineCheckout extends Checkout {
    static final double SHIPPING = 60;
    OnlineCheckout(double[] prices) { super(prices); }
    @Override double calculateBill() { return itemsTotal() + SHIPPING; }
    double calculateBill(String creditCardNumber) {
        payment = "Credit card ****" + creditCardNumber.substring(creditCardNumber.length() - 4);
        return calculateBill() * 1.015;                       // 1.5% surcharge
    }
    double calculateBill(String debitCardNumber, boolean applyReward) {
        payment = "Debit card ****" + debitCardNumber.substring(debitCardNumber.length() - 4);
        return applyReward ? calculateBill() - 100 : calculateBill();   // 100 Tk cashback
    }
    @Override String checkoutDetails() { return String.format("Online order, paid by %s: %.2f", payment, calculateBill()); }
}

class OfflineCheckout extends Checkout {
    String store;
    OfflineCheckout(double[] prices, String store) { super(prices); this.store = store; payment = "Cash"; }
    @Override double calculateBill() { return itemsTotal() * 1.05; }      // 5% VAT, no shipping
    @Override String checkoutDetails() { return String.format("Store %s, %s: %.2f", store, payment, calculateBill()); }
}

class GiftCheckout extends OnlineCheckout {
    GiftCheckout(double[] prices) { super(prices); }
    @Override double calculateBill() { return super.calculateBill() + 50; }   // wrapping
}

public class Main {
    public static void main(String[] args) {
        double[] cart = {1200, 450.5, 99.5};
        Checkout[] orders = { new OnlineCheckout(cart), new OfflineCheckout(cart, "Dhanmondi"), new GiftCheckout(cart) };
        for (Checkout c : orders) {
            System.out.printf("%s bill: %.2f%n", c.getClass().getSimpleName(), c.calculateBill());
            System.out.println("  " + c.checkoutDetails());
        }
        OnlineCheckout on = (OnlineCheckout) orders[0];
        System.out.printf("Credit: %.2f%n", on.calculateBill("4111222233334444"));
        System.out.printf("Debit with reward: %.2f%n", on.calculateBill("5555666677778888", true));
        System.out.println(on.checkoutDetails());
    }
}`,
      explain: '<p>GiftCheckout extends OnlineCheckout and calls <code>super.calculateBill()</code> (items + shipping), then adds 50. Note that the overloads call the overridden <code>calculateBill()</code>, so for a GiftCheckout they would include the wrapping fee too.</p>'
    },
    {
      id: 'p6-18', title: '18. University course management', short: 'Course → OnlineCourse / OfflineCourse, fees, setters',
      prompt: '<p>Course (courseName, courseCode; getDetails()). OnlineCourse (platform, durationWeeks) and OfflineCourse (classroom, schedule) override getDetails(). Bonus: static courseSummary, instanceof messages, setters, and an overridden calculateFees().</p>',
      idea: '<p>Same pattern as the others: super(...) for the shared fields, super.getDetails() + the extra text.</p>',
      code: code`
class Course {
    String courseName;
    int courseCode;
    Course(String courseName, int courseCode) { this.courseName = courseName; this.courseCode = courseCode; }
    String getDetails() { return courseCode + " " + courseName; }
    double calculateFees() { return 0; }
}
class OnlineCourse extends Course {
    String platform;
    int durationWeeks;
    OnlineCourse(String n, int c, String platform, int weeks) { super(n, c); this.platform = platform; durationWeeks = weeks; }
    void setDurationWeeks(int w) { if (w > 0) durationWeeks = w; }
    @Override String getDetails() { return super.getDetails() + " [online: " + platform + ", " + durationWeeks + " weeks]"; }
    @Override double calculateFees() { return durationWeeks * 500; }
}
class OfflineCourse extends Course {
    String classroom, schedule;
    OfflineCourse(String n, int c, String room, String schedule) { super(n, c); classroom = room; this.schedule = schedule; }
    void setSchedule(String s) { schedule = s; }
    @Override String getDetails() { return super.getDetails() + " [room " + classroom + ", " + schedule + "]"; }
    @Override double calculateFees() { return 3 * 6500; }
}

public class Main {
    static void courseSummary(Course[] courses) {
        for (Course c : courses) System.out.printf("%-55s fee %8.1f%n", c.getDetails(), c.calculateFees());
    }
    public static void main(String[] args) {
        Course[] courses = {
            new OnlineCourse("Machine Learning", 4891, "Coursera", 11),
            new OfflineCourse("OOP", 1115, "B101", "Sun/Tue 8:30"),
            new OnlineCourse("Web Dev", 3522, "Udemy", 6)
        };
        courseSummary(courses);
        ((OnlineCourse) courses[2]).setDurationWeeks(8);
        ((OfflineCourse) courses[1]).setSchedule("Sat/Mon 11:10");
        for (Course c : courses) {
            System.out.println(c.getDetails());
            if (c instanceof OnlineCourse) System.out.println("  Platform: " + ((OnlineCourse) c).platform);
            else System.out.println("  Classroom: " + ((OfflineCourse) c).classroom);
        }
    }
}`,
      explain: '<p>The setters are child-only, so they need casts through the Course[] array.</p>'
    },
    {
      id: 'p6-19', title: '19. Hospital system', short: 'Person → Patient / Doctor, consult(Patient), validation',
      prompt: '<p>Person (private name non-empty, age &gt; 0; displayInfo()). Patient (disease), Doctor (specialization) override displayInfo(). Main: a Person[] loop, invalid setter values, a static hospitalSummary, instanceof messages, and Doctor.consult(Patient).</p>',
      idea: '<p>consult takes a Patient parameter and uses its getter and field: one object working with another.</p>',
      code: code`
class Person {
    private String name;
    private int age;
    Person(String name, int age) { setName(name); setAge(age); }
    public String getName() { return name; }
    public void setName(String n) { if (n != null && !n.isEmpty()) name = n; else System.out.println("Name cannot be empty"); }
    public int getAge() { return age; }
    public void setAge(int a) { if (a > 0) age = a; else System.out.println("Invalid age " + a); }
    public String displayInfo() { return "Name: " + name + ", Age: " + age; }
}
class Patient extends Person {
    String disease;
    Patient(String n, int a, String disease) { super(n, a); this.disease = disease; }
    @Override public String displayInfo() { return super.displayInfo() + ", Disease: " + disease; }
}
class Doctor extends Person {
    String specialization;
    Doctor(String n, int a, String s) { super(n, a); specialization = s; }
    @Override public String displayInfo() { return super.displayInfo() + ", Specialization: " + specialization; }
    void consult(Patient p) { System.out.println(getName() + " is consulting " + p.getName() + " for " + p.disease); }
}

public class Main {
    static void hospitalSummary(Person[] all) {
        System.out.println("=== Hospital summary ===");
        for (Person p : all) {
            System.out.println(p.displayInfo());
            if (p instanceof Patient) System.out.println("  -> Patient requires special care");
            else if (p instanceof Doctor) System.out.println("  -> Doctor available for consultation");
        }
    }
    public static void main(String[] args) {
        Person[] all = { new Patient("Rafiq", 60, "Diabetes"), new Doctor("Dr. Nasrin", 45, "Endocrinology"), new Patient("Lima", 8, "Asthma") };
        all[2].setAge(-8);
        all[0].setName("");
        all[2].setAge(9);
        hospitalSummary(all);
        ((Doctor) all[1]).consult((Patient) all[0]);
    }
}`,
      explain: '<p>Both invalid updates print an error and keep the old value.</p>'
    },
    {
      id: 'p6-20', title: '20. Vehicle workshop', short: 'repair() overridden + repair(part), repair(part, cost) overloaded',
      prompt: '<p>Workshop.repair(). CarWorkshop overrides repair() and overloads repair(part), repair(part, cost). BikeWorkshop overrides repair() and adds repair(part, urgent). Bonus: static performWorkshop, cost validation, estimateCost(String[], int[]).</p>',
      idea: '<p>Two overloads with two parameters still differ: (String, int) vs (String, boolean), and they are in different classes.</p>',
      code: code`
class Workshop {
    void repair() { System.out.println("General vehicle repair in progress..."); }
}
class CarWorkshop extends Workshop {
    @Override void repair() { System.out.println("Car repair started..."); }
    void repair(String partName) { System.out.println("Repairing " + partName + " in car..."); }
    void repair(String partName, int cost) {
        if (cost < 0) System.out.println("Invalid cost for " + partName);
        else System.out.println("Repairing " + partName + " in car with cost " + cost);
    }
    int estimateCost(String[] parts, int[] costs) {
        int total = 0;
        for (int i = 0; i < parts.length; i++) {
            System.out.println("  " + parts[i] + ": " + costs[i]);
            total += costs[i];
        }
        return total;
    }
}
class BikeWorkshop extends Workshop {
    @Override void repair() { System.out.println("Bike repair started..."); }
    void repair(String partName, boolean urgent) {
        System.out.println((urgent ? "URGENT: " : "") + "Repairing " + partName + " in bike...");
    }
}

public class Main {
    static void performWorkshop(Workshop[] workshops) {
        for (Workshop w : workshops) w.repair();
    }
    public static void main(String[] args) {
        Workshop[] shops = { new CarWorkshop(), new BikeWorkshop(), new Workshop() };
        performWorkshop(shops);

        CarWorkshop car = (CarWorkshop) shops[0];
        car.repair("brake pads");
        car.repair("gearbox", 12000);
        car.repair("mirror", -50);
        System.out.println("Estimate: " + car.estimateCost(new String[]{"oil", "filter", "tyre"}, new int[]{2500, 800, 6000}));

        ((BikeWorkshop) shops[1]).repair("chain", true);
    }
}`,
      explain: '<p>performWorkshop shows overriding (one call, different output per object). The calls on <code>car</code> show overloading (the compiler picks by the arguments).</p>'
    }
  ]);

  // ====================================================================== PS07
  add('lm-ps7', [
    {
      id: 'p7-1', title: '1. Shape drawing system (abstract class)', short: 'abstract area(), concrete printArea()',
      prompt: '<p>Abstract class Shape: abstract <code>double area()</code>, concrete <code>printArea()</code> that prints the name + area. Circle and Rectangle extend it. Main: a Shape[] loop.</p>',
      idea: '<p>printArea() is written once in the abstract class and calls the abstract area(); each subclass supplies area().</p>',
      code: code`
abstract class Shape {
    String name;
    Shape(String name) { this.name = name; }
    abstract double area();
    void printArea() { System.out.printf("%s area: %.2f%n", name, area()); }
}
class Circle extends Shape {
    double radius;
    Circle(double r) { super("Circle"); radius = r; }
    double area() { return Math.PI * radius * radius; }
}
class Rectangle extends Shape {
    double length, width;
    Rectangle(double l, double w) { super("Rectangle"); length = l; width = w; }
    double area() { return length * width; }
}

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Circle(1.5), new Rectangle(4, 2.5), new Circle(3) };
        for (Shape s : shapes) s.printArea();
        // Shape s = new Shape("x");   // ERROR: Shape is abstract; cannot be instantiated
    }
}`,
      explain: '<p>An abstract class can still have fields and a constructor (called through super).</p>'
    },
    {
      id: 'p7-2', title: '2. Payment system (interface)', short: 'interface Payment { String pay(double) }',
      prompt: '<p>Interface Payment with <code>String pay(double amount)</code>. CreditCardPayment (+2%), PayPalPayment (+3% + 10), CashPayment (no fee). Store them in an array and call pay(1000).</p>',
      idea: '<p>Interface methods are implicitly <b>public abstract</b>, so the implementations must be declared <code>public</code>.</p>',
      code: code`
interface Payment {
    String pay(double amount);
}
class CreditCardPayment implements Payment {
    public String pay(double amount) { return String.format("Credit card total: %.2f", amount * 1.02); }
}
class PayPalPayment implements Payment {
    public String pay(double amount) { return String.format("PayPal total: %.2f", amount * 1.03 + 10); }
}
class CashPayment implements Payment {
    public String pay(double amount) { return String.format("Cash total: %.2f", amount); }
}

public class Main {
    public static void main(String[] args) {
        Payment[] payments = { new CreditCardPayment(), new PayPalPayment(), new CashPayment() };
        for (Payment p : payments) System.out.println(p.pay(1000));
    }
}`,
      explain: '<p>Leaving out <code>public</code> in an implementation gives “attempting to assign weaker access privileges”.</p>'
    },
    {
      id: 'p7-3', title: '3. Animal hierarchy (abstract + interface)', short: 'Dog, Cat implement Pet; Lion does not',
      prompt: '<p>Abstract Animal (sound(), habitat()). Interface Pet (play()). Dog and Cat extend Animal and implement Pet; Lion only extends Animal. Show sounds and habitats, and call play() only on pets.</p>',
      idea: '<p><code>a instanceof Pet</code> works with interfaces too; then cast to Pet to call play().</p>',
      code: code`
abstract class Animal {
    abstract String sound();
    abstract String habitat();
}
interface Pet {
    void play();
}
class Dog extends Animal implements Pet {
    String sound() { return "Woof"; }
    String habitat() { return "Home"; }
    public void play() { System.out.println("  Dog fetches the ball"); }
}
class Cat extends Animal implements Pet {
    String sound() { return "Meow"; }
    String habitat() { return "Home"; }
    public void play() { System.out.println("  Cat chases a laser"); }
}
class Lion extends Animal {
    String sound() { return "Roar"; }
    String habitat() { return "Savanna"; }
}

public class Main {
    public static void main(String[] args) {
        Animal[] zoo = { new Dog(), new Lion(), new Cat() };
        for (Animal a : zoo) {
            System.out.println(a.getClass().getSimpleName() + " says " + a.sound() + ", lives in " + a.habitat());
            if (a instanceof Pet) ((Pet) a).play();
        }
    }
}`,
      explain: '<p>A class can extend one class and implement interfaces at the same time: <code>extends</code> comes first.</p>'
    },
    {
      id: 'p7-4', title: '4. Vehicle system (abstract → abstract → concrete)', short: 'MotorVehicle stays abstract; Car and Bike implement fuelEfficiency()',
      prompt: '<p>Abstract Vehicle (abstract fuelEfficiency(), concrete printType()). Abstract subclass MotorVehicle adds engineCapacity. Car and Bike extend MotorVehicle. Print the efficiencies of several vehicles.</p>',
      idea: '<p>MotorVehicle doesn’t implement fuelEfficiency(), so it must also be declared abstract. The first concrete class down the chain must implement it.</p>',
      code: code`
abstract class Vehicle {
    abstract double fuelEfficiency();
    void printType() { System.out.println("Type: " + getClass().getSimpleName()); }
}
abstract class MotorVehicle extends Vehicle {
    int engineCapacity;
    MotorVehicle(int cc) { engineCapacity = cc; }
}
class Car extends MotorVehicle {
    Car(int cc) { super(cc); }
    double fuelEfficiency() { return 18000.0 / engineCapacity; }
}
class Bike extends MotorVehicle {
    Bike(int cc) { super(cc); }
    double fuelEfficiency() { return 6000.0 / engineCapacity; }
}

public class Main {
    public static void main(String[] args) {
        Vehicle[] vs = { new Car(1500), new Bike(150), new Car(1000), new Bike(110) };
        for (Vehicle v : vs) {
            v.printType();
            System.out.printf("  %d cc, %.1f km/l%n", ((MotorVehicle) v).engineCapacity, v.fuelEfficiency());
        }
    }
}`,
      explain: '<p>The formulas are made-up examples (bigger engine → fewer km/l); the point is the abstract chain.</p>'
    },
    {
      id: 'p7-5', title: '5. File system (interface inheritance)', short: 'Writable extends Readable',
      prompt: '<p>Interface Readable (read()). Interface Writable <b>extends</b> Readable (write(data)). TextFile implements Writable and stores a String. Write and then read.</p>',
      idea: '<p>A class implementing Writable must implement both write() and the inherited read().</p>',
      code: code`
interface Readable {
    void read();
}
interface Writable extends Readable {
    void write(String data);
}
class TextFile implements Writable {
    private String content = "";
    public void write(String data) { content += data + "\n"; System.out.println("Wrote: " + data); }
    public void read() { System.out.print("File content:\n" + content); }
}

public class Main {
    public static void main(String[] args) {
        TextFile f = new TextFile();
        f.write("Hello");
        f.write("OOP lab");
        f.read();
        Readable r = f;          // a TextFile is also a Readable
        r.read();
    }
}`,
      explain: '<p><code>Readable r = f</code> works because Writable extends Readable; through r only read() can be called.</p>'
    },
    {
      id: 'p7-6', title: '6. Employee hierarchy (abstract class)', short: 'calculateSalary() for full-time / part-time',
      prompt: '<p>Abstract Employee (name; abstract calculateSalary()). FullTimeEmployee: base + allowance. PartTimeEmployee: hourlyWage × hours. Print names and salaries from an array.</p>',
      idea: '<p>Same pattern as p7-1: the abstract method is the one thing that differs.</p>',
      code: code`
abstract class Employee {
    String name;
    Employee(String name) { this.name = name; }
    abstract double calculateSalary();
}
class FullTimeEmployee extends Employee {
    double base, allowance;
    FullTimeEmployee(String n, double base, double allowance) { super(n); this.base = base; this.allowance = allowance; }
    double calculateSalary() { return base + allowance; }
}
class PartTimeEmployee extends Employee {
    double hourlyWage;
    int hours;
    PartTimeEmployee(String n, double wage, int hours) { super(n); hourlyWage = wage; this.hours = hours; }
    double calculateSalary() { return hourlyWage * hours; }
}

public class Main {
    public static void main(String[] args) {
        Employee[] list = { new FullTimeEmployee("Anika", 45000, 8000), new PartTimeEmployee("Sabbir", 350, 60) };
        double total = 0;
        for (Employee e : list) {
            System.out.println(e.name + ": " + e.calculateSalary());
            total += e.calculateSalary();
        }
        System.out.println("Payroll: " + total);
    }
}`,
      explain: '<p>350 × 60 = 21000.0.</p>'
    },
    {
      id: 'p7-7', title: '7. Sports interface system (multiple interfaces)', short: 'implements Playable, Scorable',
      prompt: '<p>Interfaces Playable (play()) and Scorable (getScore()). Football and Cricket implement both. Track play actions and scores.</p>',
      idea: '<p>Java allows a class to implement many interfaces (but extend only one class). Each play() call updates the score.</p>',
      code: code`
interface Playable { void play(); }
interface Scorable { int getScore(); }

class Football implements Playable, Scorable {
    private int goals = 0;
    public void play() { goals++; System.out.println("Football: GOAL! (" + goals + ")"); }
    public int getScore() { return goals; }
}
class Cricket implements Playable, Scorable {
    private int runs = 0;
    private int ball = 0;
    public void play() {
        int[] pattern = {4, 1, 6, 0};
        int r = pattern[ball++ % pattern.length];
        runs += r;
        System.out.println("Cricket: " + r + " run(s)");
    }
    public int getScore() { return runs; }
}

public class Main {
    public static void main(String[] args) {
        Playable[] games = { new Football(), new Cricket() };
        for (int round = 0; round < 3; round++)
            for (Playable g : games) g.play();
        for (Playable g : games)
            System.out.println(g.getClass().getSimpleName() + " score: " + ((Scorable) g).getScore());
    }
}`,
      explain: '<p>The array type is Playable, so calling getScore() needs a cast to Scorable (the object implements both).</p>'
    },
    {
      id: 'p7-8', title: '8. Appliance control (interface + abstract class)', short: 'abstract class Appliance implements Switchable',
      prompt: '<p>Interface Switchable (turnOn(), turnOff()). Abstract class Appliance implements Switchable, has a brand and an abstract run(). Fan and WashingMachine extend it. Turn on, run, turn off.</p>',
      idea: '<p>The abstract class implements turnOn/turnOff once for every appliance and leaves run() to the subclasses. An abstract class doesn’t have to implement every interface method, but here it does.</p>',
      code: code`
interface Switchable {
    void turnOn();
    void turnOff();
}
abstract class Appliance implements Switchable {
    String brand;
    Appliance(String brand) { this.brand = brand; }
    public void turnOn() { System.out.println(brand + " " + getClass().getSimpleName() + " ON"); }
    public void turnOff() { System.out.println(brand + " " + getClass().getSimpleName() + " OFF"); }
    abstract void run();
}
class Fan extends Appliance {
    Fan(String b) { super(b); }
    void run() { System.out.println("  spinning at speed 3"); }
}
class WashingMachine extends Appliance {
    WashingMachine(String b) { super(b); }
    void run() { System.out.println("  washing, rinsing, spinning"); }
}

public class Main {
    public static void main(String[] args) {
        Appliance[] home = { new Fan("Walton"), new WashingMachine("Samsung") };
        for (Appliance a : home) {
            a.turnOn();
            a.run();
            a.turnOff();
        }
    }
}`,
      explain: '<p>Fan and WashingMachine are Switchable through their parent, without writing <code>implements</code> themselves.</p>'
    },
    {
      id: 'p7-9', title: '9. Online media player', short: 'Downloadable extends Media; Media[] vs Downloadable[]',
      prompt: '<p>Interface Media (play()); interface Downloadable extends Media (download()). Music and Video implement Downloadable. Show polymorphism through Media[] and Downloadable[].</p>',
      idea: '<p>Through a Media reference you can call only play(); through Downloadable, both play() and download().</p>',
      code: code`
interface Media { void play(); }
interface Downloadable extends Media { void download(); }

class Music implements Downloadable {
    String title;
    Music(String t) { title = t; }
    public void play() { System.out.println("Playing song " + title); }
    public void download() { System.out.println("Downloading " + title + ".mp3"); }
}
class Video implements Downloadable {
    String title;
    Video(String t) { title = t; }
    public void play() { System.out.println("Streaming video " + title); }
    public void download() { System.out.println("Downloading " + title + ".mp4"); }
}

public class Main {
    public static void main(String[] args) {
        Media[] playlist = { new Music("Ami Banglay Gan Gai"), new Video("Java OOP Lecture") };
        for (Media m : playlist) m.play();

        Downloadable[] offline = { new Video("Lab Mid Solve"), new Music("Purano Sei Diner Kotha") };
        for (Downloadable d : offline) {
            d.download();
            d.play();
        }
    }
}`,
      explain: '<p><code>m.download()</code> would not compile: the reference type Media has no download().</p>'
    },
    {
      id: 'p7-10', title: '10. Robotics control (abstract + two interfaces)', short: 'CleaningRobot extends Robot implements Rechargeable, Connectable',
      prompt: '<p>Abstract Robot (id; abstract performTask()). Interfaces Rechargeable (recharge()) and Connectable (connect(network)). CleaningRobot extends Robot implements both; DeliveryRobot implements only Rechargeable. Make them work, recharge, and connect the CleaningRobot to Wi-Fi.</p>',
      idea: '<p>Use instanceof checks for the optional abilities, so the same loop handles both robots.</p>',
      code: code`
abstract class Robot {
    String id;
    Robot(String id) { this.id = id; }
    abstract void performTask();
}
interface Rechargeable { void recharge(); }
interface Connectable { void connect(String network); }

class CleaningRobot extends Robot implements Rechargeable, Connectable {
    int battery = 40;
    CleaningRobot(String id) { super(id); }
    void performTask() { battery -= 30; System.out.println(id + " vacuuming the floor (battery " + battery + "%)"); }
    public void recharge() { battery = 100; System.out.println(id + " recharged to " + battery + "%"); }
    public void connect(String network) { System.out.println(id + " connected to " + network); }
}
class DeliveryRobot extends Robot implements Rechargeable {
    DeliveryRobot(String id) { super(id); }
    void performTask() { System.out.println(id + " delivering a parcel to Room 504"); }
    public void recharge() { System.out.println(id + " docking at the charging station"); }
}

public class Main {
    public static void main(String[] args) {
        Robot[] robots = { new CleaningRobot("CLN-1"), new DeliveryRobot("DLV-7") };
        for (Robot r : robots) {
            r.performTask();
            if (r instanceof Rechargeable) ((Rechargeable) r).recharge();
            if (r instanceof Connectable) ((Connectable) r).connect("UIU-WiFi");
        }
    }
}`,
      explain: '<p>DeliveryRobot isn’t Connectable, so the second check skips it.</p>'
    }
  ]);
})();

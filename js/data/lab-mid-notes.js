// Lab Mid (CSE 1116, Labs 1–5): notes built from Lab Class 4 (Encapsulation & Inheritance lecture notes + code),
// the lab outline (Lab 4 inheritance & overriding, Lab 5 overloading & abstract class) and the past Lab Mid papers.
(function () {
  const { code, T, page, highlight } = OOP;
  const S = (l, n, ...o) => ({ l, n, o });
  const Qz = OOP.Widgets.quizzes;
  const c = src => highlight(src);
  const lab = t => '<span class="badge" style="background:var(--good-soft);color:var(--good);border-color:transparent">🧪 ' + t + '</span> ';
  const mid = '<span class="badge" style="background:var(--bad-soft);color:var(--bad);border-color:transparent">🎯 asked in the lab mid</span> ';

  T('demo-lm-super', {
    code: code`
class Person {
    private String name;
    private int age;
    Person(String name, int age) {
        this.name = name;
        setAge(age);
        System.out.println("Person constructor called");
    }
    public String getName() { return name; }
    public int getAge() { return age; }
    public void setAge(int age) {
        if (age > 0 && age < 120) this.age = age;
        else System.out.println("Invalid age: " + age);
    }
    public String getDetails() {
        return "Person: " + name + ", " + age;
    }
}
class Student extends Person {
    String major;
    Student(String name, int age, String major) {
        super(name, age);
        this.major = major;
        System.out.println("Student constructor called");
    }
    @Override
    public String getDetails() {
        return "Student: " + getName() + ", " + getAge() + ", " + major;
    }
}
public class Main {
    public static void main(String[] args) {
        Person p = new Student("Rahim", 22, "CSE");
        System.out.println(p.getDetails());
        p.setAge(150);
        System.out.println(p.getDetails());
    }
}`,
    expect: 'Person constructor called\nStudent constructor called\nStudent: Rahim, 22, CSE\nInvalid age: 150\nStudent: Rahim, 22, CSE',
    steps: [
      S('Person p = new Student("Rahim", 22, "CSE");', 'ONE Student object: it contains the private Person fields (name, age) and Student’s own major.', ['call', 'main()'], ['new', 's', 'Student', { 'name (private, Person)': 'null', 'age (private, Person)': '0', major: 'null' }], ['call', 'Student(String name, int age, String major)', { this: '@s', name: '"Rahim"', age: '22', major: '"CSE"' }]),
      S('super(name, age);', 'First line: run the parent constructor so the parent part is initialised. Student can’t touch the private fields itself.', ['call', 'Person(String name, int age)', { this: '@s', name: '"Rahim"', age: '22' }]),
      S('this.name = name;', 'Inside Person, private fields are accessible.', ['f', 's', 'name (private, Person)', '"Rahim"']),
      S('setAge(age);', 'The constructor uses the setter, so the validation also applies to new objects.', ['f', 's', 'age (private, Person)', '22']),
      S('System.out.println("Person constructor called");', '', ['p', 'Person constructor called']),
      S('this.major = major;', 'Back in Student after super(...) finished.', ['ret'], ['f', 's', 'major', '"CSE"']),
      S('System.out.println("Student constructor called");', '', ['p', 'Student constructor called']),
      S('System.out.println(p.getDetails());', 'p is a Person reference, but the object is a Student → Student’s overriding getDetails() runs. It reads the private fields through getName()/getAge().', ['ret'], ['v', 'p', '@s'], ['p', 'Student: Rahim, 22, CSE']),
      S('p.setAge(150);', 'The setter rejects 150 (not 0 < age < 120), so age stays 22: encapsulation at work.', ['p', 'Invalid age: 150']),
      S('System.out.println(p.getDetails());@2', '', ['p', 'Student: Rahim, 22, CSE'])
    ]
  });

  T('demo-lm-factory', {
    code: code`
class Coffee {
    void drink() { System.out.println("Drinking Coffee"); }
}
class Latte extends Coffee {
    void drink() { System.out.println("Drinking Latte"); }
    void addSugar() { System.out.println("Sugar added"); }
}
public class Main {
    static Coffee makeCoffee(String order) {
        if (order.equals("Latte")) return new Latte();
        return new Coffee();
    }
    public static void main(String[] args) {
        Coffee c1 = makeCoffee("Latte");
        c1.drink();
        Coffee c2 = makeCoffee("Tea");
        c2.drink();
        if (c1 instanceof Latte) ((Latte) c1).addSugar();
        System.out.println(c2 instanceof Latte);
    }
}`,
    expect: 'Drinking Latte\nDrinking Coffee\nSugar added\nfalse',
    steps: [
      S('Coffee c1 = makeCoffee("Latte");', 'Call the static factory. It is static, so no object is needed to call it.', ['call', 'main()'], ['call', 'makeCoffee(String order)', { order: '"Latte"' }]),
      S('if (order.equals("Latte")) return new Latte();', '.equals compares the text → true. A Latte object is created and returned through the return type Coffee.', ['new', 'a', 'Latte', {}]),
      S('Coffee c1 = makeCoffee("Latte");', 'A Coffee reference now points to a Latte object (parent ref → child object).', ['ret'], ['v', 'c1', '@a']),
      S('c1.drink();', 'drink() is overridden: the OBJECT (Latte) decides which version runs.', ['p', 'Drinking Latte']),
      S('Coffee c2 = makeCoffee("Tea");', '', ['call', 'makeCoffee(String order)', { order: '"Tea"' }]),
      S('if (order.equals("Latte")) return new Latte();', '"Tea" is not "Latte" → skip.'),
      S('return new Coffee();', 'A plain Coffee object.', ['new', 'b', 'Coffee', {}]),
      S('Coffee c2 = makeCoffee("Tea");', '', ['ret'], ['v', 'c2', '@b']),
      S('c2.drink();', 'A real Coffee object → the parent version.', ['p', 'Drinking Coffee']),
      S('if (c1 instanceof Latte) ((Latte) c1).addSugar();', 'addSugar() exists only in Latte, and c1’s type is Coffee, so it needs a cast. instanceof checks first that the cast is safe.', ['p', 'Sugar added']),
      S('System.out.println(c2 instanceof Latte);', 'c2 points to a plain Coffee, which is not a Latte.', ['p', 'false'])
    ]
  });
  Qz.m5 = { q: '<p><code>Student s3 = new SPLStudent();</code> SPLStudent overrides <code>read()</code> and adds <code>code()</code>. Which line does <b>not</b> compile?</p>', opts: ['<code>s3.read();</code>', '<code>s3.eat();</code> (inherited)', '<code>s3.code();</code>', '<code>((SPLStudent) s3).code();</code>'], ans: 2, why: '<p>The compiler only looks at the reference type (Student), which has no code(). Cast it: <code>((SPLStudent) s3).code()</code>. And <code>s3.read()</code> runs SPLStudent’s version.</p>' };
  Qz.m6 = { q: '<p>The order comes from Scanner: <code>String o = sc.next();</code> (user types Latte). What does <code>if (o == "Latte") return new Latte(); return null;</code> return?</p>', opts: ['A Latte', 'null, because == compares references and o is a different String object', 'A compile error', 'It depends on the JVM version'], ans: 1, why: '<p>== checks whether both are the same object. Text read at run time is a new object, so == is false. Use <code>o.equals("Latte")</code>.</p>' };

  Qz.m1 = { q: '<p>Person has <code>private String name;</code>. Inside <code>class Student extends Person</code>, which line compiles?</p>', opts: ['<code>return "Student: " + name;</code>', '<code>return "Student: " + super.name;</code>', '<code>return "Student: " + getName();</code>', 'None'], ans: 2, why: '<p>Private members exist inside the Student object but are not accessible in the child class code. Use the public getter.</p>' };
  Qz.m2 = { q: '<p>Parent has only <code>Person(String name, int age)</code>. Child writes <code>Student(String major) { this.major = major; }</code>. Result?</p>', opts: ['Works; name = null, age = 0', 'Compile error: constructor Person in class Person cannot be applied to given types', 'Runtime error', 'Works only if Student has a no-arg constructor'], ans: 1, why: '<p>Java inserts <code>super();</code>, but Person() doesn’t exist. Call <code>super("Unknown", 18);</code> (or any matching arguments) yourself.</p>' };
  Qz.m3 = { q: '<p>Which pair is <b>overloading</b> (not overriding)?</p>', opts: ['Parent <code>void show()</code> / Child <code>void show()</code>', 'Same class: <code>int area(int s)</code> and <code>int area(int l, int w)</code>', 'Parent <code>String getDetails()</code> / Child <code>String getDetails()</code>', 'Parent <code>double pay(double a)</code> / Child <code>double pay(double a)</code>'], ans: 1, why: '<p>Overloading = same name, <b>different parameters</b> (picked at compile time). Overriding = same signature in a child class (picked at run time by the object).</p>' };
  Qz.m4 = { q: '<p><code>Person[] people = {new Student(...), new Professor(...)};</code> What does <code>people[1].getDetails()</code> call?</p>', opts: ['Person’s getDetails()', 'Professor’s getDetails() (if it overrides)', 'A compile error', 'Student’s getDetails()'], ans: 1, why: '<p>Dynamic binding: the actual object (Professor) decides which override runs. That is exactly what “print their details polymorphically” means in the lab mid.</p>' };

  page('lab-mid', {
    title: '🧪 Lab Mid: topic-wise notes',
    intro: `<div class="callout tip"><b class="t">📅 Lab mid: 21 December 2026 · Classes 1, 2, 3, 4, 6</b><div class="table-wrap"><table><tr><th>Class</th><th>Topics</th><th>Notes</th><th>Write-a-program</th></tr>
<tr><td>1</td><td>class &amp; object, reference, constructors, <code>this</code>, default values, GC, static, init/static blocks, final</td><td><a href="#/learn/lab-ct1">CT1 notes</a> §2–8</td><td><a href="#/labmid">W1-1…W1-4</a></td></tr>
<tr><td>2</td><td>1D arrays, for-each, Math, 2D &amp; jagged arrays, Scanner</td><td><a href="#/learn/lab-ct1">CT1 notes</a> §9–12</td><td><a href="#/labmid">W2-1…W2-5</a></td></tr>
<tr><td>3</td><td>arrays of objects, objects inside objects (Point/Circle), static methods on object arrays</td><td><a href="#/learn/lab-ct1">CT1 notes</a> §13 + §7 here</td><td><a href="#/labmid">W3-1…W3-4</a></td></tr>
<tr><td>4</td><td>encapsulation (private, getters/setters, validation, private helper), inheritance, <code>super(...)</code></td><td>§1–2 here</td><td><a href="#/labmid">W4-1…W4-4</a></td></tr>
<tr><td>6</td><td>overloading, overriding, <code>super.method()</code>, parent ref → child object, typecasting, instanceof, static factory method</td><td>§3, §4, §6, §6b here</td><td><a href="#/labmid">W6-1…W6-5</a></td></tr></table></div>
Not on your list: <b>abstract classes</b> (§5) were not taught in Classes 1–6. Read §5 once, but don’t spend time practising them. Interfaces and exceptions (CT2) come after the mid.</div>
<p class="muted">Practise on the <a href="#/labmid">Lab Mid practice</a> page: past papers, two mocks, write-a-program sets for every class, the instructor’s code and drills.</p>
<div class="callout warn"><b class="t">What the lab mid looks like</b>${mid}Both Fall papers (Set A University, Set B Hospital) had the <b>same skeleton</b> (25 marks):<ol style="margin:4px 0 0">
<li><b>Person</b> base class: private name, age; getters/setters with validation (0 &lt; age &lt; 120); <code>getDetails()</code>; a 2-argument constructor. [3]</li>
<li><b>Two subclasses</b> (Student / Professor, or Patient / Doctor): an extra field, a constructor calling <code>super(name, age)</code>, an overriding <code>getDetails()</code>. One of them holds an <b>array of the other</b> (size 5) with <code>addX()</code> and <code>xInfo()</code>. [2 + 6]</li>
<li>A class with <b>two constructors</b> (overloading), where one fills a <b>default value</b> ("TBD", "General Checkup"). [3]</li>
<li>An <b>association class</b> holding references to 3 objects plus a number with a sentinel default (−1 = not graded / not paid), a validating setter-like method, and a <code>getReport()</code> that shows “Pending”. [4]</li>
<li><b>Main</b>: put the people in a <code>Person[]</code> and print polymorphically, link objects, use both constructors, show valid and invalid cases, print reports. [7]</li></ol>
The Summer 2025 paper used private fields + constructors, inheritance with a child constructor that takes only its own field, overloaded <code>calculateAverage()</code> methods, and an array of 5 students printed with for-each.</div>`,
    sections: [
      {
        id: 'order', title: '📋 Study order',
        html: `<ol class="order-list">
<li><span><b>Day 1, morning:</b> revise Classes 1–3 from the <a href="#/learn/lab-ct1">Lab CT 1 notes</a> (skim what you knew for CT1). Then write <b>W1-1…W3-4</b> yourself without looking, and check each one against the solution. 2–3 h.</span></li>
<li><span><b>Day 1, afternoon:</b> §1–2 here (encapsulation, inheritance, super) with the visualiser, then <b>W4-1…W4-4</b>. 1.5 h.</span></li>
<li><span><b>Day 1, evening:</b> Class 6: §3, §4, §6 and §6b (the factory visualiser), the four Class 6 instructor programs, then <b>W6-1…W6-5</b>. 2 h.</span></li>
<li><span><b>Day 2, morning:</b> <b>Lab Mid Set A</b> then <b>Set B</b>: type them from scratch on a computer, run them, then compare. 1.5 h.</span></li>
<li><span><b>Day 2, afternoon:</b> <b>Mock 1</b> and <b>Mock 2</b> (Mock 2 uses every class, including Class 6), 75 minutes each, as if in the exam. 2.5 h.</span></li>
<li><span><b>Day 2, evening:</b> all predict-the-output drills, then the §8 template from memory. If you have time left: Summer 2025 and a few Problem Set 06 problems.</span></li></ol>`
      },
      {
        id: 'encapsulation', title: '1. Encapsulation: private, getters, setters, private helpers',
        html: `<p>${lab('Lab class 4')}${mid}<b>Encapsulation</b> = keep data and the methods that use it together in a class, and <b>control</b> how outside code can read or change the data. It’s not only “make the variables private”: the class decides what is allowed.</p>
<div class="table-wrap"><table><tr><th>Modifier</th><th>Accessible from</th><th>Typical use</th></tr><tr><td><code>private</code></td><td>only inside the class that declares it</td><td>fields, internal helper methods</td></tr><tr><td><code>public</code></td><td>anywhere the class is accessible</td><td>getters, setters, operations</td></tr></table></div>
${c(`class BankAccount {
    private double balance;                       // hidden: can't do acc.balance = -999

    public double getBalance() {                  // getter: returns the field's type
        return balance;
    }
    public void setBalance(double balance) {      // setter: can VALIDATE before changing
        if (balance >= 0) this.balance = balance;
        else System.out.println("Invalid balance");
    }
    public void deposit(double amount) {
        if (isValidAmount(amount)) balance += amount;
        else System.out.println("Invalid amount");
    }
    private boolean isValidAmount(double amount) { // private helper: only this class can call it
        return amount > 0;
    }
}`)}
<ul><li>Getter: <code>public &lt;type&gt; getX() { return x; }</code>. Setter: <code>public void setX(&lt;type&gt; x) { this.x = x; }</code>. For a boolean the getter is usually <code>isX()</code>.</li>
<li>Validation in the lab mid: <code>if (age &gt; 0 &amp;&amp; age &lt; 120) this.age = age;</code>. Call the setter from the constructor too, so a bad value can’t come in through <code>new</code>.</li>
<li>“Must not be directly accessible or changed from outside. Take necessary steps.” (Summer 2025) → make the fields <b>private</b> and add getters (and setters only where changes are allowed).</li>
<li><b>Read-only</b> field = getter only. IntelliJ: <b>Alt+Insert → Getter and Setter</b>.</li></ul>
<p><b>Why:</b> protects data from uncontrolled changes, allows validation, gives a clear public interface, and makes code easier to maintain.</p>`
      },
      {
        id: 'inheritance', title: '2. Inheritance: extends, super(...), constructor rules',
        html: `<p>${lab('Lab class 4 · Lab 4')}${mid}<code>class Toyota extends Car</code>: the child gets the parent’s accessible fields and methods and adds its own. A Toyota <b>IS-A</b> Car.</p>
${c(`class Car {
    String name, modelNo;
    Car(String name, String modelNo) { this.name = name; this.modelNo = modelNo; }
    void Start() { System.out.println("Vroom Vroom"); }
}
class Toyota extends Car {
    String carType;
    Toyota(String name, String modelNo, String carType) {
        super(name, modelNo);        // MUST be first: Car has no no-arg constructor
        this.carType = carType;
    }
    void FastDrive() { System.out.println("Toyota goes Vroom Vroom"); }
}
Toyota t1 = new Toyota("Toyota Gari", "Chittagong Metro B", "Allion");
t1.Start();          // inherited
t1.FastDrive();      // its own
Car c1 = new Car("Gari", "Dhaka Metro A");
// c1.FastDrive();   // ERROR: Car has no FastDrive()`)}
<h3>The three constructor rules (from the lecture notes)</h3><ol>
<li><code>super(...)</code> must be the <b>first statement</b> of the constructor.</li>
<li>If you write no <code>super(...)</code>, Java inserts <code>super();</code> automatically.</li>
<li>That only works if the parent has an accessible <b>no-argument</b> constructor. Otherwise you get <i>“constructor Person in class Person cannot be applied to given types; required: String,int; found: no arguments”</i>. Fix: call <code>super(name, age)</code>.</li></ol>
<div class="callout trap"><b class="t">Private parent fields</b>They are inside the child object but <b>not accessible</b> in the child’s code. <code>name</code> or <code>super.name</code> won’t compile; use <code>getName()</code>. Teacher’s solution: <code>return "Student: " + getName() + ", " + getAge() + ", " + major;</code></div>
<div data-trace="demo-lm-super"></div>
<div class="table-wrap"><table><tr><th>this</th><th>super</th></tr><tr><td>the current object</td><td>the parent part of the current object</td></tr><tr><td><code>this.field</code>: this object’s field</td><td><code>super.method()</code>: the parent’s version of a method</td></tr><tr><td><code>this(...)</code>: another constructor of the same class</td><td><code>super(...)</code>: a constructor of the parent class</td></tr></table></div>
<p><b>Summer 2025 trick:</b> “a constructor that only takes researchTopic, initialise name, roll, marks…”. The child constructor must still call a parent constructor, so pass fixed values: <code>GraduateStudent(String topic) { super("Unknown", 0, 0, 0, 0); this.researchTopic = topic; }</code>.</p>
<div data-widget="quiz" data-id="m1"></div><div data-widget="quiz" data-id="m2"></div>`
      },
      {
        id: 'overriding', title: '3. Method overriding',
        html: `<p>${lab('Lab 4')}${mid}The child re-implements a parent method with the <b>same name, parameters and return type</b>. Objects of the child class use the new version.</p>
${c(`class Person {
    public String getDetails() { return "Person: " + getName() + ", " + getAge(); }
}
class Student extends Person {
    @Override                                    // optional, but the compiler checks it
    public String getDetails() {                 // same signature
        return "Student: " + getName() + ", " + getAge() + ", " + major;
    }
}
class GraduateStudent extends Student {
    @Override
    public String getDetails() {
        return super.getDetails() + ", topic: " + researchTopic;   // reuse the parent's text
    }
}`)}
<ul><li>Access must be the <b>same or wider</b> (public → public; you can’t make it private or default).</li>
<li><code>final</code>, <code>static</code> and <code>private</code> methods can’t be overridden.</li>
<li><code>super.method()</code> runs the parent version from inside the override (e.g. print the parent part, then extra lines).</li></ul>`
      },
      {
        id: 'overloading', title: '4. Method overloading (and constructor overloading)',
        html: `<p>${lab('Lab 5')}${mid}Same method name, <b>different parameter list</b> (number, types or order) in the same class. Java chooses at compile time from the arguments. The return type alone doesn’t make an overload.</p>
${c(`class StudentOperations {                                   // Summer 2025 paper
    double calculateAverage(Student s) {
        return (s.getMarks1() + s.getMarks2() + s.getMarks3()) / 3.0;
    }
    double calculateAverage(Student s1, Student s2) {        // overload: 2 parameters
        return (s1.getMarks1() + s1.getMarks2() + s1.getMarks3()
              + s2.getMarks1() + s2.getMarks2() + s2.getMarks3()) / 6.0;
    }
}
class Course {                                              // Set A: constructor overloading
    private String code, title;
    Course(String code, String title) { this.code = code; this.title = title; }
    Course(String code) { this(code, "TBD"); }              // default value via this(...)
}`)}
<div class="table-wrap"><table><tr><th></th><th>Overloading</th><th>Overriding</th></tr>
<tr><td>Where</td><td>same class (or inherited)</td><td>child class</td></tr><tr><td>Parameters</td><td>must differ</td><td>must be the same</td></tr><tr><td>Return type</td><td>may differ</td><td>must be the same</td></tr><tr><td>Chosen</td><td>compile time (static binding)</td><td>run time by the object (dynamic binding)</td></tr></table></div>
<div class="callout trap"><b class="t">Integer division</b><code>(m1 + m2 + m3) / 3</code> with ints drops the decimals. Divide by <code>3.0</code>.</div>
<div data-widget="quiz" data-id="m3"></div>`
      },
      {
        id: 'abstract', title: '5. Abstract class (Lab 5 outline, not in Classes 1–6: read once)',
        html: `<p>${lab('Lab 5')}A class marked <code>abstract</code> can’t be instantiated; it exists to be extended. An <b>abstract method</b> has no body, and every concrete child must implement it.</p>
${c(`abstract class Shape {
    String name;
    Shape(String name) { this.name = name; }             // abstract classes CAN have constructors
    abstract double area();                              // no body
    void printArea() { System.out.println(name + " area: " + area()); }   // concrete method
}
class Circle extends Shape {
    double r;
    Circle(double r) { super("Circle"); this.r = r; }
    double area() { return Math.PI * r * r; }            // must implement
}
// Shape s = new Shape("x");   // ERROR: Shape is abstract
Shape s = new Circle(2);       // OK: a reference of an abstract type
s.printArea();`)}
<p>Full notes and rules: <a href="#/learn/oop/abstract">Theory → Abstract classes</a>. Practice: <a href="#/practice-abstract">Problem Set 07</a>.</p>`
      },
      {
        id: 'polymorphism', title: '6. Polymorphic arrays (“print details polymorphically”)',
        html: `<p>${mid}A parent-type array can hold any child objects. Calling an overridden method on each element runs the right version automatically.</p>
${c(`Person[] people = new Person[6];
people[0] = new Student("Ayan", 20, "CSE");
people[1] = new Professor("Dr. Rina", 45, "CSE");
...
for (Person p : people) {
    System.out.println(p.getDetails());           // Student's or Professor's getDetails()
}
// child-only methods need a check + cast:
for (Person p : people) {
    if (p instanceof Professor) {
        ((Professor) p).thesisStudentInfo();
    }
}`)}
<ul><li>The <b>reference type</b> (Person) decides what you may call; the <b>object type</b> decides which override runs.</li>
<li>Calling a method that exists only in the child through a Person reference is a compile error, so cast it.</li></ul>
<div data-widget="quiz" data-id="m4"></div>`
      },
      {
        id: 'class6', title: '6b. Class 6: parent reference → child object, typecasting, factory method',
        html: `<p>${lab('Lab class 6')}Class 6 code in one table (from Code3: <code>Student</code> / <code>SPLStudent</code>, which overrides <code>read()</code> and adds <code>code()</code>):</p>
<div class="table-wrap"><table><tr><th>Declaration</th><th><code>eat()</code> (parent only)</th><th><code>read()</code> (overridden)</th><th><code>code()</code> (child only)</th></tr>
<tr><td><code>Student s1 = new Student();</code></td><td>parent</td><td>parent</td><td>✘ compile error</td></tr>
<tr><td><code>SPLStudent s2 = new SPLStudent();</code></td><td>parent (inherited)</td><td><b>child</b></td><td>child</td></tr>
<tr><td><code>Student s3 = new SPLStudent();</code></td><td>parent (inherited)</td><td><b>child</b> (the object decides)</td><td>✘ compile error; <code>((SPLStudent) s3).code()</code> ✔</td></tr>
<tr><td><code>SPLStudent s4 = new Student();</code></td><td colspan="3">✘ compile error: a Student is not an SPLStudent</td></tr></table></div>
<p><b>Rule:</b> the <b>reference type</b> decides what you are <i>allowed</i> to call (compile time); the <b>object type</b> decides which overridden version <i>runs</i> (run time).</p>
<h3>Typecasting</h3>
<ul><li><b>Upcasting</b> (child → parent) is automatic: <code>Student s3 = new SPLStudent();</code>.</li>
<li><b>Downcasting</b> (parent → child) needs a cast: <code>((SPLStudent) s3).code();</code>. It works only if the object really is that child, otherwise there’s a <b>ClassCastException</b> at run time. Guard with <code>if (s instanceof SPLStudent)</code>.</li>
<li>Mind the brackets: <code>(SPLStudent) s3.code()</code> casts the <i>result</i> of code(). Write <code>((SPLStudent) s3).code()</code>.</li></ul>
<h3>Static factory method (Code4, NorthEnd coffee)</h3>
${c(`class NorthEnd {
    static Coffee makeCoffee(String order) {        // return type = PARENT
        if (order.equals("Latte")) return new Latte();
        if (order.equals("Mocha")) return new Mocha();
        return null;                                // unknown order
    }
}
Coffee c1 = NorthEnd.makeCoffee("Latte");          // called with the class name: static
if (c1 != null) c1.drink();                         // "Drinking Latte" (dynamic binding)`)}
<div class="callout trap"><b class="t">== on Strings</b>The instructor’s Code4 uses <code>order == "Latte"</code>. It works there only because both sides are literals (the same pooled object). With text from Scanner it is <b>false</b> and the factory returns null → NullPointerException on <code>drink()</code>. Always use <code>.equals()</code>.</div>
<div data-trace="demo-lm-factory"></div>
<div data-widget="quiz" data-id="m5"></div><div data-widget="quiz" data-id="m6"></div>
<p>Also from Class 6: <b>overloading in a parent is inherited</b>. Dog overrides only <code>makeSound()</code>, so <code>d1.makeSound("Woof")</code> runs the parent’s String version (Code2). And <code>super.Print()</code> inside Cat’s Print() runs the parent’s version first, then Cat adds the breed.</p>`
      },
      {
        id: 'composition', title: '7. Objects inside objects: arrays with a counter, association classes',
        html: `<p>${mid}<b>Pattern 1: an object that holds an array of other objects</b> (Professor’s thesis students, Doctor’s patients):</p>
${c(`class Professor extends Person {
    String department;
    Student[] thesisStudents = new Student[5];     // 5 empty (null) slots
    int count = 0;                                 // how many slots are used

    void addThesisStudent(Student s) {
        if (count < thesisStudents.length) {
            thesisStudents[count] = s;             // store the REFERENCE
            count++;
        } else {
            System.out.println("Thesis list full");
        }
    }
    void thesisStudentInfo() {
        for (int i = 0; i < count; i++)            // loop to count, NOT length (the rest are null)
            System.out.println(thesisStudents[i].getDetails());
    }
}`)}
<p><b>Pattern 2: an association class</b> that links objects together (Enrollment, Appointment):</p>
${c(`class Enrollment {
    Student student;
    Course course;
    Professor professor;
    double grade = -1;                             // -1 = "not graded yet" (sentinel value)

    Enrollment(Student student, Course course, Professor professor) {
        this.student = student;
        this.course = course;
        this.professor = professor;
    }
    void assignGrade(double g) {
        if (g >= 0 && g <= 100) grade = g;         // invalid → ignore
    }
    String getReport() {
        String result = (grade == -1) ? "Pending" : String.valueOf(grade);
        return student.getName() + " enrolled in " + course.getTitle()
             + " under " + professor.getName() + ": " + result;
    }
}`)}
<ul><li>Looping to <code>thesisStudents.length</code> when only 2 are filled → <b>NullPointerException</b> on the empty slots.</li>
<li>Course’s fields are private, so the report needs a getter (<code>getTitle()</code>).</li>
<li><code>condition ? a : b</code> is a short if/else that gives a value.</li></ul>`
      },
      {
        id: 'template', title: '8. Lab mid template (Set A shape)',
        html: `<p>${mid}Type this skeleton from memory, then adapt the names to the question (Hospital: Patient/Doctor/Treatment/Appointment).</p>
${c(`class Person {
    private String name; private int age;
    public Person(String name, int age) { this.name = name; setAge(age); }
    public String getName() { return name; }      public void setName(String n) { name = n; }
    public int getAge() { return age; }
    public void setAge(int age) { if (age > 0 && age < 120) this.age = age; }
    public String getDetails() { return "Person: " + name + ", " + age; }
}
class Student extends Person {
    String major;
    public Student(String name, int age, String major) { super(name, age); this.major = major; }
    @Override public String getDetails() { return "Student: " + getName() + ", " + getAge() + ", " + major; }
}
class Professor extends Person {
    String department; Student[] thesisStudents = new Student[5]; int count = 0;
    public Professor(String name, int age, String department) { super(name, age); this.department = department; }
    @Override public String getDetails() { return "Professor: " + getName() + ", " + getAge() + ", " + department; }
    void addThesisStudent(Student s) { if (count < 5) thesisStudents[count++] = s; }
    void thesisStudentInfo() { for (int i = 0; i < count; i++) System.out.println(thesisStudents[i].getDetails()); }
}
class Course {
    private String code, title;
    Course(String code, String title) { this.code = code; this.title = title; }
    Course(String code) { this(code, "TBD"); }
    String getTitle() { return title; }
    String courseInfo() { return "Course: " + code + " - " + title; }
}
class Enrollment { ... see section 7 ... }
public class Main {
    public static void main(String[] args) {
        Person[] people = { new Student(...), ..., new Professor(...), new Professor(...) };
        for (Person p : people) System.out.println(p.getDetails());      // 1. polymorphic
        // 2. addThesisStudent  3. two Course constructors  4. Enrollments
        // 5. assignGrade valid + invalid  6. getReport  7. thesisStudentInfo
    }
}`)}
<p>Full verified solutions: <a href="#/labmid">Lab Mid practice → past papers</a>.</p>`
      }
    ]
  });
})();

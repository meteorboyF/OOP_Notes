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

  Qz.m1 = { q: '<p>Person has <code>private String name;</code>. Inside <code>class Student extends Person</code>, which line compiles?</p>', opts: ['<code>return "Student: " + name;</code>', '<code>return "Student: " + super.name;</code>', '<code>return "Student: " + getName();</code>', 'None'], ans: 2, why: '<p>Private members exist inside the Student object but are not accessible in the child class code. Use the public getter.</p>' };
  Qz.m2 = { q: '<p>Parent has only <code>Person(String name, int age)</code>. Child writes <code>Student(String major) { this.major = major; }</code>. Result?</p>', opts: ['Works; name = null, age = 0', 'Compile error: constructor Person in class Person cannot be applied to given types', 'Runtime error', 'Works only if Student has a no-arg constructor'], ans: 1, why: '<p>Java inserts <code>super();</code>, but Person() doesn’t exist. Call <code>super("Unknown", 18);</code> (or any matching arguments) yourself.</p>' };
  Qz.m3 = { q: '<p>Which pair is <b>overloading</b> (not overriding)?</p>', opts: ['Parent <code>void show()</code> / Child <code>void show()</code>', 'Same class: <code>int area(int s)</code> and <code>int area(int l, int w)</code>', 'Parent <code>String getDetails()</code> / Child <code>String getDetails()</code>', 'Parent <code>double pay(double a)</code> / Child <code>double pay(double a)</code>'], ans: 1, why: '<p>Overloading = same name, <b>different parameters</b> (picked at compile time). Overriding = same signature in a child class (picked at run time by the object).</p>' };
  Qz.m4 = { q: '<p><code>Person[] people = {new Student(...), new Professor(...)};</code> What does <code>people[1].getDetails()</code> call?</p>', opts: ['Person’s getDetails()', 'Professor’s getDetails() (if it overrides)', 'A compile error', 'Student’s getDetails()'], ans: 1, why: '<p>Dynamic binding: the actual object (Professor) decides which override runs. That is exactly what “print their details polymorphically” means in the lab mid.</p>' };

  page('lab-mid', {
    title: '🧪 Lab Mid: topic-wise notes',
    intro: `<p class="muted">CSE 1116 lab mid. The lab outline: Labs 1–3 (everything on the <a href="#/learn/lab-ct1">Lab CT 1 notes</a>), <b>Lab 4: inheritance &amp; method overriding</b> (Class 4 encapsulation + inheritance notes), <b>Lab 5: method overloading &amp; abstract class</b>, then Lab 6 = mid. Practise on the <a href="#/labmid">Lab Mid practice</a> page.</p>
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
<li><span>If you haven’t yet: the <a href="#/learn/lab-ct1">Lab CT 1 notes</a> (class, static, blocks, constructors, final, arrays, Scanner). The mid includes all of it.</span></li>
<li><span><b>Encapsulation</b> (§1) and <b>inheritance + super</b> (§2) with the visualiser. 30 min.</span></li>
<li><span><b>Overriding vs overloading</b> (§3–4) and <b>polymorphic arrays</b> (§6). 20 min.</span></li>
<li><span><b>Objects inside objects</b> (§7): the array-of-objects-with-counter pattern and the association class. 15 min.</span></li>
<li><span><b>Lab Mid Set A</b> then <b>Set B</b>: type them from scratch, then compare. 60 min.</span></li>
<li><span><b>Summer 2025 paper</b> and the <b>mock</b> under a timer. 60 min.</span></li>
<li><span>Drills, then Problem Set 06 (closest to the mid style), 05 and 07.</span></li></ol>`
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
        id: 'abstract', title: '5. Abstract class',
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
<p>Full notes and rules: <a href="#/learn/oop/abstract">Theory → Abstract classes</a>. Practice: Problem Set 07.</p>`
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

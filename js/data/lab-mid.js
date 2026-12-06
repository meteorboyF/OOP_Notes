// Lab Mid practice: past Lab Mid papers (Set A, Set B, Summer 2025) + a mock, Lab Class 4 code, and output drills.
// Outputs come from real Java (verify/ → lab-outputs.js).
(function () {
  const { code, highlight } = OOP;
  const add = OOP.labAdd;

  add('lm-paper', [
    {
      id: 'lm-a', title: 'Lab Mid Set A: University Management System', short: 'Person → Student / Professor (thesis array), Course (2 ctors), Enrollment (grade −1 = Pending)',
      prompt: `<p><b>[25 marks]</b> Design the classes:</p><ol>
<li><b>Person</b> [3]: private name, age; getters/setters (age valid only if 0 &lt; age &lt; 120); <code>getDetails()</code> → "Person: name, age"; a constructor (name, age).</li>
<li><b>Student extends Person</b> [2]: field major; a 3-argument constructor; override getDetails() → "Student: name, age, major".</li>
<li><b>Professor extends Person</b> [6]: department, <code>Student[] thesisStudents</code> (size 5); a 3-argument constructor; override getDetails() → "Professor: name, age, department"; <code>addThesisStudent(Student s)</code>; <code>thesisStudentInfo()</code> prints all thesis students.</li>
<li><b>Course</b> [3]: private code, title; constructor (code, title); constructor (code) with title "TBD"; <code>courseInfo()</code> → "Course: code - title".</li>
<li><b>Enrollment</b> [4]: Student, Course, Professor, double grade (default −1 = not graded); constructor (Student, Course, Professor); <code>assignGrade(double g)</code> valid only if 0 ≤ g ≤ 100; <code>getReport()</code> → "studentName enrolled in courseTitle under professorName: grade" ("Pending" if not graded).</li></ol>
<p><b>Main</b> [7]: (1) 4 Students + 2 Professors in a <code>Person[]</code>, printed polymorphically. (2) 2 thesis students per professor. (3) 2 Courses with different constructors, print info. (4) At least 2 enrollments. (5) Valid and invalid grades. (6) All reports. (7) Thesis students of both professors.</p>`,
      idea: '<p>Each requirement maps to a pattern from the <a href="#/learn/lab-mid">Lab Mid notes</a>: private + getters (§1), super(name, age) (§2), overriding (§3), constructor overloading (§4), the array with a counter (§7), and the association class with a −1 sentinel (§7). Professor-only methods need a cast when the object is stored in a Person[].</p>',
      code: code`
class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        setAge(age);
    }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getAge() { return age; }
    public void setAge(int age) {
        if (age > 0 && age < 120) this.age = age;
    }
    public String getDetails() {
        return "Person: " + name + ", " + age;
    }
}

class Student extends Person {
    String major;

    public Student(String name, int age, String major) {
        super(name, age);
        this.major = major;
    }
    @Override
    public String getDetails() {
        return "Student: " + getName() + ", " + getAge() + ", " + major;
    }
}

class Professor extends Person {
    String department;
    Student[] thesisStudents = new Student[5];
    int studentCount = 0;

    public Professor(String name, int age, String department) {
        super(name, age);
        this.department = department;
    }
    @Override
    public String getDetails() {
        return "Professor: " + getName() + ", " + getAge() + ", " + department;
    }
    public void addThesisStudent(Student s) {
        if (studentCount < thesisStudents.length) {
            thesisStudents[studentCount] = s;
            studentCount++;
        } else {
            System.out.println("Thesis list is full");
        }
    }
    public void thesisStudentInfo() {
        System.out.println("Thesis students of " + getName() + ":");
        for (int i = 0; i < studentCount; i++)
            System.out.println("  " + thesisStudents[i].getDetails());
    }
}

class Course {
    private String code;
    private String title;

    public Course(String code, String title) {
        this.code = code;
        this.title = title;
    }
    public Course(String code) {
        this(code, "TBD");
    }
    public String getTitle() { return title; }
    public String courseInfo() {
        return "Course: " + code + " - " + title;
    }
}

class Enrollment {
    Student student;
    Course course;
    Professor professor;
    double grade = -1;

    public Enrollment(Student student, Course course, Professor professor) {
        this.student = student;
        this.course = course;
        this.professor = professor;
    }
    public void assignGrade(double g) {
        if (g >= 0 && g <= 100) grade = g;
        else System.out.println("Invalid grade " + g + " ignored");
    }
    public String getReport() {
        String result = (grade == -1) ? "Pending" : String.valueOf(grade);
        return student.getName() + " enrolled in " + course.getTitle()
                + " under " + professor.getName() + ": " + result;
    }
}

public class UniversityMain {
    public static void main(String[] args) {
        // 1. Person[] printed polymorphically
        Person[] people = new Person[6];
        people[0] = new Student("Alice", 20, "CSE");
        people[1] = new Student("Bob", 21, "BBA");
        people[2] = new Student("Charles", 22, "EEE");
        people[3] = new Student("Dan", 23, "Economics");
        people[4] = new Professor("Dr. Einstein", 50, "Engineering");
        people[5] = new Professor("Dr. Gates", 55, "Business");
        for (Person p : people)
            System.out.println(p.getDetails());

        // 2. two thesis students per professor (cast: the array type is Person)
        Professor p1 = (Professor) people[4];
        Professor p2 = (Professor) people[5];
        p1.addThesisStudent((Student) people[0]);
        p1.addThesisStudent((Student) people[2]);
        p2.addThesisStudent((Student) people[1]);
        p2.addThesisStudent((Student) people[3]);

        // 3. two constructors
        Course c1 = new Course("CSE1115", "Object Oriented Programming");
        Course c2 = new Course("CSE2215");
        System.out.println(c1.courseInfo());
        System.out.println(c2.courseInfo());

        // 4. enrollments
        Enrollment e1 = new Enrollment((Student) people[0], c1, p1);
        Enrollment e2 = new Enrollment((Student) people[2], c2, p1);
        Enrollment e3 = new Enrollment((Student) people[1], c1, p2);

        // 5. valid and invalid grades (e3 only gets an invalid one)
        e1.assignGrade(90);
        e2.assignGrade(-10);
        e3.assignGrade(150);

        // 6. reports
        System.out.println(e1.getReport());
        System.out.println(e2.getReport());
        System.out.println(e3.getReport());

        // 7. thesis students
        p1.thesisStudentInfo();
        p2.thesisStudentInfo();
    }
}`,
      explain: `<ul><li><b>Polymorphic printing:</b> <code>p.getDetails()</code> through a Person reference runs Student’s or Professor’s override.</li>
<li><b>Casting:</b> <code>addThesisStudent</code> exists only in Professor, so <code>people[4].addThesisStudent(...)</code> doesn’t compile. Cast with <code>(Professor) people[4]</code>, and cast the argument with <code>(Student) people[0]</code>.</li>
<li><b>Course(code):</b> <code>this(code, "TBD")</code> reuses the other constructor. Setting <code>title = "TBD"</code> directly (as the instructor’s solution does) is also fine.</li>
<li><b>Pending:</b> grade stays −1 when every assignGrade call was invalid, so the report prints “Pending”. A valid grade prints as a double: <code>90.0</code>.</li>
<li><b>Instructor’s version</b> skips the "Invalid" messages and checks <code>grade &gt; 0 &amp;&amp; grade &lt; 100</code>. The paper says 0 ≤ g ≤ 100, so follow the paper.</li></ul>`,
      tips: ['Write the classes in the order of the question, then Main task by task with a comment per task: the marker can check each item quickly.', 'Constructor calls setAge(age) so the age validation also applies on creation.', 'Loop to studentCount, not thesisStudents.length (the empty slots are null → NullPointerException).']
    },
    {
      id: 'lm-b', title: 'Lab Mid Set B: Hospital Management System', short: 'Person → Patient / Doctor (patients array), Treatment (2 ctors), Appointment (fee −1 = Pending)',
      prompt: `<p><b>[25 marks]</b> Same skeleton as Set A:</p><ol>
<li><b>Person</b> [3]: private name, age; getters/setters (0 &lt; age &lt; 120); getDetails() → "Person: name, age"; constructor (name, age).</li>
<li><b>Patient extends Person</b> [2]: disease; 3-argument constructor; getDetails() → "Patient: name, age, disease".</li>
<li><b>Doctor extends Person</b> [6]: specialization, <code>Patient[] assignedPatients</code> (size 5); 3-argument constructor; getDetails() → "Doctor: name, age, specialization"; <code>addPatient(Patient p)</code>; <code>patientInfo()</code>.</li>
<li><b>Treatment</b> [3]: private treatmentCode, description; constructor (code, description); constructor (code) with "General Checkup"; <code>treatmentInfo()</code> → "Treatment: treatmentCode - description".</li>
<li><b>Appointment</b> [4]: Patient, Doctor, Treatment, double fee (default −1 = not paid); constructor; <code>assignFee(double f)</code> valid only if f ≥ 0; <code>getReport()</code> → "patientName treated by doctorName for treatmentDescription: fee" ("Pending" if not paid).</li></ol>
<p><b>Main</b> [7]: 4 Patients + 2 Doctors in a Person[] printed polymorphically; 2 patients per doctor; 2 Treatments with different constructors; at least 2 Appointments; valid and invalid fees; all reports; the patients of both doctors.</p>`,
      idea: '<p>Rename Set A: Student → Patient, Professor → Doctor, Course → Treatment, Enrollment → Appointment, grade → fee. Note that fee 0 is <b>valid</b> here (f ≥ 0), so the “not paid” marker must be −1, not 0.</p>',
      code: code`
class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        setAge(age);
    }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getAge() { return age; }
    public void setAge(int age) {
        if (age > 0 && age < 120) this.age = age;
    }
    public String getDetails() {
        return "Person: " + name + ", " + age;
    }
}

class Patient extends Person {
    String disease;

    public Patient(String name, int age, String disease) {
        super(name, age);
        this.disease = disease;
    }
    @Override
    public String getDetails() {
        return "Patient: " + getName() + ", " + getAge() + ", " + disease;
    }
}

class Doctor extends Person {
    String specialization;
    Patient[] assignedPatients = new Patient[5];
    int patientCount = 0;

    public Doctor(String name, int age, String specialization) {
        super(name, age);
        this.specialization = specialization;
    }
    @Override
    public String getDetails() {
        return "Doctor: " + getName() + ", " + getAge() + ", " + specialization;
    }
    public void addPatient(Patient p) {
        if (patientCount < assignedPatients.length) {
            assignedPatients[patientCount] = p;
            patientCount++;
        }
    }
    public void patientInfo() {
        System.out.println("Patients of " + getName() + ":");
        for (int i = 0; i < patientCount; i++)
            System.out.println("  " + assignedPatients[i].getDetails());
    }
}

class Treatment {
    private String treatmentCode;
    private String description;

    public Treatment(String treatmentCode, String description) {
        this.treatmentCode = treatmentCode;
        this.description = description;
    }
    public Treatment(String treatmentCode) {
        this(treatmentCode, "General Checkup");
    }
    public String getDescription() { return description; }
    public String treatmentInfo() {
        return "Treatment: " + treatmentCode + " - " + description;
    }
}

class Appointment {
    Patient patient;
    Doctor doctor;
    Treatment treatment;
    double fee = -1;

    public Appointment(Patient patient, Doctor doctor, Treatment treatment) {
        this.patient = patient;
        this.doctor = doctor;
        this.treatment = treatment;
    }
    public void assignFee(double f) {
        if (f >= 0) fee = f;
        else System.out.println("Invalid fee " + f + " ignored");
    }
    public String getReport() {
        String result = (fee == -1) ? "Pending" : String.valueOf(fee);
        return patient.getName() + " treated by " + doctor.getName()
                + " for " + treatment.getDescription() + ": " + result;
    }
}

public class HospitalMain {
    public static void main(String[] args) {
        Person[] people = {
            new Patient("Alice", 10, "Fever"),
            new Patient("Bob", 11, "Common Cold"),
            new Patient("Charles", 12, "Stomach Pain"),
            new Patient("Dan", 13, "Food Poisoning"),
            new Doctor("Dr. Einstein", 50, "Medicine"),
            new Doctor("Dr. Gates", 52, "Gastroenterology")
        };
        for (Person p : people)
            System.out.println(p.getDetails());

        Doctor d1 = (Doctor) people[4];
        Doctor d2 = (Doctor) people[5];
        d1.addPatient((Patient) people[0]);
        d1.addPatient((Patient) people[1]);
        d2.addPatient((Patient) people[2]);
        d2.addPatient((Patient) people[3]);

        Treatment t1 = new Treatment("X12", "Antibiotics");
        Treatment t2 = new Treatment("Y07");
        System.out.println(t1.treatmentInfo());
        System.out.println(t2.treatmentInfo());

        Appointment a1 = new Appointment((Patient) people[0], d1, t1);
        Appointment a2 = new Appointment((Patient) people[1], d1, t2);
        Appointment a3 = new Appointment((Patient) people[2], d2, t2);

        a1.assignFee(900);
        a2.assignFee(-10);
        a3.assignFee(0);

        System.out.println(a1.getReport());
        System.out.println(a2.getReport());
        System.out.println(a3.getReport());

        d1.patientInfo();
        d2.patientInfo();
    }
}`,
      explain: '<ul><li>Initialising a <code>Person[]</code> with <code>{ new Patient(...), new Doctor(...) }</code> is the same as assigning each index.</li><li>a3 shows the edge case: fee 0 is valid (f ≥ 0), so the report prints <code>0.0</code>, not Pending.</li><li>Treatment’s description is private, so Appointment uses <code>getDescription()</code>.</li></ul>',
      tips: ['If the paper only says "store them in a Person[]", you still need casts to call Doctor-only methods: keep Doctor references (d1, d2) to avoid repeating the cast.']
    },
    {
      id: 'lm-252', title: 'Lab Mid Summer 2025 (252): Student Management System', short: 'private fields, cgpa = avg/30, GraduateStudent(researchTopic) only, overloaded calculateAverage',
      prompt: `<p><b>[20 marks]</b></p><ol>
<li><b>Student</b>: name, rollNumber, marks1, marks2, marks3 (int), cgpa (double, = average marks ÷ 30). These attributes <b>must not be directly accessible and changed from outside</b>. Write the necessary constructors, <code>calculateCGPA()</code> (calculates and updates the CGPA) and <code>getDetails()</code> (prints name, roll, marks and CGPA).</li>
<li><b>GraduateStudent extends Student</b>: researchTopic. A constructor that <b>only takes researchTopic</b>, but it must still initialise name, rollNumber, marks and cgpa. Override getDetails() to include the research topic.</li>
<li><b>StudentOperations</b>: <code>calculateAverage(Student s)</code> returns the average marks of one student; <code>calculateAverage(Student s1, Student s2)</code> returns the average of two students (all 6 marks ÷ 6).</li>
<li><b>Main</b>: at least 5 students (3 Student + 2 GraduateStudent) in an array; print details with a for-each loop; call all the methods.</li></ol>`,
      idea: '<p>“Not directly accessible” → <b>private</b> + getters (no setters for marks needed). GraduateStudent must call a parent constructor, so give it fixed default values: <code>super("Unknown", 0, 0, 0, 0)</code>. Better: also give Student a no-arg constructor and call <code>super()</code>, or pass better defaults. The marks are ints, so divide by 3.0 / 6.0.</p>',
      code: code`
class Student {
    private String name;
    private int rollNumber;
    private int marks1, marks2, marks3;
    private double cgpa;

    public Student(String name, int rollNumber, int marks1, int marks2, int marks3) {
        this.name = name;
        this.rollNumber = rollNumber;
        this.marks1 = marks1;
        this.marks2 = marks2;
        this.marks3 = marks3;
        calculateCGPA();
    }

    public void calculateCGPA() {
        double average = (marks1 + marks2 + marks3) / 3.0;
        cgpa = average / 30;
    }

    public String getName() { return name; }
    public int getRollNumber() { return rollNumber; }
    public int getMarks1() { return marks1; }
    public int getMarks2() { return marks2; }
    public int getMarks3() { return marks3; }
    public double getCgpa() { return cgpa; }

    public void getDetails() {
        System.out.printf("%s (Roll %d) Marks: %d %d %d CGPA: %.2f%n",
                name, rollNumber, marks1, marks2, marks3, cgpa);
    }
}

class GraduateStudent extends Student {
    private String researchTopic;

    public GraduateStudent(String researchTopic) {
        super("Graduate", 900, 100, 100, 100);   // fixed values for the parent part
        this.researchTopic = researchTopic;
    }

    @Override
    public void getDetails() {
        super.getDetails();
        System.out.println("  Research topic: " + researchTopic);
    }
}

class StudentOperations {
    public double calculateAverage(Student s) {
        return (s.getMarks1() + s.getMarks2() + s.getMarks3()) / 3.0;
    }
    public double calculateAverage(Student s1, Student s2) {
        int total = s1.getMarks1() + s1.getMarks2() + s1.getMarks3()
                  + s2.getMarks1() + s2.getMarks2() + s2.getMarks3();
        return total / 6.0;
    }
}

public class Main {
    public static void main(String[] args) {
        Student[] students = new Student[5];
        students[0] = new Student("Ayan", 101, 80, 85, 90);
        students[1] = new Student("Bristy", 102, 70, 75, 72);
        students[2] = new Student("Chayan", 103, 88, 92, 95);
        students[3] = new GraduateStudent("Machine Learning");
        students[4] = new GraduateStudent("Computer Vision");

        for (Student s : students)
            s.getDetails();

        StudentOperations ops = new StudentOperations();
        System.out.printf("Average of %s: %.2f%n", students[0].getName(), ops.calculateAverage(students[0]));
        System.out.printf("Average of %s and %s: %.2f%n", students[0].getName(), students[1].getName(),
                ops.calculateAverage(students[0], students[1]));

        students[2].calculateCGPA();
        System.out.println("CGPA of " + students[2].getName() + ": " + students[2].getCgpa());
    }
}`,
      explain: `<ul><li><b>cgpa</b> = (80 + 85 + 90) / 3.0 / 30 = 85 / 30 = 2.833… → printf %.2f prints 2.83. The graduate students have 100s → 3.33.</li>
<li><b>GraduateStudent(String researchTopic)</b>: the first line must call a Student constructor. Student has none without arguments, so pass fixed values. Without that line: <i>constructor Student in class Student cannot be applied to given types</i>.</li>
<li>The private fields of Student are invisible in GraduateStudent, so its getDetails() calls <code>super.getDetails()</code> and adds a line.</li>
<li><b>Overloading:</b> both methods are called calculateAverage; Java picks by the number of arguments.</li>
<li><code>for (Student s : students) s.getDetails();</code> is polymorphic: the GraduateStudent objects print their research topic.</li></ul>`,
      tips: ['getDetails() here prints (void), unlike the Fall papers where it returns a String. Read the verb: "prints" vs "returns".', 'Use / 3.0, not / 3: int / int drops the decimals.']
    },
    {
      id: 'lm-mock', title: 'Mock Lab Mid: Library Management System', short: 'Same skeleton as Sets A/B: Person → Member / Librarian, Book, Loan (fine −1 = Not returned)',
      prompt: `<p><b>[25 marks, 75 min]</b> Practise the exact Fall format with new names.</p><ol>
<li><b>Person</b> [3]: private name, age; getters/setters (valid if 0 &lt; age &lt; 120); getDetails() → "Person: name, age"; constructor (name, age).</li>
<li><b>Member extends Person</b> [2]: memberId (String); 3-argument constructor; getDetails() → "Member: name, age, memberId".</li>
<li><b>Librarian extends Person</b> [6]: shift (String), <code>Member[] helpedMembers</code> (size 3); 3-argument constructor; getDetails() → "Librarian: name, age, shift"; <code>helpMember(Member m)</code> (print "List full" when full); <code>helpedInfo()</code>.</li>
<li><b>Book</b> [3]: private isbn, title, author; constructor (isbn, title, author); constructor (isbn, title) with author "Anonymous"; <code>bookInfo()</code> → "Book: title by author (isbn)".</li>
<li><b>Loan</b> [4]: Member, Book, Librarian, double fine (default −1 = not returned yet); constructor; <code>returnBook(int lateDays)</code>: if lateDays &lt; 0 ignore, else fine = lateDays × 5; <code>getReport()</code> → "memberName borrowed title from librarianName: fine" ("Not returned" if −1).</li></ol>
<p><b>Main</b> [7]: 3 Members + 2 Librarians in a Person[], printed polymorphically, and count how many are Librarians using <code>instanceof</code>; make one librarian help 4 members (the 4th must fail); 2 Books with different constructors; 3 loans, return two of them (one invalid lateDays); print reports; print helped members.</p>`,
      idea: '<p>New twists compared to the past papers: a full array (size 3, 4 adds), <code>instanceof</code> counting, and a fine that is calculated instead of assigned. Everything else is the Set A template.</p>',
      code: code`
class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        setAge(age);
    }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getAge() { return age; }
    public void setAge(int age) {
        if (age > 0 && age < 120) this.age = age;
        else System.out.println("Invalid age for " + name + ": " + age);
    }
    public String getDetails() {
        return "Person: " + name + ", " + age;
    }
}

class Member extends Person {
    String memberId;

    public Member(String name, int age, String memberId) {
        super(name, age);
        this.memberId = memberId;
    }
    @Override
    public String getDetails() {
        return "Member: " + getName() + ", " + getAge() + ", " + memberId;
    }
}

class Librarian extends Person {
    String shift;
    Member[] helpedMembers = new Member[3];
    int count = 0;

    public Librarian(String name, int age, String shift) {
        super(name, age);
        this.shift = shift;
    }
    @Override
    public String getDetails() {
        return "Librarian: " + getName() + ", " + getAge() + ", " + shift;
    }
    public void helpMember(Member m) {
        if (count < helpedMembers.length) helpedMembers[count++] = m;
        else System.out.println("List full, cannot add " + m.getName());
    }
    public void helpedInfo() {
        System.out.println(getName() + " helped " + count + " member(s):");
        for (int i = 0; i < count; i++)
            System.out.println("  " + helpedMembers[i].getDetails());
    }
}

class Book {
    private String isbn, title, author;

    public Book(String isbn, String title, String author) {
        this.isbn = isbn;
        this.title = title;
        this.author = author;
    }
    public Book(String isbn, String title) {
        this(isbn, title, "Anonymous");
    }
    public String getTitle() { return title; }
    public String bookInfo() {
        return "Book: " + title + " by " + author + " (" + isbn + ")";
    }
}

class Loan {
    Member member;
    Book book;
    Librarian librarian;
    double fine = -1;

    public Loan(Member member, Book book, Librarian librarian) {
        this.member = member;
        this.book = book;
        this.librarian = librarian;
    }
    public void returnBook(int lateDays) {
        if (lateDays >= 0) fine = lateDays * 5;
    }
    public String getReport() {
        String f = (fine == -1) ? "Not returned" : String.valueOf(fine);
        return member.getName() + " borrowed " + book.getTitle() + " from " + librarian.getName() + ": " + f;
    }
}

public class LibraryMain {
    public static void main(String[] args) {
        Person[] people = {
            new Member("Rafi", 19, "M-01"),
            new Member("Sara", 150, "M-02"),
            new Member("Tanim", 21, "M-03"),
            new Librarian("Mr. Karim", 40, "Morning"),
            new Librarian("Ms. Laila", 35, "Evening")
        };
        int librarians = 0;
        for (Person p : people) {
            System.out.println(p.getDetails());
            if (p instanceof Librarian) librarians++;
        }
        System.out.println("Librarians: " + librarians);

        Librarian lib = (Librarian) people[3];
        lib.helpMember((Member) people[0]);
        lib.helpMember((Member) people[1]);
        lib.helpMember((Member) people[2]);
        lib.helpMember(new Member("Uma", 22, "M-04"));

        Book b1 = new Book("978-0134685991", "Effective Java", "Joshua Bloch");
        Book b2 = new Book("111-2223334445", "Folk Tales");
        System.out.println(b1.bookInfo());
        System.out.println(b2.bookInfo());

        Loan l1 = new Loan((Member) people[0], b1, lib);
        Loan l2 = new Loan((Member) people[2], b2, (Librarian) people[4]);
        Loan l3 = new Loan((Member) people[1], b2, lib);
        l1.returnBook(3);
        l2.returnBook(-2);
        l3.returnBook(0);

        System.out.println(l1.getReport());
        System.out.println(l2.getReport());
        System.out.println(l3.getReport());

        lib.helpedInfo();
        ((Librarian) people[4]).helpedInfo();
    }
}`,
      explain: `<ul><li><b>Sara, age 150:</b> the constructor calls setAge, which rejects 150, so her age stays at the default <b>0</b>. Her name is already set, which is why the message can print it.</li>
<li><b>instanceof</b> counts the objects whose real type is Librarian (2).</li>
<li><code>helpedMembers[count++] = m</code> stores at index count, <i>then</i> increments: a compact form of the two-line version.</li>
<li>l2’s lateDays is invalid, so its fine stays −1 → "Not returned". l3 returned on time → <code>0.0</code>.</li>
<li><code>lateDays * 5</code> is an int, stored in a double → prints <code>15.0</code>.</li></ul>`,
      tips: ['Time yourself: 10 min for Person + subclasses, 15 for the array class, 15 for Book + Loan, 20 for Main, 15 spare for compile errors.']
    }
  ]);

  add('lm-class', [
    {
      id: 'lm-c1', title: 'Code1: private fields, getters/setters, private method', short: 'Animal with private name/id',
      prompt: '<p>Instructor’s Class 4 code. Make <code>name</code> and <code>id</code> private, access them through getters/setters, and call a private method from inside the class.</p>',
      idea: '<p>Outside the class, <code>a1.name = "Tom"</code> and <code>a1.f1()</code> are compile errors (private). Inside, <code>Print()</code> can use both.</p>',
      code: code`
class Animal {
    private String name;   // cannot be used outside the class
    private int id;

    public void Print() {
        System.out.println("Name: " + name + ", Id: " + id);
        f1();              // a private method can be called inside the class
    }

    private void f1() {
        System.out.println("PRIVATE FUNCTION");
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
}

public class Code1 {
    public static void main(String[] args) {
        Animal a1 = new Animal();
        // a1.name = "Tom";   // ERROR: name has private access in Animal
        a1.setName("Tom");
        System.out.println("Name: " + a1.getName());
        // a1.id = 10;        // ERROR
        a1.setId(10);
        System.out.println("Id: " + a1.getId());
        a1.Print();
        // a1.f1();           // ERROR: f1() has private access in Animal
    }
}`,
      explain: '<p>The compile error text: <code>name has private access in Animal</code>. Getters and setters can be generated in IntelliJ with Alt+Insert.</p>'
    },
    {
      id: 'lm-c2', title: 'Code2: Car → Toyota with super(name, modelNo)', short: 'extends, inherited methods, super(...) first',
      prompt: '<p>Instructor’s Class 4 code. Toyota inherits every field and method of Car and adds <code>carType</code> and <code>FastDrive()</code>.</p>',
      idea: '<p>Car only has a 2-argument constructor, so Toyota’s constructor must start with <code>super(name, modelNo)</code>. If Car also had <code>Car(){}</code>, the super call would not be needed.</p>',
      code: code`
class Car {
    String name;
    String modelNo;

    Car(String name, String modelNo) {
        this.name = name;
        this.modelNo = modelNo;
    }
    // Car(){}  // with a no-arg constructor, super() would not be needed

    void Brake() { System.out.println("Stop the car"); }
    void Accelerate() { System.out.println("Speed Up"); }
    void Start() { System.out.println("Vroom Vroom"); }
}

class Toyota extends Car {   // Toyota inherits all variables and methods of Car
    String carType;

    Toyota(String name, String modelNo, String carType) {
        super(name, modelNo);  // must come first
        this.carType = carType;
    }

    void FastDrive() { System.out.println("Toyota goes Vroom Vroom"); }
}

public class Code2 {
    public static void main(String[] args) {
        Car c1 = new Car("Gari", "Dhaka Metro A");
        c1.Accelerate();
        c1.Brake();
        c1.Start();
        // c1.FastDrive();   // ERROR: Car has no FastDrive()

        Toyota t1 = new Toyota("Toyota Gari", "Chittagong Metro B", "Allion");
        t1.Accelerate();
        t1.Brake();
        t1.Start();
        t1.FastDrive();
        System.out.println(t1.name + " | " + t1.modelNo + " | " + t1.carType);
    }
}`,
      explain: '<p>A child can use everything the parent has, but the parent can’t use the child’s additions. The last line (added here) shows that the inherited fields were set through super(...).</p>'
    },
    {
      id: 'lm-c3', title: 'PracticeMain: Shape2D → Rectangle, Circle', short: 'Circle(int radius) calls super(radius, radius)',
      prompt: '<p>Instructor’s practice code: Shape2D(length, width); Rectangle and Circle extend it and define Area() and Perimeter().</p>',
      idea: '<p>Circle has only one parameter, but the parent needs two, so it passes radius twice: <code>super(radius, radius)</code>.</p>',
      code: code`
class Shape2D {
    int length;
    int width;

    public Shape2D(int length, int width) {
        this.length = length;
        this.width = width;
    }
}

class Rectangle extends Shape2D {
    public Rectangle(int length, int width) {
        super(length, width);
    }
    double Area() { return length * width; }
    double Perimeter() { return 2 * (length + width); }
}

class Circle extends Shape2D {
    int radius;

    Circle(int radius) {
        super(radius, radius);
        this.radius = radius;
    }
    double Area() { return Math.PI * radius * radius; }
    double Perimeter() { return 2 * Math.PI * radius; }
}

public class PracticeMain {
    public static void main(String[] args) {
        Rectangle r1 = new Rectangle(10, 50);
        System.out.println("R1 Area: " + r1.Area());
        System.out.println("R1 Perimeter: " + r1.Perimeter());

        Circle c1 = new Circle(10);
        System.out.println("C1 Area: " + c1.Area());
        System.out.println("C1 Perimeter: " + c1.Perimeter());
    }
}`,
      explain: '<p><code>length * width</code> is int 500, returned as double → <code>500.0</code>. π × 100 = 314.1592653589793.</p>'
    },
    {
      id: 'lm-c4', title: 'Lecture notes: Shape2D (private color) → Rectangle, Circle', short: 'Encapsulation + inheritance combined',
      prompt: '<p>From the Class 4 lecture notes: Shape2D stores a <b>private</b> color (constructor, getColor, setColor, displayColor). Rectangle (private length, width) and Circle (private radius) extend it, with validating setters (value &gt; 0), calculateArea(), and calculatePerimeter() / calculateCircumference().</p>',
      idea: '<p>The children can’t read <code>color</code> directly; they inherit getColor() and displayColor(). Their own fields are private too, with setters that reject non-positive values.</p>',
      code: code`
class Shape2D {
    private String color;

    Shape2D(String color) { this.color = color; }
    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }
    public void displayColor() { System.out.println("Color: " + color); }
}

class Rectangle extends Shape2D {
    private double length;
    private double width;

    Rectangle(String color, double length, double width) {
        super(color);
        this.length = length;
        this.width = width;
    }
    public double getLength() { return length; }
    public void setLength(double length) { if (length > 0) this.length = length; }
    public double getWidth() { return width; }
    public void setWidth(double width) { if (width > 0) this.width = width; }
    public double calculateArea() { return length * width; }
    public double calculatePerimeter() { return 2 * (length + width); }
}

class Circle extends Shape2D {
    private double radius;

    Circle(String color, double radius) {
        super(color);
        this.radius = radius;
    }
    public double getRadius() { return radius; }
    public void setRadius(double radius) { if (radius > 0) this.radius = radius; }
    public double calculateArea() { return Math.PI * radius * radius; }
    public double calculateCircumference() { return 2 * Math.PI * radius; }
}

public class Main {
    public static void main(String[] args) {
        Rectangle r = new Rectangle("Red", 4, 5);
        r.displayColor();
        System.out.println("Rectangle area: " + r.calculateArea());
        System.out.println("Rectangle perimeter: " + r.calculatePerimeter());

        r.setLength(-3);              // rejected
        r.setColor("Blue");
        System.out.println(r.getColor() + " rectangle, length still " + r.getLength());

        Circle c = new Circle("Green", 2);
        c.displayColor();
        System.out.printf("Circle area: %.2f%n", c.calculateArea());
        System.out.printf("Circle circumference: %.2f%n", c.calculateCircumference());
    }
}`,
      explain: '<p>setLength(-3) fails validation, so the length stays 4.0. setColor is inherited from Shape2D and changes the private color through the public method.</p>'
    }
  ]);

  // ====================================================================== PREDICT THE OUTPUT
  const quick = (id, title, short, src, hint, explain) => ({
    id, title, short,
    prompt: '<p>What is the exact output? (If it doesn’t compile, say which line and why.)</p>' + highlight(src),
    idea: '<p>' + hint + '</p>', code: src, explain
  });
  add('lm-quick', [
    quick('lq-1', 'Constructor chain order', 'Three levels, each prints', code`
class A {
    A() { System.out.println("A()"); }
}
class B extends A {
    B() { System.out.println("B()"); }
    B(int x) { this(); System.out.println("B(int) " + x); }
}
class C extends B {
    C() { super(5); System.out.println("C()"); }
}
public class Main {
    public static void main(String[] args) {
        new C();
        System.out.println("---");
        new B();
    }
}`, 'Every constructor first finishes its parent constructor (or another one via this(...)).', '<p>C() → super(5) → B(int) → this() → B() → implicit super() → A(). So A() prints first, then B(), then B(int) 5, then C(). <code>new B()</code> prints A() then B().</p>'),
    quick('lq-2', 'Overriding picks the object’s method', 'Parent reference, child object', code`
class Animal {
    String name = "animal";
    void sound() { System.out.println("..."); }
    void intro() { System.out.print("I am an " + name + ": "); sound(); }
}
class Dog extends Animal {
    void sound() { System.out.println("Woof"); }
    void fetch() { System.out.println("Fetching"); }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.sound();
        a.intro();
        ((Dog) a).fetch();
        Animal b = new Animal();
        b.intro();
    }
}`, 'A call to an overridden method (even from inside a parent method) runs the version of the real object.', '<p><code>a.sound()</code> → Woof. <code>intro()</code> is inherited, but its call to <code>sound()</code> still goes to Dog’s version. <code>a.fetch()</code> without the cast would not compile; with the cast it works. b is a real Animal → "...".</p>'),
    quick('lq-3', 'Overloading vs overriding', 'Which print runs?', code`
class Printer {
    void print(int x) { System.out.println("int " + x); }
    void print(double x) { System.out.println("double " + x); }
    void print(String s) { System.out.println("String " + s); }
}
class FancyPrinter extends Printer {
    void print(int x) { System.out.println("fancy int " + x); }
}
public class Main {
    public static void main(String[] args) {
        Printer p = new FancyPrinter();
        p.print(3);
        p.print(3.0);
        p.print('A');
        p.print("3");
        p.print(3 + 4 + "3");
    }
}`, 'First the compiler picks the overload from the argument type; then the object picks the override.', '<p>print(3) → the int overload, overridden by FancyPrinter → "fancy int 3". print(3.0) → double. print(\'A\') → a char widens to int (closest match) → "fancy int 65". "3" → String. 3 + 4 + "3" = "73" → String 73.</p>'),
    quick('lq-4', 'Private field, getter, setter validation', 'Does the value change?', code`
class Account {
    private double balance;
    Account(double b) { setBalance(b); }
    public double getBalance() { return balance; }
    public void setBalance(double b) {
        if (b >= 0) balance = b;
        else System.out.println("Rejected " + b);
    }
    public void withdraw(double amt) {
        if (amt <= balance) balance -= amt;
        else System.out.println("Insufficient");
    }
}
public class Main {
    public static void main(String[] args) {
        Account a = new Account(-50);
        System.out.println(a.getBalance());
        a.setBalance(200);
        a.withdraw(500);
        a.withdraw(80);
        System.out.println(a.getBalance());
    }
}`, 'The constructor goes through the setter too.', '<p>new Account(-50) → the setter rejects it → balance stays 0.0. Then 200, the withdrawal of 500 fails, 80 succeeds → 120.0.</p>'),
    quick('lq-5', 'Missing super(...)', 'Will it compile without the marked line?', code`
class Person {
    String name;
    Person(String name) { this.name = name; }
}
class Student extends Person {
    int id;
    Student(int id) {
        super("Unknown");   // FIX: without this line it does not compile
        this.id = id;
    }
}
public class Main {
    public static void main(String[] args) {
        Student s = new Student(7);
        System.out.println(s.id);
    }
}`, 'Cover the FIX line. What does Java insert at the top of Student(int)?', '<p>Without the FIX line: <b>compile error</b> at <code>Student(int id) {</code>: Java inserts <code>super();</code>, but Person has no no-arg constructor (<i>constructor Person in class Person cannot be applied to given types</i>). Fix: <code>super("Unknown");</code> as the first line, or add <code>Person() {}</code>. With the fix it prints 7 (and name is "Unknown").</p>'),
    quick('lq-6', 'Field hiding vs method overriding', 'Fields are NOT polymorphic', code`
class P {
    int x = 10;
    int getX() { return x; }
}
class Q extends P {
    int x = 20;
    int getX() { return x; }
    void both() { System.out.println(x + " " + super.x + " " + super.getX()); }
}
public class Main {
    public static void main(String[] args) {
        P obj = new Q();
        System.out.println(obj.x);
        System.out.println(obj.getX());
        ((Q) obj).both();
    }
}`, 'Fields are chosen by the reference type, methods by the object.', '<p><code>obj.x</code>: the reference type is P → 10. <code>obj.getX()</code> → Q’s override → 20. In both(): x = 20, super.x = 10, super.getX() runs P’s method, which reads P’s x → 10.</p>'),
    quick('lq-7', 'Polymorphic array with a counter', 'Array of objects inside an object', code`
class Item {
    String n;
    Item(String n) { this.n = n; }
    String info() { return "Item " + n; }
}
class Food extends Item {
    Food(String n) { super(n); }
    String info() { return "Food " + n; }
}
class Bag {
    Item[] items = new Item[3];
    int count = 0;
    void add(Item i) {
        if (count < items.length) items[count++] = i;
        else System.out.println("Full: " + i.n);
    }
    void show() {
        for (int i = 0; i < count; i++) System.out.println(items[i].info());
    }
}
public class Main {
    public static void main(String[] args) {
        Bag b = new Bag();
        b.add(new Item("pen"));
        b.add(new Food("apple"));
        Item x = new Food("rice");
        b.add(x);
        b.add(new Item("cup"));
        x.n = "bread";
        b.show();
        System.out.println(b.count);
    }
}`, 'The array stores references; changing x afterwards changes the stored object.', '<p>The fourth add fails ("Full: cup"). x points to the same object stored in items[2], so after <code>x.n = "bread"</code> show() prints "Food bread". The count is 3.</p>'),
    quick('lq-8', 'super.method() inside an override', 'Chaining up the hierarchy', code`
class A {
    String who() { return "A"; }
}
class B extends A {
    String who() { return "B>" + super.who(); }
}
class C extends B {
    String who() { return "C>" + super.who(); }
}
public class Main {
    public static void main(String[] args) {
        A[] arr = { new A(), new B(), new C() };
        for (A a : arr) System.out.println(a.who());
    }
}`, 'super.who() goes one level up from the class where it is written.', '<p>A → "A". B → "B>" + A’s → "B>A". C → "C>" + B’s who() → "C>B>A".</p>')
  ]);
})();

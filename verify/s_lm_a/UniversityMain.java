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
}

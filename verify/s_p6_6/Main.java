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
}

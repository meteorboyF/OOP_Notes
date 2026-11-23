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
}

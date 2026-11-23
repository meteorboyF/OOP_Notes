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
}

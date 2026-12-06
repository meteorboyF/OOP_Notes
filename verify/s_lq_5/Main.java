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
}

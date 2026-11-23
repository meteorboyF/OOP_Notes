class Person {
    String name;
    Person(String name) {
        this.name = name;
    }
}
class Student extends Person {
    String rollNo;
    Student(String name, String rollNo) {
        super(name);
        this.rollNo = rollNo;
    }
    void print() {
        System.out.println("Name: " + name + ", Roll: " + rollNo);
    }
}
public class Main {
    public static void main(String[] args) {
        Student s = new Student("Ayan", "011221001");
        s.print();
    }
}

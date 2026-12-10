class Printer {
    static void printDetails(Student s) {
        System.out.println("Student ID: " + s.id);
    }
}
public class Student {
    int id;

    public Student(int id) {
        this.id = id;
    }

    void register() {
        Printer.printDetails(this);
    }

    public static void main(String[] args) {
        Student s1 = new Student(101);
        Student s2 = new Student(202);
        s1.register();
        s2.register();
    }
}

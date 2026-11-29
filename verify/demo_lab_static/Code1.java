
class Student {
    int id;
    float cgpa;
    static String uni = "UIU";
    void f1() {
        System.out.println("Normal Function");
    }
    static void f2() {
        System.out.println("Static Function");
        System.out.println("University: " + uni);
    }
    void Print() {
        System.out.println("ID: " + id + ", CGPA: " + cgpa + ", UNI: " + uni);
    }
}
public class Code1 {
    public static void main(String[] args) {
        System.out.println("University: " + Student.uni);
        Student.f2();
        Student s1 = new Student();
        s1.cgpa = 3.5f;
        s1.id = 10;
        s1.uni = "BUET";
        s1.f1();
        s1.f2();
        s1.Print();
        Student s2 = new Student();
        s2.Print();
        s2.f2();
    }
}

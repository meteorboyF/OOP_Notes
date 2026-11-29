
class Student {
    float cgpa;
    int id;
    void PrintDetails(int marks) {
        System.out.println("ID: " + id + " CGPA: " + cgpa + " Marks: " + marks);
    }
}
public class Code2 {
    public static void main(String[] args) {
        Student s1;
        s1 = new Student();
        s1.id = 10;
        s1.cgpa = 3.5f;
        s1.PrintDetails(95);
        Student s2 = new Student();
        s2.id = 25;
        s2.cgpa = 3.78f;
        s2.PrintDetails(91);
        s1 = s2;
        s1.PrintDetails(100);
        s1.id = 50;
        System.out.println(s2.id);
    }
}

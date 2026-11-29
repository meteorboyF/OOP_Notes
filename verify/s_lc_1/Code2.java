class Student {
    float cgpa;
    int id;
    void PrintDetails(int marks) {
        System.out.println("ID: " + id + " CGPA: " + cgpa + " Marks: " + marks);
    }
}
class Point {
    int x = 5;  // default value, used if values are not assigned
    int y = 5;
    void PrintPt() {
        System.out.println("(" + x + "," + y + ")");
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

        s1 = s2;               // s1's old object is now garbage
        s1.PrintDetails(100);
        s2.PrintDetails(100);  // same object → same information

        s1.id = 50;
        System.out.println(s2.id);

        Point p = new Point();
        p.x = 3;
        p.y = 5;
        p.PrintPt();
        Point q = new Point(); // uses the defaults 5, 5
        q.PrintPt();
    }
}

class Human {
    void who() { System.out.println("human"); }
}
class Student extends Human {
    void who() { System.out.println("student"); }
    void study() { System.out.println("studying"); }
}
class Grad extends Student {
    void who() { System.out.println("grad"); }
}
public class Main {
    static void test(Human h) {
        h.who();
        if (h instanceof Student) {
            ((Student) h).study();
        }
    }
    public static void main(String[] args) {
        test(new Human());
        test(new Grad());
        Human h = new Student();
        Student s = (Student) h;
        System.out.println(h == s);
        System.out.println(h instanceof Grad);
        // Grad g = (Grad) h;  // compiles, but ClassCastException at run time
    }
}

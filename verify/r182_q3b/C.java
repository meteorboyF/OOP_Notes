class A {
    A() {
        System.out.println("Inside A");
    }
    A(String msg) {
        System.out.println("A: " + msg);
    }
}
class B extends A {
    B() {
        System.out.println("Inside B");
    }
    B(String msg) {
        System.out.println("B: " + msg);
    }
}
public class C extends B {
    C() {
        System.out.println("Inside C");
    }
    C(String msg) {
        System.out.println("C: " + msg);
    }
    public static void main(String[] args) {
        C c1 = new C();
        C c2 = new C("University");
    }
}

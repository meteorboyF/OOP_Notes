class A {
    { System.out.println("A: instance block"); }
    A() { System.out.println("A()"); }
    A(String msg) { System.out.println("A(String): " + msg); }
}
class B extends A {
    B() { System.out.println("B()"); }
    B(String msg) {
        super(msg);
        System.out.println("B(String): " + msg);
    }
}
class C extends B {
    { System.out.println("C: instance block"); }
    C(String msg) {
        System.out.println("C(String): " + msg);
    }
    C() {
        this("hi");
        System.out.println("C()");
    }
}
public class Main {
    public static void main(String[] args) {
        new C();
        new B("x");
    }
}

class A {
    A() { System.out.println("A()"); }
}
class B extends A {
    B() { System.out.println("B()"); }
    B(int x) { this(); System.out.println("B(int) " + x); }
}
class C extends B {
    C() { super(5); System.out.println("C()"); }
}
public class Main {
    public static void main(String[] args) {
        new C();
        System.out.println("---");
        new B();
    }
}

class A {
    String who() { return "A"; }
}
class B extends A {
    String who() { return "B>" + super.who(); }
}
class C extends B {
    String who() { return "C>" + super.who(); }
}
public class Main {
    public static void main(String[] args) {
        A[] arr = { new A(), new B(), new C() };
        for (A a : arr) System.out.println(a.who());
    }
}

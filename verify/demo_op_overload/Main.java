class P {
    void m() { System.out.println("P.m()"); }
    void m(double d) { System.out.println("P.m(double) " + d); }
}
class C extends P {
    void m() {
        System.out.println("C.m()");
        super.m(1.5);
    }
    void m(int a, double d) {
        m(d);
        System.out.println("C.m(int, double) " + a);
    }
    void m(String s) { System.out.println("C.m(String) " + s); }
}
public class Main {
    public static void main(String[] args) {
        P p = new C();
        C c = (C) p;
        p.m();
        p.m(7);
        c.m(3, 2.5);
        c.m("hi");
        // p.m("hi");  // compile error: P has no m(String)
    }
}

interface P1 {
    double h2(int x);
}
interface P2 {
    String k1();
    void k2();
}
interface P3 extends P1, P2 {
}
class Concrete implements P3 {
    @Override
    public double h2(int x) { return x * 2.0; }
    @Override
    public String k1() { return "k1"; }
    @Override
    public void k2() { System.out.println("k2"); }
}
public class Main {
    public static void main(String[] args) {
        Concrete c = new Concrete();
        System.out.println(c.h2(5));
        System.out.println(c.k1());
        c.k2();
    }
}

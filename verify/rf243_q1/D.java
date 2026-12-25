interface A {
    int a();
    int b();
}
interface B extends A {
    int x();
    int y();
}
abstract class C implements B {
    public abstract void p();
}
public class D extends C {
    private int u, v;
    public void setU(int u) { this.u = u; }
    public void setV(int v) { this.v = v; }

    @Override
    public int a() { return u + v; }
    @Override
    public int b() { return u * v; }
    @Override
    public int x() { return u % v; }
    @Override
    public int y() {
        int result = 1;
        for (int i = 0; i < v; i++) result *= u;
        return result;
    }
    @Override
    public void p() {
        System.out.println("a = " + a());
        System.out.println("b = " + b());
        System.out.println("x = " + x());
        System.out.println("y = " + y());
    }
    public static void main(String[] args) {
        D d = new D();
        d.setU(4);
        d.setV(10);
        d.p();
    }
}

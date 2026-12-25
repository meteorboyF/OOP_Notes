interface A {
    int p();
    int q();
}
interface B {
    int x();
    int y();
}
abstract class C implements A, B {
    public abstract int z();
}
class D extends C {
    @Override
    public int p() { System.out.println("p"); return 0; }
    @Override
    public int q() { System.out.println("q"); return 0; }
    @Override
    public int x() { System.out.println("x"); return 0; }
    @Override
    public int y() { System.out.println("y"); return 0; }
    @Override
    public int z() { System.out.println("z"); return 0; }
}
public class Main {
    public static void main(String[] args) {
        C c = new D();
        c.p(); c.q(); c.x(); c.y(); c.z();
    }
}

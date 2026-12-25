interface Inf1 {
    void m1();
    void m2();
}
interface Inf2 {
    void m3();
}
abstract class Abs {
    abstract void m4();
}
class Concrete extends Abs implements Inf1, Inf2 {   // extends first, then implements
    @Override
    public void m1() { System.out.println("m1"); }
    @Override
    public void m2() { System.out.println("m2"); }
    @Override
    public void m3() { System.out.println("m3"); }
    @Override
    void m4() { System.out.println("m4"); }
}
public class Main {
    public static void main(String[] args) {
        Concrete c = new Concrete();
        c.m1();
        c.m2();
        c.m3();
        c.m4();
    }
}

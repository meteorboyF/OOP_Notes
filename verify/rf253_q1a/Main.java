abstract class abs {
    abstract public void m1();
    public void m2() {}
}
interface I1 {
    public void m3();
    public void m4();
}
interface I2 {
    public void m5();
    public void m6();
}
abstract class Abstraction extends abs implements I1, I2 {   // the fix: abstract
    public void m1() {}
    public void m2() {}
    public void m3() {}
    public void m4() {}
    public void m5() {}
}
// only to test it: a concrete child supplies the missing m6()
class Child extends Abstraction {
    public void m6() { System.out.println("m6"); }
}
public class Main {
    public static void main(String[] args) {
        Abstraction a = new Child();
        a.m6();
    }
}

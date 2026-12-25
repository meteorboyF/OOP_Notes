interface I1 {
    void methodA();
}
interface I2 extends I1 {
    void methodB();
}
class InterfaceTest implements I2 {
    @Override
    public void methodA() { System.out.println("methodA"); }
    @Override
    public void methodB() { System.out.println("methodB"); }
}
public class Main {
    public static void main(String[] args) {
        InterfaceTest t = new InterfaceTest();
        t.methodA();
        t.methodB();
    }
}

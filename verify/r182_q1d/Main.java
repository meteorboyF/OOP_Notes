interface ABC {
    String s = "123";
    void method1(int a);
    void greeter();
}
abstract class C implements ABC {
    String s = "new";
    public void greeter() {
        System.out.println("Hi");
    }
}
class D extends C {
    public void method1(int a) { }
}
public class Main {
    public static void main(String[] args) {
        C c = new D();
        c.greeter();
        System.out.println(ABC.s + " " + c.s);
    }
}

abstract class A {
    A() {
        System.out.print("Hello ");
    }
}
class B extends A {
    B() {
        System.out.println("World");
    }
}
public class HelloWorld {
    public static void main(String[] args) {
        A a;
        a = new B();
    }
}

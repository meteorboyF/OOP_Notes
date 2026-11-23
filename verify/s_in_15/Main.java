interface A {
    default void display() {
        System.out.println("Display from A");
    }
}
interface B {
    default void display() {
        System.out.println("Display from B");
    }
}
class C implements A, B {
    @Override
    public void display() {
        A.super.display();
        B.super.display();
        System.out.println("Display from C");
    }
}
public class Main {
    public static void main(String[] args) {
        new C().display();
    }
}

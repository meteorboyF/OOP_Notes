interface InterfaceA {
    default void show() {
        System.out.println("Show from A");
    }
}
interface InterfaceB {
    default void show() {
        System.out.println("Show from B");
    }
}
class ClassC implements InterfaceA, InterfaceB {
    @Override
    public void show() {
        InterfaceB.super.show();
        System.out.println("ClassC decided to use B's version");
    }
}
public class Main {
    public static void main(String[] args) {
        new ClassC().show();
    }
}

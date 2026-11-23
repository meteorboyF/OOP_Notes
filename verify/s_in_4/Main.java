class Parent {
    void showMessage() {
        System.out.println("This is the parent class.");
    }
}
class Child extends Parent {
    @Override
    void showMessage() {
        super.showMessage();
        System.out.println("This is the child class.");
    }
}
public class Main {
    public static void main(String[] args) {
        new Child().showMessage();
    }
}

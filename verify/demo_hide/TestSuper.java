
class Parent {
    String name;
    void message() { System.out.println("Welcome to Parent class."); }
}
class Child extends Parent {
    String name;                 // hides Parent's name
    Child(String a, String b) {
        super.name = a;
        name = b;
    }
    void show() {
        System.out.println("superclass's name: " + super.name + "; subclass's name: " + name);
    }
    void message() { System.out.println("Welcome to Child class."); }
    void display() {
        message();
        super.message();
    }
}
public class TestSuper {
    public static void main(String[] args) {
        Child s = new Child("Parent", "Child");
        s.show();
        s.display();
    }
}

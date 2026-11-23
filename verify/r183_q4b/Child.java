class Parent {
    Parent() {
        System.out.println("Parent Class");
    }
}
public class Child extends Parent {
    Child() {
        System.out.println("Child Class");
    }
    public static void main(String[] args) {
        Child c = new Child();
    }
}

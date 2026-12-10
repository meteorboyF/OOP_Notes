class Parent {
    static void show() { System.out.println("Parent static"); }
    void instanceShow() { System.out.println("Parent instance"); }
}
class Child extends Parent {
    static void show() { System.out.println("Child static"); }
    @Override
    void instanceShow() { System.out.println("Child instance"); }
}
public class OverrideTrap {
    public static void main(String[] args) {
        Parent p = new Child();
        Child c = new Child();

        p.show();          // static: looks at the reference type, Parent
        p.instanceShow();  // instance: looks at the object, a Child
        c.show();          // reference type Child
        Parent.show();     // the honest way to write a static call
    }
}

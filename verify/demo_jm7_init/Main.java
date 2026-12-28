class Parent {
    static { System.out.println("1 static Parent"); }
    int p = 10;
    { System.out.println("3 block Parent, p=" + p); }
    Parent() {
        System.out.println("4 ctor Parent");
    }
}
class Child extends Parent {
    static { System.out.println("2 static Child"); }
    int c = 20;
    { System.out.println("5 block Child, c=" + c); }
    Child() {
        System.out.println("6 ctor Child");
    }
}
public class Main {
    public static void main(String[] args) {
        Child a = new Child();
        System.out.println("---");
        Child b = new Child();
    }
}

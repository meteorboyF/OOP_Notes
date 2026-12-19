class Base {
    static int count = 0;
    int id;
    { System.out.print("[init] "); }
    Base() { count++; id = count; System.out.println("Base " + id); }
}
class Child extends Base {
    Child() { System.out.println("Child " + id); }
}
public class Main {
    public static void main(String[] args) {
        new Base();
        new Child();
        Base b = new Child();
        System.out.println(Base.count + " " + b.id);
    }
}

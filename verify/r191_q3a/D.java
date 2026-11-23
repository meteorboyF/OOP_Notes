class B {
    void a() {
        System.out.println("I am first A inside B");
    }
}
class C extends B {
    void a(int a) {
        System.out.println("I am second a inside C, my val is " + a);
    }
}
public class D {
    public static void main(String[] args) {
        B obj = new C();
        obj.a();
        ((C) obj).a(5);
    }
}

class C {
}
class A {
    void meth() {
        class B extends C {              // local class: visible only inside meth()
            public String toString() { return "an object of B"; }
        }
        B b1 = new B();
        B b2 = new B();
        C b3 = new B();
        System.out.println(b1 + ", " + b2 + ", " + b3);
    }
}
public class Main {
    public static void main(String[] args) {
        new A().meth();
    }
}

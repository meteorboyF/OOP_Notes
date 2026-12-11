class Printer {
    // Method Overloading -> resolved by Static Binding
    void print(int x) {
        System.out.println("Printing int: " + x);
    }

    void print(String s) {
        System.out.println("Printing String: " + s);
    }
}

class Parent {
    String role = "Parent Field";

    static void staticGreet() {
        System.out.println("Hello from Parent (static)");
    }
}

class Child extends Parent {
    String role = "Child Field"; // Hides Parent's 'role' (not overriding!)

    static void staticGreet() {
        System.out.println("Hello from Child (static)"); // Hides Parent's method
    }
}

public class StaticBindingDemo {
    public static void main(String[] args) {
        // 1. Overloading resolved at compile time by argument type
        Printer p = new Printer();
        p.print(42);            // Compiler binds to print(int)
        p.print("Java");        // Compiler binds to print(String)

        // 2. Static methods & variables resolved at compile time by REFERENCE type
        Parent ref = new Child();
        ref.staticGreet();      // Compiler sees reference type 'Parent' -> calls Parent.staticGreet()
        System.out.println(ref.role); // Compiler sees reference type 'Parent' -> reads "Parent Field"
    }
}

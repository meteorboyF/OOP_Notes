public class Calculator {
    int instanceVal = 10;           // one copy per object
    static int staticVal = 20;      // one copy, shared

    static int add(int a, int b) {
        System.out.println(staticVal);         // OK: static using static
        // System.out.println(instanceVal);    // ERROR: non-static variable cannot be referenced from a static context
        // display();                          // ERROR: non-static method cannot be referenced from a static context
        // System.out.println(this.staticVal); // ERROR: non-static variable this cannot be referenced from a static context

        Calculator c = new Calculator();       // OK: workaround: get an object first
        System.out.println("Via object: " + c.instanceVal);
        return a + b;
    }

    void display() {
        System.out.println(instanceVal);       // OK: instance using instance
        System.out.println(staticVal);         // OK: instance using static
        System.out.println(add(2, 3));         // OK: instance calling static
    }

    public static void main(String[] args) {
        int sum = Calculator.add(5, 7);        // called through the class name, no object
        System.out.println("Sum: " + sum);
    }
}

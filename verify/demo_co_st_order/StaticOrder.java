public class StaticOrder {
    static int a = 10;

    static {
        a = a * 2;
        b = 50;          // legal: WRITING a static declared below
        // a = b;        // illegal forward reference: READING it is not allowed
    }

    static int b = 20;   // runs after the block: overwrites 50 with 20

    public static void main(String[] args) {
        System.out.println("a = " + a + ", b = " + b);
    }
}

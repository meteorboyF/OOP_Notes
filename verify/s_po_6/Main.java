class Calculator {
    int add(int a, int b) {
        return a + b;
    }
    double add(double a, double b) {
        return a + b;
    }
}
class ScientificCalculator extends Calculator {
    @Override
    int add(int a, int b) {
        System.out.print("[scientific] ");
        return Math.abs(a) + Math.abs(b);
    }
}
public class Main {
    public static void main(String[] args) {
        Calculator c = new Calculator();
        Calculator s = new ScientificCalculator();
        System.out.println(c.add(2, -3));
        System.out.println(c.add(2.5, 1.5));
        System.out.println(s.add(2, -3));
        System.out.println(s.add(2.5, 1.5));
    }
}

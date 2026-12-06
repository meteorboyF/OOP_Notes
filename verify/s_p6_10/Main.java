class Calculator {
    int add(int a, int b) { return a + b; }
    double add(double a, double b) { return a + b; }
    int add(int a, int b, int c) { return a + b + c; }
    int add(int[] nums) {
        int sum = 0;
        for (int n : nums) sum += n;
        return sum;
    }
    double add(double[] nums) {
        double sum = 0;
        for (double n : nums) sum += n;
        return sum;
    }
}

public class Main {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        System.out.println(calc.add(2, 3));
        System.out.println(calc.add(2.5, 3.7));
        System.out.println(calc.add(1, 2, 3));
        System.out.println(calc.add(new int[]{1, 2, 3, 4, 5}));
        System.out.println(calc.add(new double[]{1.5, 2.5}));
        System.out.println(calc.add(5, 6.0));     // 5 is widened to 5.0 → add(double, double)
        // calc.add(5, 6, 7.0);  // ERROR: incompatible types: possible lossy conversion from double to int
    }
}

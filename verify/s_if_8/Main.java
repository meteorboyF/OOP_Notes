interface Calculator {
    static int add(int a, int b) {
        return a + b;
    }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(Calculator.add(7, 8));
    }
}

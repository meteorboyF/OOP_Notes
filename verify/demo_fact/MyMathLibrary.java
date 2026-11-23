
public class MyMathLibrary {
    public static int factorial(int n) {
        if (n <= 0)
            return 1;                     // stop condition
        return n * factorial(n - 1);      // call itself
    }
    public static void main(String[] args) {
        System.out.println("Factorial of 4 is: " + factorial(4));
    }
}

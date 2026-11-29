import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter two numbers: ");
        double a = sc.nextDouble();
        double b = sc.nextDouble();
        System.out.println();
        System.out.println("Max: " + Math.max(a, b));
        System.out.println("Min: " + Math.min(a, b));
        System.out.println(a + "^" + b + " = " + Math.pow(a, b));
        System.out.println("sqrt(" + a + ") = " + Math.sqrt(a));
        System.out.println("sqrt(" + b + ") = " + Math.sqrt(b));
    }
}

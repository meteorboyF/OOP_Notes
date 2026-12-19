import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("How many numbers? ");
        int n = sc.nextInt();
        int[] a = new int[n];
        System.out.print("Enter " + n + " numbers: ");
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println();

        System.out.print("Numbers:");
        for (int x : a) System.out.print(" " + x);
        System.out.println();

        int sum = 0, max = a[0], min = a[0], even = 0;
        for (int x : a) {
            sum += x;
            if (x > max) max = x;
            if (x < min) min = x;
            if (x % 2 == 0) even++;
        }
        System.out.println("Sum: " + sum);
        System.out.printf("Average: %.2f%n", (double) sum / n);
        System.out.println("Max: " + max + ", Min: " + min);
        System.out.println("Even numbers: " + even);
    }
}

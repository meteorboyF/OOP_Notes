import java.util.Scanner;

class BankAccount {
    final double INTEREST_RATE = 5.0;
    double balance;

    BankAccount(double balance) {
        this.balance = balance;
    }

    double calculateInterest(int years) {
        return balance * Math.pow(1 + INTEREST_RATE / 100, years) - balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("How many accounts? ");
        int n = sc.nextInt();
        BankAccount[] acc = new BankAccount[n];
        for (int i = 0; i < n; i++) {
            System.out.print("Balance " + (i + 1) + ": ");
            acc[i] = new BankAccount(sc.nextDouble());
        }
        System.out.println();
        for (BankAccount a : acc) {
            System.out.printf("%.2f -> 1 year: %.2f, 3 years: %.2f%n", a.balance, a.calculateInterest(1), a.calculateInterest(3));
        }
    }
}

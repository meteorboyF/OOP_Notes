import java.util.Scanner;

public class Bank {
    final int PIN = 4321;
    double balance = 25750.75;

    static {
        System.out.println("Secure Banking System Ready");
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Bank bank = new Bank();
        for (int attempt = 1; attempt <= 3; attempt++) {
            System.out.print("Enter PIN: ");
            int pin = sc.nextInt();
            if (pin == bank.PIN) {
                System.out.println("Balance: " + bank.balance);
                break;
            } else {
                System.out.println("Access Denied");
            }
        }
    }
}

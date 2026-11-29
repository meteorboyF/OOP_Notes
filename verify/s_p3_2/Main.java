class BankAccount {
    int accountNumber;
    double balance;
    final String bankName = "XYZ Bank";
    static int totalAccounts = 0;

    BankAccount() {
        this(0, 0.0);               // reuse the other constructor (counts too)
    }

    BankAccount(int accountNumber, double balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        totalAccounts++;
    }

    void deposit(double amount) {
        balance += amount;
        System.out.println("Deposited " + amount + " to " + accountNumber);
    }

    void withdraw(double amount) {
        if (amount <= balance) {
            balance -= amount;
            System.out.println("Withdrew " + amount + " from " + accountNumber);
        } else {
            System.out.println("Insufficient balance in " + accountNumber);
        }
    }

    void displayAccountInfo() {
        System.out.println(bankName + " #" + accountNumber + " balance " + balance);
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount a = new BankAccount(501, 3000);
        BankAccount b = new BankAccount(502, 800);
        BankAccount c = new BankAccount();
        a.withdraw(1200);
        b.withdraw(1000);
        c.deposit(450);
        a.displayAccountInfo();
        b.displayAccountInfo();
        c.displayAccountInfo();
        System.out.println("Total accounts: " + BankAccount.totalAccounts);
    }
}

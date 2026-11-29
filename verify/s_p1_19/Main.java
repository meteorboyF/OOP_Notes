class BankAccount {
    int accountNumber;
    double balance;
    static int totalAccounts = 0;

    BankAccount(int accountNumber, double balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        totalAccounts++;
    }

    void display() {
        System.out.println("Account " + accountNumber + ": " + balance);
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount[] accounts = {
            new BankAccount(1001, 5000),
            new BankAccount(1002, 12500.5),
            new BankAccount(1003, 0)
        };
        for (BankAccount a : accounts) a.display();
        System.out.println("Total accounts: " + BankAccount.totalAccounts);
    }
}

class BankAccount {
    final String bankName = "ABC Bank";
    int accountNumber;
    double balance;
    static int totalAccounts = 0;

    BankAccount(int accountNumber, double balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        totalAccounts++;
    }

    void deposit(double amount) {
        balance += amount;
    }

    void withdraw(double amount) {
        if (amount > balance) System.out.println("Account " + accountNumber + ": insufficient balance");
        else balance -= amount;
    }

    void displayInfo() {
        System.out.println(bankName + " | " + accountNumber + " | " + balance);
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount a = new BankAccount(1, 1000);
        BankAccount b = new BankAccount(2, 250);
        BankAccount c = new BankAccount(3, 0);
        a.deposit(500);
        b.withdraw(400);
        c.deposit(75.5);
        a.displayInfo();
        b.displayInfo();
        c.displayInfo();
        System.out.println("Accounts created: " + BankAccount.totalAccounts);
    }
}

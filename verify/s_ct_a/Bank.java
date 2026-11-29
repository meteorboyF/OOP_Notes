class BankAccount {
    // (a) attributes
    final String bankName;
    String accountName;
    double balance;
    int accountNumber;

    // (d) static block: runs once, when BankAccount is first used
    static {
        System.out.println("Entering Bank Universe");
    }

    // (c) initialization block: runs before every constructor
    {
        bankName = "INVALID";
        System.out.println("Initiating Banking Protocol");
    }

    // (b-i) default constructor
    BankAccount() {
        System.out.println("Welcome to the Bank Account System");
        balance = 0.0;
        accountName = "NEW";
    }

    // (b-ii) parameterised constructor
    BankAccount(int accountNumber, String accountName, double balance) {
        this.accountNumber = accountNumber;
        this.accountName = accountName;
        this.balance = balance;
        System.out.println("Welcome to the Bank Account System");
        DisplayAccountInfo();
    }

    // (e) methods
    void Deposit(double amount) {
        balance += amount;
        System.out.println("Deposited " + amount + " into account " + accountNumber);
    }

    void Withdraw(double amount) {
        if (amount <= balance) {
            balance -= amount;
            System.out.println("Withdrew " + amount + " from account " + accountNumber);
        } else {
            System.out.println("Insufficient funds in account " + accountNumber);
        }
    }

    void DisplayAccountInfo() {
        System.out.println("Bank: " + bankName + " | Account: " + accountNumber
                + " | Name: " + accountName + " | Balance: " + balance);
    }

    void TransferMoney(BankAccount b, double amount) {
        if (amount > balance) {
            System.out.println("Insufficient funds: cannot transfer " + amount);
            return;
        }
        Withdraw(amount);     // reuse the methods above
        b.Deposit(amount);
        System.out.println("Transferred " + amount + " from " + accountNumber + " to " + b.accountNumber);
    }
}

// (f)
public class Bank {
    public static void main(String[] args) {
        BankAccount b1 = new BankAccount();
        BankAccount b2 = new BankAccount(1002, "Rafi", 5000);

        b1.Deposit(1000);
        b1.DisplayAccountInfo();

        b2.Withdraw(1500);
        b2.DisplayAccountInfo();

        b1.Withdraw(5000);          // shows the insufficient-funds path
        b1.DisplayAccountInfo();

        b2.TransferMoney(b1, 2000);
        b1.DisplayAccountInfo();
        b2.DisplayAccountInfo();

        b1.TransferMoney(b2, 99999);
        b1.DisplayAccountInfo();
    }
}

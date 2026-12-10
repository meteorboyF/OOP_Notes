public class BankAccount {
    // 1. Private fields: hidden from outside classes
    private String accountNumber;
    private double balance;
    private boolean active = true;

    public BankAccount(String accountNumber, double initialBalance) {
        this.accountNumber = accountNumber;
        setBalance(initialBalance); // Reuse setter validation inside constructor!
    }

    // 2. Public Getter (read-only access for accountNumber - no setter provided!)
    public String getAccountNumber() {
        return accountNumber;
    }

    public double getBalance() {
        return balance;
    }

    // Naming convention: boolean getters often start with "is" instead of "get"
    public boolean isActive() {
        return active;
    }

    // 3. Public Setter with validation logic
    public void setBalance(double balance) {
        if (balance >= 0) {
            this.balance = balance;
        } else {
            System.out.println("Error: Balance cannot be negative.");
        }
    }

    public static void main(String[] args) {
        BankAccount acc = new BankAccount("AC-101", 500.0);

        // acc.balance = -999;          // COMPILE ERROR: balance has private access
        acc.setBalance(-999);           // Blocked safely by setter validation
        acc.setBalance(750.0);          // Allowed

        System.out.println(acc.getAccountNumber() + ": $" + acc.getBalance());
    }
}

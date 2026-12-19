class BankAccount {
    private final String accountNo;
    private String holder;
    private double balance;

    public BankAccount(String accountNo, String holder, double opening) {
        this.accountNo = accountNo;
        setHolder(holder);
        if (isValid(opening)) balance = opening;
    }

    public String getAccountNo() { return accountNo; }      // read-only: no setter
    public String getHolder() { return holder; }
    public double getBalance() { return balance; }

    public void setHolder(String holder) {
        if (holder != null && !holder.isEmpty()) this.holder = holder;
        else System.out.println("Holder name cannot be empty");
    }

    public void deposit(double amount) {
        if (isValid(amount)) balance += amount;
        else System.out.println("Invalid deposit: " + amount);
    }

    public void withdraw(double amount) {
        if (!isValid(amount)) System.out.println("Invalid withdrawal: " + amount);
        else if (amount > balance) System.out.println("Insufficient balance for " + amount);
        else balance -= amount;
    }

    private boolean isValid(double amount) {                // private helper
        return amount > 0;
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount acc = new BankAccount("UIU-1001", "Rafi", 5000);
        acc.deposit(1500);
        acc.deposit(-200);
        acc.withdraw(10000);
        acc.withdraw(2500);
        acc.setHolder("");
        System.out.println(acc.getAccountNo() + " " + acc.getHolder() + ": " + acc.getBalance());
        // acc.balance = 1000000;   // ERROR: balance has private access in BankAccount
        // acc.isValid(5);          // ERROR: isValid(double) has private access
    }
}

class BankAccount {
    private String accountNumber;
    private double balance;

    BankAccount(String accountNumber, double balance) {
        this.accountNumber = accountNumber;
        setBalance(balance);
    }
    public double getBalance() { return balance; }
    public String getAccountNumber() { return accountNumber; }
    public void setBalance(double balance) {
        if (balance >= 0) this.balance = balance;
        else System.out.println("Balance cannot be negative");
    }
    public void deposit(double amt) {
        if (amt > 0) balance += amt;
        else System.out.println("Invalid deposit: " + amt);
    }
    public void withdraw(double amt) {
        if (amt > 0 && amt <= balance) balance -= amt;
        else System.out.println("Withdrawal of " + amt + " refused");
    }
    public double calculateInterest(int months) { return 0; }
    public String summary() {
        return String.format("%s [%s] balance %.2f", getClass().getSimpleName(), accountNumber, balance);
    }
}

class SavingsAccount extends BankAccount {
    private double annualRate;
    SavingsAccount(String no, double balance, double annualRate) {
        super(no, balance);
        this.annualRate = annualRate;
    }
    @Override
    public double calculateInterest(int months) {
        return getBalance() * (Math.pow(1 + annualRate / 12, months) - 1);
    }
}

class CurrentAccount extends BankAccount {
    private double monthlyFee, annualRate;
    CurrentAccount(String no, double balance, double annualRate, double monthlyFee) {
        super(no, balance);
        this.annualRate = annualRate;
        this.monthlyFee = monthlyFee;
    }
    @Override
    public double calculateInterest(int months) {
        return getBalance() * (annualRate / 12) * months - monthlyFee * months;
    }
}

public class Main {
    public static void main(String[] args) {
        SavingsAccount s = new SavingsAccount("S-001", 50000, 0.04);
        CurrentAccount c = new CurrentAccount("C-001", 20000, 0.01, 100);

        s.deposit(5000);
        s.deposit(-200);
        c.withdraw(25000);
        c.withdraw(5000);

        System.out.printf("Savings 6-month interest %.2f, projected %.2f%n", s.calculateInterest(6), s.getBalance() + s.calculateInterest(6));
        System.out.printf("Current 6-month interest %.2f, projected %.2f%n", c.calculateInterest(6), c.getBalance() + c.calculateInterest(6));

        BankAccount[] accounts = {s, c};
        for (BankAccount a : accounts)
            System.out.printf("%s, interest(6) = %.2f%n", a.summary(), a.calculateInterest(6));
    }
}

abstract class BankAccount {
    double balance;
    BankAccount(double balance) { this.balance = balance; }
    abstract double calculateInterest();
}
class SavingsAccount extends BankAccount {
    SavingsAccount(double balance) { super(balance); }
    double calculateInterest() { return balance * 0.05; }
}
class CurrentAccount extends BankAccount {
    CurrentAccount(double balance) { super(balance); }
    double calculateInterest() { return balance * 0.01; }
}
public class Main {
    public static void main(String[] args) {
        BankAccount acc = new SavingsAccount(100000);
        System.out.println("Savings interest: " + acc.calculateInterest());
        acc = new CurrentAccount(100000);
        System.out.println("Current interest: " + acc.calculateInterest());
    }
}

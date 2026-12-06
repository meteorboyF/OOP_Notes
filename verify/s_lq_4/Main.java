class Account {
    private double balance;
    Account(double b) { setBalance(b); }
    public double getBalance() { return balance; }
    public void setBalance(double b) {
        if (b >= 0) balance = b;
        else System.out.println("Rejected " + b);
    }
    public void withdraw(double amt) {
        if (amt <= balance) balance -= amt;
        else System.out.println("Insufficient");
    }
}
public class Main {
    public static void main(String[] args) {
        Account a = new Account(-50);
        System.out.println(a.getBalance());
        a.setBalance(200);
        a.withdraw(500);
        a.withdraw(80);
        System.out.println(a.getBalance());
    }
}

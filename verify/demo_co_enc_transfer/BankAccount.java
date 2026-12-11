public class BankAccount {
    private double balance;

    public BankAccount(double balance) {
        this.balance = balance;
    }

    // Copy constructor accessing 'other.balance' directly
    public BankAccount(BankAccount other) {
        this.balance = other.balance;         // LEGAL: same class!
    }

    // Method directly modifying another BankAccount's private field
    public void transferTo(BankAccount receiver, double amount) {
        this.balance -= amount;
        receiver.balance += amount;           // LEGAL: receiver is also a BankAccount
    }

    public static void main(String[] args) {
        BankAccount alice = new BankAccount(500);
        BankAccount bob = new BankAccount(100);

        alice.transferTo(bob, 150);
        System.out.println("Alice: " + alice.balance + ", Bob: " + bob.balance);
    }
}

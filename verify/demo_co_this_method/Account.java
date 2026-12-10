public class Account {
    String owner;
    double balance;

    public Account(String owner, double balance) {
        this.owner = owner;
        this.balance = balance;
    }

    void addBonus() {
        this.balance += 50; // adds 50 to WHICHEVER object called the method
    }

    void showSummary() {
        this.addBonus();    // calls addBonus() on the SAME object
        System.out.println(this.owner + "'s balance: " + this.balance);
    }

    public static void main(String[] args) {
        Account acc1 = new Account("Alice", 100);
        Account acc2 = new Account("Bob", 500);

        acc1.showSummary(); // inside showSummary(), this = acc1
        acc2.showSummary(); // inside showSummary(), this = acc2
    }
}

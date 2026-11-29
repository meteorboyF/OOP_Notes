class MobileWallet {
    final String provider;
    String owner;
    double balance;
    String phone;
    static int walletCount = 0;

    static {
        System.out.println("Wallet Service Online");
    }

    {
        provider = "bKash";
        System.out.println("Verifying SIM...");
    }

    MobileWallet() {
        owner = "Guest";
        balance = 0;
        walletCount++;
        System.out.println("Wallet activated");
    }

    MobileWallet(String phone, String owner, double balance) {
        this.phone = phone;
        this.owner = owner;
        this.balance = balance;
        walletCount++;
        System.out.println("Wallet activated");
    }

    void addMoney(double amount) {
        balance += amount;
        System.out.println(owner + " added " + amount);
    }

    void payBill(double amount) {
        double fee = Math.round(amount * 0.015 * 100) / 100.0;
        if (amount + fee > balance) {
            System.out.println("Insufficient balance to pay " + amount);
            return;
        }
        balance -= amount + fee;
        System.out.println(owner + " paid " + amount + " (fee " + fee + ")");
    }

    void sendMoney(MobileWallet to, double amount) {
        if (amount > balance) {
            System.out.println("Cannot send " + amount + ": insufficient balance");
            return;
        }
        balance -= amount;
        to.addMoney(amount);
        System.out.println(owner + " sent " + amount + " to " + to.owner);
    }

    void showWallet() {
        System.out.println("[" + provider + "] " + owner + " (" + phone + ") balance: " + balance);
    }
}

public class WalletApp {
    public static void main(String[] args) {
        MobileWallet w1 = new MobileWallet();
        MobileWallet w2 = new MobileWallet("01711000000", "Mitu", 2000);
        w1.showWallet();
        w2.showWallet();

        w1.addMoney(500);
        w1.showWallet();

        w2.payBill(1000);
        w2.showWallet();

        w2.sendMoney(w1, 300);
        w1.showWallet();
        w2.showWallet();

        w1.sendMoney(w2, 5000);
        System.out.println("Wallets created: " + MobileWallet.walletCount);
    }
}

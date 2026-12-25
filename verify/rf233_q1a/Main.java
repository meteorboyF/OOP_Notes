interface Transaction {
    public void give();
    public void receive();
}
abstract class Payment implements Transaction {
    double amount;
    String currency = "BDT";
    Payment(double amount) {
        this.amount = amount;
    }
    @Override
    public void give() {
        double tax = getTax();              // compute both from the ORIGINAL amount
        double charge = getCharge();        // runs the child's version
        amount = amount + charge + tax;
        System.out.println(currency + " " + amount + " is paid");
    }
    @Override
    public void receive() {
        System.out.println("[Nothing to receive]");
    }
    public abstract double getCharge();
    public double getTax() {
        return amount * 15.6 / 100;
    }
}
class CashPay extends Payment {
    CashPay(double amount) { super(amount); }
    @Override
    public double getCharge() { return 0; }
}
class CreditCardPay extends Payment {
    CreditCardPay(double amount) { super(amount); }
    @Override
    public double getCharge() { return amount * 2.5 / 100; }
}
class CheckPay extends Payment {
    CheckPay(double amount) { super(amount); }
    @Override
    public double getCharge() { return 10; }
}
public class Main {
    public static void main(String[] args) {
        Transaction[] all = { new CashPay(1000), new CreditCardPay(1000), new CheckPay(1000) };
        for (Transaction t : all) t.give();
        all[0].receive();
    }
}

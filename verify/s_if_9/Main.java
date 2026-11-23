interface Payment {
    void processPayment(double amount);
}
class CreditCardPayment implements Payment {
    public void processPayment(double amount) {
        System.out.println("Paid " + amount + " by credit card");
    }
}
class PayPalPayment implements Payment {
    public void processPayment(double amount) {
        System.out.println("Paid " + amount + " with PayPal");
    }
}
public class Main {
    public static void main(String[] args) {
        Payment p = new CreditCardPayment();
        p.processPayment(2500);
        p = new PayPalPayment();
        p.processPayment(990.5);
    }
}

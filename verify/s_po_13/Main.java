class Payment {
    void processPayment(double amount) {
        System.out.println("Processing payment of " + amount);
    }
}
class CreditCardPayment extends Payment {
    void processPayment(double amount) {
        System.out.println("Charging " + amount + " to credit card");
    }
}
class PayPalPayment extends Payment {
    void processPayment(double amount) {
        System.out.println("Sending " + amount + " via PayPal");
    }
}
public class Main {
    public static void main(String[] args) {
        Payment p = new CreditCardPayment();
        p.processPayment(1500);
        p = new PayPalPayment();
        p.processPayment(800);
    }
}

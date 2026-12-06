interface Payment {
    String pay(double amount);
}
class CreditCardPayment implements Payment {
    public String pay(double amount) { return String.format("Credit card total: %.2f", amount * 1.02); }
}
class PayPalPayment implements Payment {
    public String pay(double amount) { return String.format("PayPal total: %.2f", amount * 1.03 + 10); }
}
class CashPayment implements Payment {
    public String pay(double amount) { return String.format("Cash total: %.2f", amount); }
}

public class Main {
    public static void main(String[] args) {
        Payment[] payments = { new CreditCardPayment(), new PayPalPayment(), new CashPayment() };
        for (Payment p : payments) System.out.println(p.pay(1000));
    }
}

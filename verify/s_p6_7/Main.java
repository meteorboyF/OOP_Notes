class Payment {
    String pay(double amount) { return String.format("Paid %.2f", amount); }
}
class CreditCardPayment extends Payment {
    @Override String pay(double amount) { return String.format("Credit card: %.2f + 2%% fee = %.2f", amount, amount * 1.02); }
}
class PayPalPayment extends Payment {
    @Override String pay(double amount) { return String.format("PayPal: %.2f + 3%% + 5 = %.2f", amount, amount * 1.03 + 5); }
}
class CashPayment extends Payment {
    @Override String pay(double amount) { return String.format("Cash: %.2f", amount); }
}

public class Main {
    public static void main(String[] args) {
        Payment[] methods = { new CreditCardPayment(), new PayPalPayment(), new CashPayment(), new Payment() };
        for (Payment p : methods) System.out.println(p.pay(1000));
    }
}

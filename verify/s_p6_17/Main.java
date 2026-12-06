class Checkout {
    double[] prices;
    String payment = "N/A";
    Checkout(double[] prices) { this.prices = prices; }
    double itemsTotal() {
        double sum = 0;
        for (double p : prices) sum += p;
        return sum;
    }
    double calculateBill() { return itemsTotal(); }
    String checkoutDetails() { return String.format("Receipt: %.2f", calculateBill()); }
}

class OnlineCheckout extends Checkout {
    static final double SHIPPING = 60;
    OnlineCheckout(double[] prices) { super(prices); }
    @Override double calculateBill() { return itemsTotal() + SHIPPING; }
    double calculateBill(String creditCardNumber) {
        payment = "Credit card ****" + creditCardNumber.substring(creditCardNumber.length() - 4);
        return calculateBill() * 1.015;                       // 1.5% surcharge
    }
    double calculateBill(String debitCardNumber, boolean applyReward) {
        payment = "Debit card ****" + debitCardNumber.substring(debitCardNumber.length() - 4);
        return applyReward ? calculateBill() - 100 : calculateBill();   // 100 Tk cashback
    }
    @Override String checkoutDetails() { return String.format("Online order, paid by %s: %.2f", payment, calculateBill()); }
}

class OfflineCheckout extends Checkout {
    String store;
    OfflineCheckout(double[] prices, String store) { super(prices); this.store = store; payment = "Cash"; }
    @Override double calculateBill() { return itemsTotal() * 1.05; }      // 5% VAT, no shipping
    @Override String checkoutDetails() { return String.format("Store %s, %s: %.2f", store, payment, calculateBill()); }
}

class GiftCheckout extends OnlineCheckout {
    GiftCheckout(double[] prices) { super(prices); }
    @Override double calculateBill() { return super.calculateBill() + 50; }   // wrapping
}

public class Main {
    public static void main(String[] args) {
        double[] cart = {1200, 450.5, 99.5};
        Checkout[] orders = { new OnlineCheckout(cart), new OfflineCheckout(cart, "Dhanmondi"), new GiftCheckout(cart) };
        for (Checkout c : orders) {
            System.out.printf("%s bill: %.2f%n", c.getClass().getSimpleName(), c.calculateBill());
            System.out.println("  " + c.checkoutDetails());
        }
        OnlineCheckout on = (OnlineCheckout) orders[0];
        System.out.printf("Credit: %.2f%n", on.calculateBill("4111222233334444"));
        System.out.printf("Debit with reward: %.2f%n", on.calculateBill("5555666677778888", true));
        System.out.println(on.checkoutDetails());
    }
}

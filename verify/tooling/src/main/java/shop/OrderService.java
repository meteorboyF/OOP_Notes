package shop;

public class OrderService {
    public interface PaymentGateway { boolean charge(String customer, int cents); }
    public interface OrderRepository { long save(String customer, int cents); }

    private final PaymentGateway payments;
    private final OrderRepository orders;

    public OrderService(PaymentGateway payments, OrderRepository orders) {      // dependencies come from outside
        this.payments = payments;
        this.orders = orders;
    }

    public long checkout(String customer, Cart cart) {
        if (cart.isEmpty()) throw new IllegalStateException("cart is empty");
        int total = cart.totalCents();
        if (!payments.charge(customer, total)) throw new IllegalStateException("payment refused");
        return orders.save(customer, total);
    }
}

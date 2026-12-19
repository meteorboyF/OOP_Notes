class Product {
    static final double VAT = 0.15;   // constant
    static int nextId = 1;
    final int id;                     // blank final: must be set in the constructor
    String name;
    double price;

    Product(String name, double price) {
        id = nextId++;
        this.name = name;
        this.price = price;
    }

    double priceWithVat() {
        return price + price * VAT;
    }

    void show() {
        System.out.printf("#%d %s: %.2f (with VAT %.2f)%n", id, name, price, priceWithVat());
    }
}

public class Main {
    public static void main(String[] args) {
        Product p1 = new Product("Rice 5kg", 450);
        Product p2 = new Product("Oil 1L", 190);
        p1.show();
        p2.show();
        p2.price = 200;                   // OK: price is not final
        p2.show();
        // p1.id = 10;                    // ERROR: cannot assign a value to final variable id
        // Product.VAT = 0.10;            // ERROR: cannot assign a value to final variable VAT
        final int discount = 5;
        // discount = 10;                 // ERROR: final local variable
        System.out.println("Discount: " + discount + "%");
    }
}

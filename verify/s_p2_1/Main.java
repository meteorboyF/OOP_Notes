import java.util.Scanner;

class Product {
    String name;
    double price;
    int quantity;

    Product(String name, double price, int quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    double cost() {
        return price * quantity;
    }

    static double calculateTotal(Product[] items) {
        double total = 0;
        for (Product p : items) total += p.cost();
        return total;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Product[] cart = new Product[5];
        for (int i = 0; i < cart.length; i++) {
            System.out.print("Product " + (i + 1) + " (name price qty): ");
            cart[i] = new Product(sc.next(), sc.nextDouble(), sc.nextInt());
        }
        System.out.println("\n----- BILL -----");
        for (Product p : cart) {
            System.out.printf("%-6s %6.2f x %2d = %8.2f%n", p.name, p.price, p.quantity, p.cost());
        }
        System.out.printf("TOTAL = %.2f%n", Product.calculateTotal(cart));
    }
}

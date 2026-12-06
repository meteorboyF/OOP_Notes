class Product {
    private int id;
    private String name;
    private double price;
    Product(int id, String name, double price) { this.id = id; this.name = name; setPrice(price); }
    public double getPrice() { return price; }
    public void setPrice(double price) {
        if (price >= 0) this.price = price;
        else System.out.println("Invalid price " + price + " for " + name);
    }
    public void applyDiscount(double percent) { setPrice(price * (1 - percent / 100)); }
    public String details() { return String.format("#%d %s %.2f Tk", id, name, price); }
}

class Electronics extends Product {
    int warrantyMonths;
    Electronics(int id, String name, double price, int w) { super(id, name, price); warrantyMonths = w; }
    @Override public String details() { return super.details() + ", Warranty: " + warrantyMonths + " months"; }
}

class Clothing extends Product {
    String size;
    Clothing(int id, String name, double price, String size) { super(id, name, price); this.size = size; }
    @Override public String details() { return super.details() + ", Size: " + size; }
}

public class Main {
    public static void main(String[] args) {
        Product[] items = { new Electronics(1, "Headphones", 3500, 12), new Clothing(2, "T-shirt", 800, "M") };
        for (Product p : items) System.out.println(p.details());

        items[0].setPrice(items[0].getPrice() * 0.9);
        items[1].setPrice(-100);
        for (Product p : items) System.out.println(p.details());

        Product[] all = { items[0], items[1], new Electronics(3, "Phone", 25000, 24), new Clothing(4, "Jacket", 2200, "L") };
        all[3].applyDiscount(50);
        for (int i = 0; i < all.length - 1; i++)
            for (int j = 0; j < all.length - 1 - i; j++)
                if (all[j].getPrice() > all[j + 1].getPrice()) {
                    Product tmp = all[j]; all[j] = all[j + 1]; all[j + 1] = tmp;
                }
        System.out.println("Sorted by price:");
        for (Product p : all) System.out.println("  " + p.details());
    }
}

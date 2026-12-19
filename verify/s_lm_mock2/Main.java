class FoodItem {
    static int totalItems = 0;
    private final int code;
    private String name;
    private double price;

    FoodItem(String name, double price) {
        totalItems++;
        code = totalItems;
        this.name = name;
        setPrice(price);
    }
    public String getName() { return name; }
    public double getPrice() { return price; }
    public int getCode() { return code; }
    public void setPrice(double price) {
        if (price > 0) this.price = price;
        else System.out.println("Invalid price " + price + " for " + name);
    }
    public double finalPrice() { return price; }
    public String describe() { return "#" + code + " " + name + ": " + finalPrice() + " Tk"; }
}

class Burger extends FoodItem {
    boolean extraCheese;
    Burger(String name, double price, boolean extraCheese) {
        super(name, price);
        this.extraCheese = extraCheese;
    }
    @Override
    public double finalPrice() { return extraCheese ? getPrice() + 40 : getPrice(); }
    @Override
    public String describe() { return super.describe() + (extraCheese ? " (cheese)" : ""); }
}

class Drink extends FoodItem {
    int ml;
    Drink(String name, double price, int ml) {
        super(name, price);
        this.ml = ml;
    }
    @Override
    public double finalPrice() { return ml >= 1000 ? getPrice() * 0.9 : getPrice(); }
    void chill() { System.out.println("Chilling " + getName()); }
}

class Order {
    String customer;
    FoodItem[] items = new FoodItem[4];
    int count = 0;

    Order(String customer) { this.customer = customer; }

    void add(FoodItem item) {
        if (count < items.length) items[count++] = item;
        else System.out.println("Order full, cannot add " + item.getName());
    }
    void add(FoodItem item, int qty) {               // overloading
        for (int i = 0; i < qty; i++) add(item);
    }
    double total() {
        double t = 0;
        for (int i = 0; i < count; i++) t += items[i].finalPrice();
        return t;
    }
    void printBill() {
        System.out.println("Bill for " + customer + ":");
        for (int i = 0; i < count; i++) System.out.println("  " + items[i].describe());
        System.out.println("  Total: " + total() + " Tk");
    }
}

class Menu {
    static FoodItem make(String name) {               // factory: returns the PARENT type
        if (name.equals("Burger")) return new Burger("Burger", 250, false);
        if (name.equals("Cheese Burger")) return new Burger("Cheese Burger", 250, true);
        if (name.equals("Coke")) return new Drink("Coke", 60, 500);
        if (name.equals("Coke 1L")) return new Drink("Coke 1L", 100, 1000);
        return null;
    }
}

public class Main {
    public static void main(String[] args) {
        Order order = new Order("Rafi");
        String[] wanted = {"Cheese Burger", "Pizza", "Coke 1L"};
        for (String w : wanted) {
            FoodItem f = Menu.make(w);
            if (f == null) System.out.println("Not on the menu: " + w);
            else order.add(f);
        }
        order.add(Menu.make("Coke"), 3);                // fills the last 2 slots, then overflows

        order.items[0].setPrice(-50);                   // invalid, ignored
        order.printBill();

        for (int i = 0; i < order.count; i++)
            if (order.items[i] instanceof Drink) ((Drink) order.items[i]).chill();

        System.out.println("Food items created: " + FoodItem.totalItems);
    }
}

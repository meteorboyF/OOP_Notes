import java.util.Scanner;

class Item {
    int id;
    String name;
    int quantity;

    Item(int id, String name, int quantity) {
        this.id = id;
        this.name = name;
        this.quantity = quantity;
    }

    void sell(int n) {
        if (quantity == 0) System.out.println(name + ": Out of Stock");
        else if (n > quantity) System.out.println(name + ": only " + quantity + " left");
        else {
            quantity -= n;
            System.out.println("Sold " + n + " " + name + ", left " + quantity);
            if (quantity == 0) System.out.println(name + ": Out of Stock");
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Item[] items = new Item[5];
        for (int i = 0; i < 5; i++) items[i] = new Item(sc.nextInt(), sc.next(), sc.nextInt());
        for (int k = 0; k < 4; k++) {
            System.out.print("Sell (id qty): ");
            int id = sc.nextInt(), qty = sc.nextInt();
            Item found = null;
            for (Item it : items) if (it.id == id) found = it;
            if (found == null) System.out.println("No item with id " + id);
            else found.sell(qty);
        }
    }
}

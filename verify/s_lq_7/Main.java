class Item {
    String n;
    Item(String n) { this.n = n; }
    String info() { return "Item " + n; }
}
class Food extends Item {
    Food(String n) { super(n); }
    String info() { return "Food " + n; }
}
class Bag {
    Item[] items = new Item[3];
    int count = 0;
    void add(Item i) {
        if (count < items.length) items[count++] = i;
        else System.out.println("Full: " + i.n);
    }
    void show() {
        for (int i = 0; i < count; i++) System.out.println(items[i].info());
    }
}
public class Main {
    public static void main(String[] args) {
        Bag b = new Bag();
        b.add(new Item("pen"));
        b.add(new Food("apple"));
        Item x = new Food("rice");
        b.add(x);
        b.add(new Item("cup"));
        x.n = "bread";
        b.show();
        System.out.println(b.count);
    }
}

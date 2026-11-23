class Burger {
    private String name;
    private String size;
    public Burger(String name, String size) {
        this.name = name;
        this.size = size;
    }
    public void prepare() {
        System.out.println("Preparing " + name + " " + size + " burger");
    }
}
class BeefBurger extends Burger {
    private String flavor;
    private int price;
    public BeefBurger(String name, String size, String flavor, int price) {
        super(name, size);
        this.flavor = flavor;
        this.price = price;
    }
    @Override
    public void prepare() {
        super.prepare();
        System.out.println("Flavor: " + flavor);
        System.out.println("Price: " + price);
    }
}
class VeggieBurger extends Burger {
    private String flavor;
    private int price;
    public VeggieBurger(String name, String size, String flavor, int price) {
        super(name, size);
        this.flavor = flavor;
        this.price = price;
    }
    @Override
    public void prepare() {
        super.prepare();
        System.out.println("Flavor: " + flavor);
        System.out.println("Price: " + price);
    }
}
public class MainBurger {
    public static void main(String[] args) {
        Burger beefBurger = new BeefBurger("Double Decker", "Large", "Spicy", 400);
        beefBurger.prepare();
        Burger veggieBurger = new VeggieBurger("Mushroom Delight", "Small", "Sweet", 300);
        veggieBurger.prepare();
    }
}

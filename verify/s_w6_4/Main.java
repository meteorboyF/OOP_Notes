class Pizza {
    void bake() { System.out.println("Baking a plain pizza"); }
    double price() { return 300; }
}
class Margherita extends Pizza {
    @Override void bake() { System.out.println("Baking Margherita: tomato + mozzarella"); }
    @Override double price() { return 450; }
}
class Pepperoni extends Pizza {
    @Override void bake() { System.out.println("Baking Pepperoni: extra spicy"); }
    @Override double price() { return 650; }
}
class Veggie extends Pizza {
    @Override void bake() { System.out.println("Baking Veggie: capsicum, onion, olives"); }
    @Override double price() { return 520; }
}

class PizzaShop {
    static Pizza make(String order) {          // return type is the PARENT
        if (order.equals("Margherita")) return new Margherita();
        if (order.equals("Pepperoni")) return new Pepperoni();
        if (order.equals("Veggie")) return new Veggie();
        return null;
    }
}

public class Main {
    public static void main(String[] args) {
        String[] orders = {"Pepperoni", "Veggie", "Hawaiian", "Margherita"};
        double bill = 0;
        for (String o : orders) {
            Pizza p = PizzaShop.make(o);
            if (p == null) {
                System.out.println("Sorry, no " + o + " today");
                continue;
            }
            p.bake();
            bill += p.price();
        }
        System.out.println("Total bill: " + bill);

        String typed = new String("Veggie");            // like text from Scanner
        System.out.println("typed == \"Veggie\": " + (typed == "Veggie"));
        System.out.println("typed.equals(\"Veggie\"): " + typed.equals("Veggie"));
    }
}

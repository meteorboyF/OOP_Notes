class Coffee {
    String name() { return "Coffee"; }
    void drink() { System.out.println("Drinking " + name()); }
}
class Latte extends Coffee {
    String name() { return "Latte"; }
}
class Mocha extends Coffee {
    void drink() { System.out.print("Chocolate! "); super.drink(); }
}
public class Main {
    public static void main(String[] args) {
        Coffee[] cups = { new Coffee(), new Latte(), new Mocha() };
        for (Coffee c : cups) c.drink();
    }
}

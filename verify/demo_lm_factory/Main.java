class Coffee {
    void drink() { System.out.println("Drinking Coffee"); }
}
class Latte extends Coffee {
    void drink() { System.out.println("Drinking Latte"); }
    void addSugar() { System.out.println("Sugar added"); }
}
public class Main {
    static Coffee makeCoffee(String order) {
        if (order.equals("Latte")) return new Latte();
        return new Coffee();
    }
    public static void main(String[] args) {
        Coffee c1 = makeCoffee("Latte");
        c1.drink();
        Coffee c2 = makeCoffee("Tea");
        c2.drink();
        if (c1 instanceof Latte) ((Latte) c1).addSugar();
        System.out.println(c2 instanceof Latte);
    }
}

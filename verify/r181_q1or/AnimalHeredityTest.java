class Animal {
    private boolean vegetarian;
    private String eats;
    private int noOfLegs;
    public Animal(boolean vegetarian, String eats, int noOfLegs) {
        this.vegetarian = vegetarian;
        this.eats = eats;
        this.noOfLegs = noOfLegs;
    }
    public boolean isVegetarian() { return vegetarian; }
    public String getEats() { return eats; }
    public int getNoOfLegs() { return noOfLegs; }
}
class Cat extends Animal {
    private String color;
    public Cat(boolean vegetarian, String eats, int noOfLegs, String color) {
        super(vegetarian, eats, noOfLegs);
        this.color = color;
    }
    public String getColor() { return color; }
}
public class AnimalHeredityTest {
    public static void main(String[] args) {
        Cat c1 = new Cat(false, "milk", 4, "White");
        System.out.println("Cat is Vegetarian? " + c1.isVegetarian());
        System.out.println("Cat eats " + c1.getEats());
        System.out.println("Cat has " + c1.getNoOfLegs() + " legs.");
        System.out.println("Cat color is " + c1.getColor());
    }
}

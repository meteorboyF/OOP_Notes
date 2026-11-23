class Flower {
    private int nPetals;
    private String color;
    public Flower(int nPetals, String color) {
        this.nPetals = nPetals;
        this.color = color;
    }
    public void printName() {
        System.out.println("Flower");
    }
}
class Rose extends Flower {
    private String flowerName;
    public Rose(int nPetals, String color, String flowerName) {
        super(nPetals, color);
        this.flowerName = flowerName;
    }
    public String getFlowerName() { return flowerName; }
    public void setFlowerName(String flowerName) { this.flowerName = flowerName; }
    @Override
    public void printName() {
        System.out.println(flowerName);
    }
}
public class Main {
    static void printFlower(Flower a) {
        a.printName();
    }
    public static void main(String[] args) {
        printFlower(new Flower(5, "Yellow"));
        printFlower(new Rose(32, "Red", "Rose"));
    }
}

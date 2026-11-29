class Phone {
    String brand;
    int ram;
    boolean is5G;
    double price;
    Phone() {
        System.out.println("A");
    }
    Phone(String brand) {
        this.brand = brand;
        System.out.println("B");
    }
    Phone(String brand, int ram) {
        this.brand = brand;
        this.ram = ram;
        System.out.println("C");
    }
    void show() {
        System.out.println(brand + " " + ram + " " + is5G + " " + price);
    }
}
public class Main {
    public static void main(String[] args) {
        Phone p1 = new Phone("Xiaomi", 8);
        Phone p2 = new Phone();
        Phone p3 = new Phone("Nokia");
        p1.show();
        p2.show();
        p3.show();
    }
}

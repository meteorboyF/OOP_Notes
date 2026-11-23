class ElectronicDevice {
    String brand;
    double price;
    public ElectronicDevice(String brand, double price) {
        this.brand = brand;
        this.price = price;
    }
    public void displayInfo() {
        System.out.println("Brand: " + brand);
        System.out.println("Price: $" + price);
    }
}
class Smartphone extends ElectronicDevice {
    String model;
    String operatingSystem;
    private String IMEI;
    public Smartphone(String brand, double price, String model, String operatingSystem, String IMEI) {
        super(brand, price);
        this.model = model;
        this.operatingSystem = operatingSystem;
        this.IMEI = IMEI;
    }
    @Override
    public void displayInfo() {
        super.displayInfo();
        System.out.println("Model: " + model);
        System.out.println("OS: " + operatingSystem);
    }
    public String getIMEI() {
        return IMEI;
    }
}
public class Main {
    public static void main(String[] args) {
        Smartphone s = new Smartphone("Samsung", 799.99, "Galaxy S23", "Android", "356938035643809");
        s.displayInfo();
        System.out.println("IMEI: " + s.getIMEI());
    }
}

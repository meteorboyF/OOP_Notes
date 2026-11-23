class Vehicle {
    protected String brand;
    protected int serial;
    public Vehicle(String brand) {
        this.brand = brand;
    }
    public Vehicle(int serial) {
        this.serial = serial;
    }
    public Vehicle(String brand, int serial) {
        this(brand);
        this.serial = serial;
    }
    public boolean honk() {
        System.out.println("Tuut, tuut!");
        return true;
    }
}
public class Car extends Vehicle {
    private String modelName;
    public Car(String brand, int serial, String modelName) {
        super(brand, serial);
        this.modelName = modelName;
    }
    @Override
    public boolean honk() {
        System.out.println("A vehicle horn is a sound-making device.");
        return super.honk();
    }
    public static void main(String[] args) {
        Car car1 = new Car("Honda", 20245, "Integra");
        car1.honk();
        System.out.println(car1.brand + " " + car1.modelName);
    }
}

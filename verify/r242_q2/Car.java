class Vehicle {
    protected String brand;
    public Vehicle(String brand) {
        this.brand = brand;
    }
    public void honk() {
        System.out.println("Tuut, tuut!");
    }
}
public class Car extends Vehicle {
    private String modelName;
    public Car(String brand, String modelName) {
        super(brand);
        this.modelName = modelName;
    }
    @Override
    public void honk() {
        System.out.println("A vehicle horn is a sound-making device.");
        super.honk();
    }
    public static void main(String[] args) {
        Car myCar = new Car("Ford", "Mustang");
        myCar.honk();
        System.out.println(myCar.brand + " " + myCar.modelName);
    }
}

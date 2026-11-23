class Vehicle {
    private String make;
    private String model;
    public Vehicle(String make, String model) {
        this.make = make;
        this.model = model;
    }
    public void drive() {
        System.out.println("[Vehicle] The vehicle is moving.");
    }
}
class Car extends Vehicle {
    private int numberOfDoors;
    public Car(String make, String model, int numberOfDoors) {
        super(make, model);
        this.numberOfDoors = numberOfDoors;
    }
    @Override
    public void drive() {
        super.drive();
        System.out.println("[Car] The car is moving.");
    }
    public void honk() {
        System.out.println("[Car] Honk! Honk!");
    }
}
public class Main {
    public static void main(String[] args) {
        Vehicle car1 = new Car("make001", "model001", 4);
        car1.drive();
        ((Car) car1).honk();
    }
}

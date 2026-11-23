abstract class Vehicle {
    String type;
    Vehicle(String type) {
        this.type = type;
        System.out.println("Vehicle constructor: " + type);
    }
    abstract String getFuelType();
}
class Car extends Vehicle {
    Car() { super("Car"); }
    String getFuelType() { return "Petrol"; }
}
class Bike extends Vehicle {
    Bike() { super("Bike"); }
    String getFuelType() { return "Octane"; }
}
public class Main {
    public static void main(String[] args) {
        Vehicle[] list = { new Car(), new Bike() };
        for (Vehicle v : list) System.out.println(v.type + " uses " + v.getFuelType());
    }
}

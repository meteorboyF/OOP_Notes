class Vehicle {
    int maxSpeed;
    Vehicle(int maxSpeed) {
        this.maxSpeed = maxSpeed;
        System.out.println("Vehicle constructor: maxSpeed = " + maxSpeed);
    }
}
class Car extends Vehicle {
    String brand;
    Car(int maxSpeed, String brand) {
        super(maxSpeed);
        this.brand = brand;
        System.out.println("Car constructor: brand = " + brand);
    }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Car(220, "Toyota");
        System.out.println(c.brand + " can go " + c.maxSpeed + " km/h");
    }
}

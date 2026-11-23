class Vehicle {
    void move() {
        System.out.println("Vehicle is moving.");
    }
}
class Car extends Vehicle {
    @Override
    void move() {
        System.out.println("Car is moving fast.");
    }
}
public class Main {
    public static void main(String[] args) {
        Vehicle v = new Vehicle();
        Car c = new Car();
        v.move();
        c.move();
    }
}

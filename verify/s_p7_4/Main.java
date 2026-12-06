abstract class Vehicle {
    abstract double fuelEfficiency();
    void printType() { System.out.println("Type: " + getClass().getSimpleName()); }
}
abstract class MotorVehicle extends Vehicle {
    int engineCapacity;
    MotorVehicle(int cc) { engineCapacity = cc; }
}
class Car extends MotorVehicle {
    Car(int cc) { super(cc); }
    double fuelEfficiency() { return 18000.0 / engineCapacity; }
}
class Bike extends MotorVehicle {
    Bike(int cc) { super(cc); }
    double fuelEfficiency() { return 6000.0 / engineCapacity; }
}

public class Main {
    public static void main(String[] args) {
        Vehicle[] vs = { new Car(1500), new Bike(150), new Car(1000), new Bike(110) };
        for (Vehicle v : vs) {
            v.printType();
            System.out.printf("  %d cc, %.1f km/l%n", ((MotorVehicle) v).engineCapacity, v.fuelEfficiency());
        }
    }
}

interface Vehicle {
    void move();
    void permission();
}
class Rickshaw implements Vehicle {
    public void move() {
        System.out.println("Paddling the chain");
    }
    public void permission() {
        System.out.println("Rickshaw can move in narrow streets");
    }
}
abstract class MotorVehicle implements Vehicle {
    public void move() {
        System.out.println("Burning engine fuel");
    }
    public void refill_tank() {
        System.out.println("Filled with fuel");
    }
}
class CNG extends MotorVehicle {
    public void permission() {
        System.out.println("CNG can move in city streets");
    }
}
class Car extends MotorVehicle {
    public void permission() {
        System.out.println("Car can move in highway");
    }
}
class Bus extends MotorVehicle {
    public void permission() {
        System.out.println("Bus can move in expressway");
    }
}
public class Main {
    public static void main(String[] args) {
        Vehicle rickshaw = new Rickshaw();
        Vehicle cng = new CNG();
        Vehicle car = new Car();
        Vehicle bus = new Bus();
        rickshaw.move();
        cng.move();
        car.move();
        bus.move();
        System.out.println();
        rickshaw.permission();
        cng.permission();
        car.permission();
        bus.permission();
        System.out.println();
        ((MotorVehicle) cng).refill_tank();
        ((MotorVehicle) car).refill_tank();
        ((MotorVehicle) bus).refill_tank();
    }
}

abstract class Ride {
    public static final int speedLimit = 80;
    abstract double getHighestAccelerationTime();
    abstract double calculateFine(int hour);
}
class Bike extends Ride {
    double initialSpeed = 20, acceleration = 2;
    double getHighestAccelerationTime() { return (speedLimit - initialSpeed) / acceleration; }
    double calculateFine(int hour) { return 50 + 100 * hour; }
}
class Car extends Ride {
    double initialSpeed = 40, acceleration = 10;
    double getHighestAccelerationTime() { return (speedLimit - initialSpeed) / acceleration; }
    double calculateFine(int hour) { return 100 + 150 * hour; }
}
class Microbus extends Ride {
    double initialSpeed = 15, acceleration = 5;
    double getHighestAccelerationTime() { return (speedLimit - initialSpeed) / acceleration; }
    double calculateFine(int hour) { return 3000; }
}
public class Uthao {
    public static void main(String[] args) {
        Ride car = new Car();
        System.out.println(car.calculateFine(10));
        System.out.println(new Bike().getHighestAccelerationTime() + " " + car.getHighestAccelerationTime() + " " + new Microbus().getHighestAccelerationTime());
    }
}

class Vehicle {
    void move() { System.out.println("Vehicle is moving"); }
}
class Car extends Vehicle {
    void move() { System.out.println("Car is driving on the road"); }
}
public class Main {
    public static void main(String[] args) {
        Car car = new Car();
        Vehicle v = car;      // upcast
        v.move();
    }
}

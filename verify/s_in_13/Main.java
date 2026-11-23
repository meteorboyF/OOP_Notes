class Vehicle {                          // final class Vehicle → "cannot inherit from final Vehicle"
    final void start() {
        System.out.println("Vehicle starting with a key");
    }
}
class Car extends Vehicle {
    // void start() { }                  // error: start() in Car cannot override start() in Vehicle; overridden method is final
    void drive() {
        System.out.println("Car driving");
    }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Car();
        c.start();                       // the inherited final method still works
        c.drive();
    }
}

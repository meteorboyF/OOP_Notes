class Vehicle {
    int speed = 60;                         // Field -> Static binding (Reference type)

    static void category() {                // static method -> Static binding (Reference type)
        System.out.println("General Vehicle");
    }

    void start() {                          // Instance method -> Dynamic binding (Actual object)
        System.out.println("Vehicle starting");
    }
}

class Car extends Vehicle {
    int speed = 120;

    static void category() {
        System.out.println("Passenger Car");
    }

    @Override
    void start() {
        System.out.println("Car engine roaring");
    }
}

public class BindingExamTrap {
    public static void main(String[] args) {
        Vehicle v = new Car();              // Reference = Vehicle | Actual Object = Car

        v.start();                          // Dynamic binding -> Car's method
        v.category();                       // Static binding  -> Vehicle's static method
        System.out.println(v.speed);        // Static binding  -> Vehicle's field
    }
}

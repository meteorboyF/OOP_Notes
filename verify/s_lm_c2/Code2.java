class Car {
    String name;
    String modelNo;

    Car(String name, String modelNo) {
        this.name = name;
        this.modelNo = modelNo;
    }
    // Car(){}  // with a no-arg constructor, super() would not be needed

    void Brake() { System.out.println("Stop the car"); }
    void Accelerate() { System.out.println("Speed Up"); }
    void Start() { System.out.println("Vroom Vroom"); }
}

class Toyota extends Car {   // Toyota inherits all variables and methods of Car
    String carType;

    Toyota(String name, String modelNo, String carType) {
        super(name, modelNo);  // must come first
        this.carType = carType;
    }

    void FastDrive() { System.out.println("Toyota goes Vroom Vroom"); }
}

public class Code2 {
    public static void main(String[] args) {
        Car c1 = new Car("Gari", "Dhaka Metro A");
        c1.Accelerate();
        c1.Brake();
        c1.Start();
        // c1.FastDrive();   // ERROR: Car has no FastDrive()

        Toyota t1 = new Toyota("Toyota Gari", "Chittagong Metro B", "Allion");
        t1.Accelerate();
        t1.Brake();
        t1.Start();
        t1.FastDrive();
        System.out.println(t1.name + " | " + t1.modelNo + " | " + t1.carType);
    }
}

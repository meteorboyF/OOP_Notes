class Vehicle {
    double mph;
    String model;
    int year;
    Vehicle() {
        System.out.println("We are dealing " + "with a vehicle class ");
    }
    Vehicle(String model, double mph, int year) {
        this.model = model;
        this.mph = mph;
        this.year = year;
    }
    void display() {
        System.out.println(" Parent class method ");
    }
}
class Bus extends Vehicle {
    String license_no;
    Bus(String license_no) {
        super("Volvo 9400", 80.5, 2020);
        this.license_no = license_no;
    }
    @Override
    void display() {
        super.display();
        System.out.println("Inside bus class ");
    }
}
public class MainAccess {
    public static void main(String args[]) {
        Bus b = new Bus("DHA-11-2345");
        b.display();
    }
}

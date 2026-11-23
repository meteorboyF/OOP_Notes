class Vehicle {
    protected int id;
    String name;
    public Vehicle(String name) {
        this.name = name;
    }
    public String getName() { return name; }
}
class Car extends Vehicle {
    public Car(String name, int id) {
        super(name);
        this.id = id;
    }
    void print() {
        System.out.println(getName() + " " + id);
    }
}
class Bike extends Vehicle {
    public Bike(String name, int id) {
        super(name);
        this.id = id;
    }
    public void print() {
        System.out.println(name + " " + id);
    }
}
public class Main {
    public static void main(String args[]) {
        Vehicle v = new Vehicle("Cart");
        System.out.println(v.getName());
        Car c = new Car("BMW", 101);
        c.print();
        Bike b = new Bike("Pulsar", 102);
        b.print();
    }
}

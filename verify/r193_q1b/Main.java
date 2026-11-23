abstract class Car {
    protected String model;
    protected String color;
    protected int maxSpeed;
    abstract void accelerate();
    abstract void brake();
}
class Audi extends Car {
    Audi(String model, String color, int maxSpeed) {
        this.model = model;
        this.color = color;
        this.maxSpeed = maxSpeed;
    }
    void accelerate() {
        System.out.println(color + " Audi " + model + " accelerating up to " + maxSpeed + " km/h");
    }
    void brake() {
        System.out.println("Audi " + model + " braking");
    }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Audi("A4", "Black", 240);
        c.accelerate();
        c.brake();
    }
}

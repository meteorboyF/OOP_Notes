interface Switchable {
    void turnOn();
    void turnOff();
}
abstract class Appliance implements Switchable {
    String brand;
    Appliance(String brand) { this.brand = brand; }
    public void turnOn() { System.out.println(brand + " " + getClass().getSimpleName() + " ON"); }
    public void turnOff() { System.out.println(brand + " " + getClass().getSimpleName() + " OFF"); }
    abstract void run();
}
class Fan extends Appliance {
    Fan(String b) { super(b); }
    void run() { System.out.println("  spinning at speed 3"); }
}
class WashingMachine extends Appliance {
    WashingMachine(String b) { super(b); }
    void run() { System.out.println("  washing, rinsing, spinning"); }
}

public class Main {
    public static void main(String[] args) {
        Appliance[] home = { new Fan("Walton"), new WashingMachine("Samsung") };
        for (Appliance a : home) {
            a.turnOn();
            a.run();
            a.turnOff();
        }
    }
}

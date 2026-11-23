abstract class Appliance {
    abstract void turnOn();
    void powerInfo() {
        System.out.println("This appliance uses electricity.");
    }
}
class WashingMachine extends Appliance {
    void turnOn() { System.out.println("Washing machine is spinning"); }
}
class Microwave extends Appliance {
    void turnOn() { System.out.println("Microwave is heating"); }
}
public class Main {
    public static void main(String[] args) {
        Appliance[] list = { new WashingMachine(), new Microwave() };
        for (Appliance a : list) {
            a.turnOn();
            a.powerInfo();
        }
    }
}

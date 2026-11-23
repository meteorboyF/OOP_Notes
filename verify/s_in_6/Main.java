class Appliance {
    void turnOn() {
        System.out.println("Appliance turned on");
    }
}
class WashingMachine extends Appliance {
    void startWash() {
        System.out.println("Washing started");
    }
}
class AutomaticWashingMachine extends WashingMachine {
    void autoStart() {
        System.out.println("Auto mode: detecting load and starting");
    }
}
public class Main {
    public static void main(String[] args) {
        AutomaticWashingMachine m = new AutomaticWashingMachine();
        m.turnOn();
        m.startWash();
        m.autoStart();
    }
}

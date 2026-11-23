interface Appliance {
    void start();
}
class WashingMachine implements Appliance {
    public void start() { System.out.println("Washing machine started"); }
}
class AirConditioner implements Appliance {
    public void start() { System.out.println("Air conditioner cooling"); }
}
public class Main {
    static void operateAppliance(Appliance a) {
        a.start();
    }
    public static void main(String[] args) {
        operateAppliance(new WashingMachine());
        operateAppliance(new AirConditioner());
    }
}

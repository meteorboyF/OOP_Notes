abstract class Robot {
    String id;
    Robot(String id) { this.id = id; }
    abstract void performTask();
}
interface Rechargeable { void recharge(); }
interface Connectable { void connect(String network); }

class CleaningRobot extends Robot implements Rechargeable, Connectable {
    int battery = 40;
    CleaningRobot(String id) { super(id); }
    void performTask() { battery -= 30; System.out.println(id + " vacuuming the floor (battery " + battery + "%)"); }
    public void recharge() { battery = 100; System.out.println(id + " recharged to " + battery + "%"); }
    public void connect(String network) { System.out.println(id + " connected to " + network); }
}
class DeliveryRobot extends Robot implements Rechargeable {
    DeliveryRobot(String id) { super(id); }
    void performTask() { System.out.println(id + " delivering a parcel to Room 504"); }
    public void recharge() { System.out.println(id + " docking at the charging station"); }
}

public class Main {
    public static void main(String[] args) {
        Robot[] robots = { new CleaningRobot("CLN-1"), new DeliveryRobot("DLV-7") };
        for (Robot r : robots) {
            r.performTask();
            if (r instanceof Rechargeable) ((Rechargeable) r).recharge();
            if (r instanceof Connectable) ((Connectable) r).connect("UIU-WiFi");
        }
    }
}

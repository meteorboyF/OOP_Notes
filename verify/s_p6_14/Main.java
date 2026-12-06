class Device {
    boolean on = false;
    void turnOn() { on = true; System.out.println("Device powering on..."); }
    void turnOff() { on = false; System.out.println("Device shutting down..."); }
}
class Phone extends Device {
    @Override void turnOn() { on = true; System.out.println("Phone booting with animation..."); }
    void call(String number) { System.out.println("Calling " + number + "..."); }
    void call(String number, int minutes) { System.out.println("Calling " + number + " for " + minutes + " minutes..."); }
}
class Laptop extends Device {
    @Override void turnOn() { on = true; System.out.println("Laptop starting OS..."); }
}
class Tablet extends Device {
    @Override void turnOn() { on = true; System.out.println("Tablet waking up..."); }
    void browse(String url) { System.out.println("Opening " + url); }
}

public class Main {
    static void deviceStatus(Device[] devices) {
        for (Device d : devices)
            System.out.println(d.getClass().getSimpleName() + " is " + (d.on ? "ON" : "OFF"));
    }

    public static void main(String[] args) {
        Device[] devices = { new Phone(), new Laptop(), new Tablet() };
        for (Device d : devices) d.turnOn();
        deviceStatus(devices);

        for (Device d : devices) {
            if (d instanceof Phone) {
                Phone p = (Phone) d;
                p.call("01711-000000");
                p.call("01711-000000", 5);
            } else if (d instanceof Tablet) {
                ((Tablet) d).browse("uiu.ac.bd");
            }
        }
        for (Device d : devices) d.turnOff();
        deviceStatus(devices);
    }
}

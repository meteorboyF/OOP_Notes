class Device {
    void start() { System.out.println("Device starting"); }
}
class Phone extends Device {
    void start() { System.out.println("Phone booting"); }
}
class SmartPhone extends Phone {
    void start() { System.out.println("SmartPhone booting Android"); }
}
public class Main {
    public static void main(String[] args) {
        Device[] devices = { new Device(), new Phone(), new SmartPhone() };
        for (Device d : devices) d.start();
    }
}

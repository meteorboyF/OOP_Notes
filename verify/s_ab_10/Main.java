abstract class Device {
    final void deviceInfo() {
        System.out.println("This is a device.");
    }
    abstract void functionality();
}
class Phone extends Device {
    void functionality() { System.out.println("Phone: make calls"); }
}
class Tablet extends Device {
    void functionality() { System.out.println("Tablet: read and draw"); }
}
public class Main {
    public static void main(String[] args) {
        Device[] list = { new Phone(), new Tablet() };
        for (Device d : list) {
            d.deviceInfo();
            d.functionality();
        }
    }
}

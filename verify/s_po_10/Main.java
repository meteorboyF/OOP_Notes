interface Printer {
    void print();
}
class LaserPrinter implements Printer {
    public void print() { System.out.println("Laser printing: fast and sharp"); }
}
class InkjetPrinter implements Printer {
    public void print() { System.out.println("Inkjet printing: colourful"); }
}
public class Main {
    public static void main(String[] args) {
        Printer[] printers = { new LaserPrinter(), new InkjetPrinter() };
        for (Printer p : printers) p.print();
    }
}

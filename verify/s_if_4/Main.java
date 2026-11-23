interface Printer {
    void print();
    default void connect() {
        System.out.println("Printer connected");
    }
}
class LaserPrinter implements Printer {
    public void print() { System.out.println("Laser printing document"); }
}
public class Main {
    public static void main(String[] args) {
        Printer p = new LaserPrinter();
        p.connect();
        p.print();
    }
}

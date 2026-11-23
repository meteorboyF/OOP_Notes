interface Printer {
    void connect();
}
interface Scanner {
    void connect();
}
class AllInOnePrinter implements Printer, Scanner {
    public void connect() {
        System.out.println("All-in-one connected once for printing and scanning");
    }
}
public class Main {
    public static void main(String[] args) {
        AllInOnePrinter device = new AllInOnePrinter();
        Printer p = device;
        Scanner s = device;
        p.connect();
        s.connect();
    }
}

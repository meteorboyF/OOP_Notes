class Printer {
    void print(int x) { System.out.println("int " + x); }
    void print(double x) { System.out.println("double " + x); }
    void print(String s) { System.out.println("String " + s); }
}
class FancyPrinter extends Printer {
    void print(int x) { System.out.println("fancy int " + x); }
}
public class Main {
    public static void main(String[] args) {
        Printer p = new FancyPrinter();
        p.print(3);
        p.print(3.0);
        p.print('A');
        p.print("3");
        p.print(3 + 4 + "3");
    }
}

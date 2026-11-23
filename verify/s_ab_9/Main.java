abstract class Machine {
    int id;
    Machine(int id) {
        this.id = id;
        System.out.println("Machine #" + id + " created");
    }
    abstract void start();
}
class Computer extends Machine {
    Computer(int id) {
        super(id);
        System.out.println("Computer ready");
    }
    void start() { System.out.println("Computer #" + id + " booting"); }
}
class Printer extends Machine {
    Printer(int id) {
        super(id);
        System.out.println("Printer ready");
    }
    void start() { System.out.println("Printer #" + id + " warming up"); }
}
public class Main {
    public static void main(String[] args) {
        Machine m1 = new Computer(1);
        Machine m2 = new Printer(2);
        m1.start();
        m2.start();
    }
}

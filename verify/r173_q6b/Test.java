class Plate {
    Plate(int i) {
        System.out.println("Plate " + i);
    }
    Plate(String s) {
        System.out.println("Plate " + s);
    }
    void info() {
        System.out.println("Info of Plate");
    }
}
class DinnerPlate extends Plate {
    DinnerPlate(int i) {
        super("Plate");
        System.out.println("DinnerPlate " + i);
    }
    void info() {
        System.out.println("Info of DinnerPlate");
    }
}
public class Test {
    public static void main(String[] args) {
        DinnerPlate dp;
        Plate pl;
        pl = new DinnerPlate(5);
        pl.info();
        dp = (DinnerPlate) pl;
        dp.info();
    }
}

abstract class Bike {
    int brandType;
    abstract void velocity();
    void showType() {
        System.out.println("brandType is " + brandType);
    }
    public void firstCall() {
        System.out.println("A bike is being made");
    }
}
public class Runner extends Bike {
    public void firstCall() {
        super.firstCall();
        System.out.println("A Runner is being made");
    }
    void velocity() {
        System.out.println("Max velocity is 125");
    }
    public static void main(String[] args) {
        Bike obj = new Runner();
        obj.firstCall();
    }
}

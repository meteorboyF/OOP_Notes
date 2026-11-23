abstract class LivingBeing {
    abstract void breathe();
}
abstract class Animal extends LivingBeing {
    abstract void move();
}
class Bird extends Animal {
    void breathe() { System.out.println("Bird breathes with lungs and air sacs"); }
    void move() { System.out.println("Bird flies"); }
}
public class Main {
    public static void main(String[] args) {
        LivingBeing b = new Bird();
        b.breathe();
        ((Animal) b).move();
    }
}

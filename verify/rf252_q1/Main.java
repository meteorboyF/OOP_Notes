interface Writable {
    String write();
}
interface Refillable {
    void refill(String color);
}
interface WritableAndRefillable extends Writable, Refillable {
}
abstract class AbstractFountainPen {
    protected String name;
    AbstractFountainPen(String name) {
        this.name = name;
    }
}
class FountainPen extends AbstractFountainPen implements WritableAndRefillable {
    FountainPen(String s) {
        super(s);
    }
    @Override
    public String write() {
        return "Writing with " + name;
    }
    @Override
    public void refill(String color) {
        System.out.println("Refilling " + name + " with color " + color);
    }
}
public class Main {
    public static void main(String[] args) {
        Refillable matador = new FountainPen("Matador");
        Writable pentonic = new FountainPen("Pentonic");
        matador.refill("Blue");
        System.out.println(pentonic.write());
    }
}

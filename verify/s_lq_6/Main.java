class P {
    int x = 10;
    int getX() { return x; }
}
class Q extends P {
    int x = 20;
    int getX() { return x; }
    void both() { System.out.println(x + " " + super.x + " " + super.getX()); }
}
public class Main {
    public static void main(String[] args) {
        P obj = new Q();
        System.out.println(obj.x);
        System.out.println(obj.getX());
        ((Q) obj).both();
    }
}

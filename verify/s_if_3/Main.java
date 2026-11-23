interface MathConstants {
    double PI = 3.14;            // public static final
}
class Circle implements MathConstants {
    double radius;
    Circle(double radius) { this.radius = radius; }
    double area() {
        return PI * radius * radius;
    }
}
public class Main {
    public static void main(String[] args) {
        Circle c = new Circle(10);
        System.out.println("Area: " + c.area());
        System.out.println("PI from interface: " + MathConstants.PI);
    }
}

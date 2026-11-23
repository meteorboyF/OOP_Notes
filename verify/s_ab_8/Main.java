abstract class Shape {
    abstract double area();
}
interface Drawable {
    void draw();
}
class Circle extends Shape implements Drawable {
    double r;
    Circle(double r) { this.r = r; }
    double area() { return Math.PI * r * r; }
    public void draw() { System.out.println("Drawing a circle of radius " + r); }
}
public class Main {
    public static void main(String[] args) {
        Circle c = new Circle(3);
        c.draw();
        System.out.printf("Area: %.2f%n", c.area());
    }
}

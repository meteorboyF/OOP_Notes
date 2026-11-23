abstract class Shape {
    abstract double area();
    void description() {
        System.out.println("This is a shape");
    }
}
class Circle extends Shape {
    double r;
    Circle(double r) { this.r = r; }
    double area() { return Math.PI * r * r; }
}
class Rectangle extends Shape {
    double w, h;
    Rectangle(double w, double h) { this.w = w; this.h = h; }
    double area() { return w * h; }
}
public class Main {
    public static void main(String[] args) {
        Shape c = new Circle(2);
        Shape r = new Rectangle(3, 4);
        c.description();
        System.out.printf("Circle area: %.2f%n", c.area());
        r.description();
        System.out.println("Rectangle area: " + r.area());
    }
}

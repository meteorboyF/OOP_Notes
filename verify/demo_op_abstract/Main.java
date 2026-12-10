abstract class Shape {
    String name;
    Shape(String name) {
        this.name = name;
        System.out.println("Shape(" + name + ")");
    }
    abstract double area();
    void print() {
        System.out.println(name + " area = " + area());
    }
}
interface Scalable {
    void scale(double f);
}
class Circle extends Shape implements Scalable {
    double r;
    Circle(double r) {
        super("Circle");
        this.r = r;
    }
    double area() { return 3 * r * r; }
    public void scale(double f) { r = r * f; }
}
class Rect extends Shape {
    double w, h;
    Rect(double w, double h) {
        super("Rect");
        this.w = w;
        this.h = h;
    }
    double area() { return w * h; }
}
public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Circle(1), new Rect(2, 3) };
        double total = 0;
        for (Shape s : shapes) {
            s.print();
            total += s.area();
        }
        if (shapes[0] instanceof Scalable) {
            ((Scalable) shapes[0]).scale(2);
        }
        shapes[0].print();
        System.out.println("total = " + total);
    }
}

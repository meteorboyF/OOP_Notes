abstract class Shape {
    abstract double area();
}
interface Drawable {
    void draw();
}
class Rectangle extends Shape implements Drawable {
    double w = 4, h = 5;
    double area() { return w * h; }
    public void draw() { System.out.println("Drawing a rectangle"); }
}
class Circle extends Shape implements Drawable {
    double r = 1;
    double area() { return Math.PI * r * r; }
    public void draw() { System.out.println("Drawing a circle"); }
}
public class Main {
    public static void main(String[] args) {
        Shape s = new Rectangle();
        Drawable d = new Circle();
        System.out.println(s.area());
        d.draw();
        ((Drawable) s).draw();
        System.out.println(((Shape) d).area());
    }
}

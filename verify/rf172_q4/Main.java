interface Drawable {
    void draw();
}
abstract class Shape2D {
    abstract double getArea();
    abstract double getPerimeter();
}
class Circle extends Shape2D implements Drawable {
    double radius;
    Circle(double radius) { this.radius = radius; }
    @Override
    double getArea() { return Math.round(Math.PI * radius * radius * 100) / 100.0; }   // 2 decimals
    @Override
    double getPerimeter() { return 2 * Math.PI * radius; }
    @Override
    public void draw() { System.out.println("Drawing Circle"); }
}
abstract class Quadrilateral extends Shape2D implements Drawable {
    double dim1, dim2;
    Quadrilateral(double dim1, double dim2) {
        this.dim1 = dim1;
        this.dim2 = dim2;
    }
}
class Rectangle extends Quadrilateral {
    Rectangle(double length, double width) { super(length, width); }
    @Override
    double getArea() { return dim1 * dim2; }
    @Override
    double getPerimeter() { return 2 * (dim1 + dim2); }
    @Override
    public void draw() { System.out.println("Drawing Rectangle"); }
}
class Square extends Quadrilateral {
    Square(double side) { super(side, side); }
    @Override
    double getArea() { return dim1 * dim1; }
    @Override
    double getPerimeter() { return 4 * dim1; }
    @Override
    public void draw() { System.out.println("Drawing Square"); }
}
public class Main {
    public static void main(String[] args) {
        Quadrilateral q1 = new Rectangle(10, 5);
        Quadrilateral q2 = new Square(8);
        Shape2D shape = new Circle(5);
        System.out.println("Area: " + shape.getArea());
        shape = q1;
        System.out.println("Area: " + shape.getArea());
        shape = q2;
        System.out.println("Area: " + shape.getArea());
        System.out.println("Perimeter: " + q2.getPerimeter());   // the paper wrote perimiter()
        Drawable d = q2;
        d.draw();
    }
}

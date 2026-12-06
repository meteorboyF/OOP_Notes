abstract class Shape {
    String name;
    Shape(String name) { this.name = name; }
    abstract double area();
    void printArea() { System.out.printf("%s area: %.2f%n", name, area()); }
}
class Circle extends Shape {
    double radius;
    Circle(double r) { super("Circle"); radius = r; }
    double area() { return Math.PI * radius * radius; }
}
class Rectangle extends Shape {
    double length, width;
    Rectangle(double l, double w) { super("Rectangle"); length = l; width = w; }
    double area() { return length * width; }
}

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Circle(1.5), new Rectangle(4, 2.5), new Circle(3) };
        for (Shape s : shapes) s.printArea();
        // Shape s = new Shape("x");   // ERROR: Shape is abstract; cannot be instantiated
    }
}

class Shape {
    double area() { return 0; }
    String name() { return "Shape"; }
}

class Rectangle extends Shape {
    int length, width;
    Rectangle(int length, int width) { this.length = length; this.width = width; }
    Rectangle() { }
    int area(int side) { return side * side; }       // overload
    int area(int l, int w) { return l * w; }         // overload
    @Override double area() { return length * width; }
    @Override String name() { return "Rectangle"; }
}

class Circle extends Shape {
    double radius;
    Circle(double radius) { this.radius = radius; }
    @Override double area() { return Math.PI * radius * radius; }
    @Override String name() { return "Circle"; }
}

class Triangle extends Shape {
    double base, height;
    Triangle(double base, double height) { this.base = base; this.height = height; }
    @Override double area() { return 0.5 * base * height; }
    @Override String name() { return "Triangle"; }
}

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Rectangle(4, 6), new Circle(3), new Triangle(5, 2) };
        for (Shape s : shapes)
            System.out.printf("%s: %.2f%n", s.name(), s.area());

        System.out.println("Square area(5): " + new Rectangle().area(5));
        System.out.println("Rectangle area(3, 7): " + new Rectangle().area(3, 7));
        // shapes[0].area(5);   // ERROR: Shape has no area(int)
    }
}

class Shape2D {
    private String color;

    Shape2D(String color) { this.color = color; }
    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }
    public void displayColor() { System.out.println("Color: " + color); }
}

class Rectangle extends Shape2D {
    private double length;
    private double width;

    Rectangle(String color, double length, double width) {
        super(color);
        this.length = length;
        this.width = width;
    }
    public double getLength() { return length; }
    public void setLength(double length) { if (length > 0) this.length = length; }
    public double getWidth() { return width; }
    public void setWidth(double width) { if (width > 0) this.width = width; }
    public double calculateArea() { return length * width; }
    public double calculatePerimeter() { return 2 * (length + width); }
}

class Circle extends Shape2D {
    private double radius;

    Circle(String color, double radius) {
        super(color);
        this.radius = radius;
    }
    public double getRadius() { return radius; }
    public void setRadius(double radius) { if (radius > 0) this.radius = radius; }
    public double calculateArea() { return Math.PI * radius * radius; }
    public double calculateCircumference() { return 2 * Math.PI * radius; }
}

public class Main {
    public static void main(String[] args) {
        Rectangle r = new Rectangle("Red", 4, 5);
        r.displayColor();
        System.out.println("Rectangle area: " + r.calculateArea());
        System.out.println("Rectangle perimeter: " + r.calculatePerimeter());

        r.setLength(-3);              // rejected
        r.setColor("Blue");
        System.out.println(r.getColor() + " rectangle, length still " + r.getLength());

        Circle c = new Circle("Green", 2);
        c.displayColor();
        System.out.printf("Circle area: %.2f%n", c.calculateArea());
        System.out.printf("Circle circumference: %.2f%n", c.calculateCircumference());
    }
}

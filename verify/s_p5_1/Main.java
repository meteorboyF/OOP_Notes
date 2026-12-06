class Shape2D {
    int length, width;

    Shape2D(int length, int width) {
        this.length = length;
        this.width = width;
    }
    double area() { return length * width; }
    double perimeter() { return 2 * (length + width); }
}

class Rectangle extends Shape2D {
    Rectangle(int length, int width) { super(length, width); }
    // area() and perimeter() are inherited: no need to override
    double diagonal() { return Math.sqrt(length * length + width * width); }
}

class Circle extends Shape2D {
    int radius;

    Circle(int radius) {
        super(radius, radius);
        this.radius = radius;
    }
    @Override
    double area() { return Math.PI * super.area(); }            // π · r · r
    @Override
    double perimeter() { return Math.PI / 2 * super.perimeter(); }  // π/2 · 4r = 2πr
}

class Triangle extends Shape2D {
    Triangle(int base, int height) { super(base, height); }
    @Override
    double area() { return 0.5 * super.area(); }
    @Override
    double perimeter() {
        double hyp = Math.sqrt(length * length + width * width);
        return super.perimeter() / 2 + hyp;                       // base + height + hypotenuse
    }
}

public class Main {
    public static void main(String[] args) {
        Rectangle r = new Rectangle(3, 4);
        System.out.println("Rectangle area " + r.area() + ", perimeter " + r.perimeter() + ", diagonal " + r.diagonal());
        Circle c = new Circle(2);
        System.out.printf("Circle area %.2f, perimeter %.2f%n", c.area(), c.perimeter());
        Triangle t = new Triangle(3, 4);
        System.out.println("Triangle area " + t.area() + ", perimeter " + t.perimeter());

        Shape2D[] shapes = {r, c, t};
        double total = 0;
        for (Shape2D s : shapes) total += s.area();
        System.out.printf("Total area %.2f%n", total);
    }
}

class Shape {
    void draw() {
        System.out.println("Drawing a generic shape");
    }
}

class Circle extends Shape {
    @Override
    void draw() {
        System.out.println("Drawing a Circle");
    }
}

class Square extends Shape {
    @Override
    void draw() {
        System.out.println("Drawing a Square");
    }
}

public class DynamicBindingDemo {
    public static void main(String[] args) {
        Shape s;                // Single reference variable of type Shape

        s = new Circle();       // Actual object in heap = Circle
        s.draw();               // JVM checks actual object -> runs Circle.draw()

        s = new Square();       // Actual object in heap = Square
        s.draw();               // JVM checks actual object -> runs Square.draw()
    }
}

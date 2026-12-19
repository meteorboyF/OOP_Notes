class Rectangle {
    double width, height;
    Rectangle(double width, double height) { this.width = width; this.height = height; }
    Rectangle(Rectangle other) { this(other.width, other.height); }   // copy constructor
    double area() { return width * height; }
    Rectangle scaled(double f) { return new Rectangle(width * f, height * f); }
    boolean isBigger(Rectangle other) { return area() > other.area(); }
    String show() { return width + "x" + height; }
}

public class Main {
    static void swap(Rectangle a, Rectangle b) {   // swaps only the local copies
        Rectangle t = a; a = b; b = t;
    }
    static void grow(Rectangle r) {                // changes the real object
        r.width += 1;
    }

    public static void main(String[] args) {
        Rectangle r1 = new Rectangle(2, 3);
        Rectangle r2 = new Rectangle(r1);          // independent copy
        r2.height = 10;
        System.out.println("r1 " + r1.show() + ", r2 " + r2.show());

        Rectangle big = r1.scaled(3);
        System.out.println("scaled " + big.show() + ", area " + big.area());
        System.out.println("big bigger than r2? " + big.isBigger(r2));

        swap(r1, r2);
        System.out.println("after swap: r1 " + r1.show() + ", r2 " + r2.show());
        grow(r1);
        System.out.println("after grow: r1 " + r1.show());
    }
}

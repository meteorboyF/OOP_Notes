interface Area {
    int getArea();
}
abstract class Shape2D implements Area {
    protected int a, b;
    Shape2D(int a, int b) {
        this.a = a;
        this.b = b;
    }
    abstract String getName();
    // getArea() is not written here: Shape2D is abstract, so its children owe it
}
class Triangle extends Shape2D {
    Triangle(int base, int height) { super(base, height); }
    @Override
    public int getArea() { return a * b / 2; }
    @Override
    String getName() { return "Triangle"; }
}
class Rectangle extends Shape2D {
    Rectangle(int length, int width) { super(length, width); }
    @Override
    public int getArea() { return a * b; }
    @Override
    String getName() { return "Rectangle"; }
}
class Main {
    static String compare(Shape2D s1, Shape2D s2) {
        if (s1.getArea() > s2.getArea()) return s1.getName();
        if (s2.getArea() > s1.getArea()) return s2.getName();
        return "Same area";
    }
    public static void main(String[] args) {
        Triangle t = new Triangle(10, 5);
        System.out.println("Triangle area: " + t.getArea());
        Rectangle r = new Rectangle(10, 3);
        System.out.println("Rectangle area: " + r.getArea());
        System.out.println(compare(t, r));
        t = new Triangle(10, 10);
        System.out.println(compare(r, t));
        System.out.println(compare(r, r));
        System.out.println(compare(t, t));
    }
}

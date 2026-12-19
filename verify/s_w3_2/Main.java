class Point {
    double x, y;
    Point(double x, double y) { this.x = x; this.y = y; }
    double distance(Point o) {
        return Math.sqrt((x - o.x) * (x - o.x) + (y - o.y) * (y - o.y));
    }
    String show() { return "(" + x + ", " + y + ")"; }
}

class Circle {
    Point center;
    double radius;
    Circle(Point center, double radius) { this.center = center; this.radius = radius; }
    double area() { return Math.PI * radius * radius; }
    boolean contains(Point p) { return center.distance(p) <= radius; }
    boolean overlaps(Circle o) { return center.distance(o.center) <= radius + o.radius; }
}

public class Main {
    public static void main(String[] args) {
        Point origin = new Point(0, 0);
        Circle c1 = new Circle(origin, 5);
        Circle c2 = new Circle(new Point(8, 0), 2);
        System.out.printf("c1 area: %.2f%n", c1.area());
        System.out.println("c1 contains (3, 4)? " + c1.contains(new Point(3, 4)));
        System.out.println("c1 contains (4, 4)? " + c1.contains(new Point(4, 4)));
        System.out.println("c1 overlaps c2? " + c1.overlaps(c2));

        Circle c3 = new Circle(origin, 1);    // shares the SAME Point object as c1
        origin.x = 6;                         // moves c1 and c3
        System.out.println("c1 center " + c1.center.show() + ", c3 center " + c3.center.show());
        System.out.println("c1 overlaps c2 now? " + c1.overlaps(c2));
    }
}

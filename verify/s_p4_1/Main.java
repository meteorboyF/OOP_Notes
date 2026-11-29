class Point {
    int x, y;
    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }
    public double distance(Point p) {
        return Math.sqrt(Math.pow(x - p.x, 2) + Math.pow(y - p.y, 2));
    }
}
class Circle {
    Point center;
    double radius;
    Circle(Point center, double radius) {
        this.center = center;
        this.radius = radius;
    }
    public boolean pointInsideCircle(Point p) {
        return center.distance(p) < radius;
    }
    public boolean circleInsideCircle(Circle C) {          // is C inside this circle?
        return center.distance(C.center) + C.radius <= radius;
    }
}

public class Main {
    public static void main(String[] args) {
        Point a = new Point(0, 0), b = new Point(3, 4);
        System.out.println("distance = " + a.distance(b));

        Circle big = new Circle(new Point(0, 0), 10);
        System.out.println(big.pointInsideCircle(new Point(3, 4)));   // 5 < 10
        System.out.println(big.pointInsideCircle(new Point(6, 8)));   // exactly 10 → on the edge
        System.out.println(big.pointInsideCircle(new Point(9, 9)));   // 12.7 > 10

        Circle red = new Circle(new Point(2, 2), 3);
        Circle yellow = new Circle(new Point(7, 0), 5);
        System.out.println("red inside big? " + big.circleInsideCircle(red));      // 2.83 + 3 <= 10
        System.out.println("yellow inside big? " + big.circleInsideCircle(yellow)); // 7 + 5 > 10
    }
}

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

class Rectangle {
    Point bottomLeft, topRight;
    Rectangle(Point bottomLeft, Point topRight) {
        this.bottomLeft = bottomLeft;
        this.topRight = topRight;
    }
    public boolean circleInsideRectangle(Circle R) {
        return R.center.x - R.radius >= bottomLeft.x && R.center.x + R.radius <= topRight.x
            && R.center.y - R.radius >= bottomLeft.y && R.center.y + R.radius <= topRight.y;
    }
    public boolean RectangleInsideRectangle(Rectangle R) {
        return R.bottomLeft.x >= bottomLeft.x && R.bottomLeft.y >= bottomLeft.y
            && R.topRight.x <= topRight.x && R.topRight.y <= topRight.y;
    }
}

public class Main {
    public static void main(String[] args) {
        Rectangle big = new Rectangle(new Point(0, 0), new Point(20, 10));
        Circle c1 = new Circle(new Point(5, 5), 3);
        Circle c2 = new Circle(new Point(18, 5), 3);
        System.out.println("c1 inside? " + big.circleInsideRectangle(c1));   // 2..8 × 2..8
        System.out.println("c2 inside? " + big.circleInsideRectangle(c2));   // x goes to 21 > 20

        Rectangle orange = new Rectangle(new Point(12, 2), new Point(18, 8));
        Rectangle wide = new Rectangle(new Point(-1, 1), new Point(5, 4));
        System.out.println("orange inside? " + big.RectangleInsideRectangle(orange));
        System.out.println("wide inside? " + big.RectangleInsideRectangle(wide));
    }
}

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

class BangladeshiFlag {
    Rectangle R;
    Circle C;
    BangladeshiFlag(Rectangle R, Circle C) {
        this.R = R;
        this.C = C;
    }
    public boolean isBalanced() {
        double midX = (R.bottomLeft.x + R.topRight.x) / 2.0;
        double midY = (R.bottomLeft.y + R.topRight.y) / 2.0;
        boolean centred = C.center.x == midX && C.center.y == midY;
        boolean notTouching = C.center.x - C.radius > R.bottomLeft.x && C.center.x + C.radius < R.topRight.x
                           && C.center.y - C.radius > R.bottomLeft.y && C.center.y + C.radius < R.topRight.y;
        return centred && notTouching;
    }
}

public class Main {
    public static void main(String[] args) {
        Rectangle field = new Rectangle(new Point(0, 0), new Point(10, 6));
        BangladeshiFlag good = new BangladeshiFlag(field, new Circle(new Point(5, 3), 2));
        BangladeshiFlag touching = new BangladeshiFlag(field, new Circle(new Point(5, 3), 3));
        BangladeshiFlag offCentre = new BangladeshiFlag(field, new Circle(new Point(4, 3), 2));
        System.out.println("good: " + good.isBalanced());
        System.out.println("touching: " + touching.isBalanced());
        System.out.println("off-centre: " + offCentre.isBalanced());
    }
}

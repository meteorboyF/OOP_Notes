class Point {
    int x;
    int y;
    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }
    double distance(Point p) {
        return Math.sqrt(Math.pow(this.x - p.x, 2) + Math.pow(this.y - p.y, 2));
    }
}
class Circle {
    Point center;
    double radius;
    Circle(Point center, double radius) {
        this.center = center;
        this.radius = radius;
    }
    double Area() {
        return Math.PI * radius * radius;
    }
    double Circumference() {
        return 2 * Math.PI * radius;
    }
    boolean pointInsideCircle(Point p) {
        double dist = center.distance(p);
        if (dist < radius) {
            return true;
        } else return false;
    }
}
public class Main {
    public static void main(String[] args) {
        Point p1 = new Point(3, 2);
        Point p2 = new Point(4, 5);
        System.out.println("Distance = " + p1.distance(p2));
        System.out.println("Distance = " + p2.distance(p2));

        Circle c1 = new Circle(p1, 10);
        System.out.println("c1 area = " + c1.Area());
        System.out.println("c1 circumference = " + c1.Circumference());

        Circle cir1 = new Circle(new Point(0, 0), 10);
        System.out.println(cir1.pointInsideCircle(new Point(4, 5)));
        System.out.println(cir1.pointInsideCircle(new Point(15, 15)));
        System.out.println(cir1.pointInsideCircle(new Point(0, 10)));
    }
}

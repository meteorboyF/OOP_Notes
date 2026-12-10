public class Point {
    int x, y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public Point(Point other) {     // copy constructor
        this.x = other.x;           // copy other's x into the NEW object
        this.y = other.y;
    }

    public static void main(String[] args) {
        Point p1 = new Point(10, 20);
        Point p2 = new Point(p1);   // a real copy: a second object
        Point p3 = p1;              // NOT a copy: the same object
        p2.x = 99;
        p3.y = 55;
        System.out.println("p1: (" + p1.x + ", " + p1.y + ")");
        System.out.println("p2: (" + p2.x + ", " + p2.y + ")");
        System.out.println(p1 == p2);
        System.out.println(p1 == p3);
    }
}

class Point {
    int x;
    Point(int x) { this.x = x; }
}
public class Main {
    static void swapRefs(Point a, Point b) {
        Point t = a;
        a = b;
        b = t;
    }
    static void swapFields(Point a, Point b) {
        int t = a.x;
        a.x = b.x;
        b.x = t;
    }
    public static void main(String[] args) {
        Point p = new Point(1);
        Point q = new Point(2);
        swapRefs(p, q);
        System.out.println(p.x + " " + q.x);
        swapFields(p, q);
        System.out.println(p.x + " " + q.x);
    }
}

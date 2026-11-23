abstract class GeometricShape {
    double PI = 3.14;
    abstract double volume();
}
class Sphere extends GeometricShape {
    double radius;
    Sphere(double radius) {
        this.radius = radius;
    }
    double volume() {
        return (4.0 / 3.0) * PI * radius * radius * radius;
    }
}
class Cylinder extends GeometricShape {
    double radius, height;
    Cylinder(double radius, double height) {
        this.radius = radius;
        this.height = height;
    }
    double volume() {
        return PI * radius * radius * height;
    }
}
public class Main {
    public static void main(String[] args) {
        GeometricShape s = new Sphere(3);
        GeometricShape c = new Cylinder(2, 5);
        System.out.println(s.volume());
        System.out.println(c.volume());
    }
}

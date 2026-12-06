class Shape2D {
    int length, width;
    Shape2D(int length, int width) {
        this.length = length;
        this.width = width;
    }
    double area() { return length * width; }
    double perimeter() { return 2 * (length + width); }
}

class Shape3D extends Shape2D {
    int height;

    Shape3D(int length, int width, int height) {
        super(length, width);
        this.height = height;
    }
    double volume() { return area() * height; }               // uses the parent's area()
    double surfaceArea() {
        return 2 * (length * width + width * height + height * length);
    }
}

class Sphere extends Shape3D {
    Sphere(int radius) { super(radius, radius, radius); }
    @Override
    double volume() { return 4.0 / 3 * Math.PI * super.volume(); }        // 4/3 π r³
    @Override
    double surfaceArea() { return 2 * Math.PI / 3 * super.surfaceArea(); } // 2π/3 · 6r² = 4πr²
}

class Cuboid extends Shape3D {
    Cuboid(int length, int width, int height) { super(length, width, height); }
    @Override
    double volume() { return super.volume(); }
    @Override
    double surfaceArea() { return super.surfaceArea(); }
}

public class Main {
    public static void main(String[] args) {
        Cuboid cu = new Cuboid(3, 2, 4);
        System.out.println("Cuboid volume " + cu.volume() + ", surface " + cu.surfaceArea());
        Sphere sp = new Sphere(3);
        System.out.printf("Sphere volume %.2f, surface %.2f%n", sp.volume(), sp.surfaceArea());

        Shape3D[] solids = {cu, sp, new Shape3D(1, 2, 3)};
        for (Shape3D s : solids)
            System.out.printf("%s: %.2f%n", s.getClass().getSimpleName(), s.volume());
    }
}

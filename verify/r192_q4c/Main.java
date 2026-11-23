abstract class Box {
    double width, height, depth;
    Box(double width, double height, double depth) {
        this.width = width;
        this.height = height;
        this.depth = depth;
    }
    double volume() {
        return width * height * depth;
    }
    abstract String describe();
}
class Cube extends Box {
    Cube(double side) {
        super(side, side, side);
    }
    String describe() { return "Cube"; }
}
class DifferentShapedBox extends Box {
    DifferentShapedBox(double w, double h, double d) {
        super(w, h, d);
    }
    String describe() { return "Box"; }
}
public class Main {
    public static void main(String[] args) {
        Box[] boxes = { new Cube(3), new DifferentShapedBox(2, 3, 4) };
        for (Box b : boxes) System.out.println(b.describe() + " volume = " + b.volume());
    }
}

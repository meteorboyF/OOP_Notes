public class Box {
    int width = 10;
    int height;

    public Box(int width, int height) {
        width = width;          // BUG: parameter = parameter
        this.height = height;   // OK: field = parameter
    }

    public static void main(String[] args) {
        Box b = new Box(50, 20);
        System.out.println("width = " + b.width + ", height = " + b.height);
    }
}

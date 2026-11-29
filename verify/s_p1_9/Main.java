class Rectangle {
    double length;
    double width;

    Rectangle() {
        length = 1;
        width = 1;
    }

    Rectangle(double side) {
        length = side;
        width = side;
    }

    Rectangle(double length, double width) {
        this.length = length;
        this.width = width;
    }

    double area() {
        return length * width;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println("Default: " + new Rectangle().area());
        System.out.println("Square:  " + new Rectangle(5).area());
        System.out.println("Rect:    " + new Rectangle(4, 2.5).area());
    }
}

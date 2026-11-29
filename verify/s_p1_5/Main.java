import java.util.Scanner;

class Circle {
    final double PI = 3.14159;
    double radius;

    Circle(double radius) {
        this.radius = radius;
    }

    double area() {
        // PI = 3.14;   // ERROR: cannot assign a value to final variable PI
        return PI * radius * radius;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter radius: ");
        double r = sc.nextDouble();
        Circle c = new Circle(r);
        System.out.printf("Area = %.2f%n", c.area());
    }
}

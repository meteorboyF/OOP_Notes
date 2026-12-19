class Calculator {
    String owner;

    Calculator() { this("Anonymous"); }               // constructor overloading
    Calculator(String owner) { this.owner = owner; }

    int area(int side) { return side * side; }
    int area(int l, int w) { return l * w; }
    double area(double r) { return Math.PI * r * r; }
    double area(double a, double b, double c) {
        double s = (a + b + c) / 2;
        return Math.sqrt(s * (s - a) * (s - b) * (s - c));
    }

    int sum(int a, int b) { System.out.print("[int,int] "); return a + b; }
    double sum(double a, double b) { System.out.print("[double,double] "); return a + b; }
    int sum(int a, int b, int c) { System.out.print("[int,int,int] "); return a + b + c; }
    // double sum(int a, int b) { ... }   // ERROR: already defined (return type alone is not enough)
}

public class Main {
    public static void main(String[] args) {
        Calculator c = new Calculator();
        Calculator mine = new Calculator("Fardin");
        System.out.println(c.owner + ", " + mine.owner);

        System.out.println("Square: " + c.area(4));
        System.out.println("Rectangle: " + c.area(4, 6));
        System.out.printf("Circle: %.2f%n", c.area(2.0));
        System.out.println("Triangle: " + c.area(3.0, 4.0, 5.0));

        System.out.println(c.sum(2, 3));
        System.out.println(c.sum(2.5, 3.5));
        System.out.println(c.sum(1, 2, 3));
        System.out.println(c.sum(5, 2.5));        // 5 widens to 5.0
        System.out.println(c.sum('A', 1));        // char widens to int (65)
    }
}

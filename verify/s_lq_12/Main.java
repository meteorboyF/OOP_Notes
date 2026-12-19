class Shape { }
class Circle extends Shape { }
class Square extends Shape { }
public class Main {
    public static void main(String[] args) {
        Shape[] s = { new Circle(), new Square(), new Shape() };
        for (Shape x : s) {
            System.out.print(x instanceof Shape);
            System.out.print(" " + (x instanceof Circle));
            System.out.println(" " + (x instanceof Square));
        }
        Shape y = s[0];
        Circle c = (Circle) y;
        System.out.println(c == s[0]);
    }
}

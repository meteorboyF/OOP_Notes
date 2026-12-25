abstract class A {
    public void printSum(int a, int b) {
        System.out.println(a + b);
    }
    public abstract void printSum(int a, int b, int c);
    public abstract void printSum(int a, int b, int c, int d);
}
public class Main {
    public static void main(String[] args) {
        A obj = new A() {
            @Override
            public void printSum(int a, int b, int c) {
                System.out.println(a + b + c);
            }
            @Override
            public void printSum(int a, int b, int c, int d) {
                System.out.println(a + b + c + d);
            }
        };
        obj.printSum(1, 2);
        obj.printSum(1, 2, 3);
        obj.printSum(1, 2, 3, 4);
    }
}

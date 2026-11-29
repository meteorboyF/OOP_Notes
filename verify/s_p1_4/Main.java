class MathUtility {
    static int findSquare(int n) {
        return n * n;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(MathUtility.findSquare(7));
        int s = MathUtility.findSquare(12);
        System.out.println("12 squared is " + s);
    }
}

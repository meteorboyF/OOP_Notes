class Point {
    int x;
    int y;
    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }
    void Print() {
        System.out.println("(" + x + "," + y + ")");
    }
}
public class Code4 {
    public static void main(String[] args) {
        double x = Math.pow(2, 3);
        System.out.println("x = " + x);

        final int a = 10;       // a = 20; would be a compile error

        int[] arr = new int[5];
        for (int i = 0; i < arr.length; i++) {
            arr[i] = 10 * i;
        }
        for (int i = 0; i < arr.length; i++) {
            System.out.print(arr[i] + " ");
        }
        System.out.println();

        Point[] pArr = new Point[5];          // 5 references, not 5 objects
        for (int i = 0; i < pArr.length; i++) {
            pArr[i] = new Point(10, 20);      // create an object at each index
        }
        for (int i = 0; i < pArr.length; i++) {
            pArr[i].Print();
        }
    }
}

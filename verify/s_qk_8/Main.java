public class Main {
    public static void main(String[] args) {
        int[][] a = new int[3][];
        a[0] = new int[2];
        a[1] = new int[5];
        a[2] = new int[1];
        a[1][4] = 7;
        System.out.println(a.length);
        System.out.println(a[1].length);
        int total = 0;
        for (int i = 0; i < a.length; i++) total += a[i].length;
        System.out.println(total);
        System.out.println(a[1][4] + a[0][1]);
    }
}

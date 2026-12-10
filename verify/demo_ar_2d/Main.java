public class Main {
    public static void main(String[] args) {
        int[][] m = new int[2][3];
        m[1][2] = 7;
        int[][] j = new int[3][];
        j[0] = new int[1];
        j[1] = new int[3];
        j[1][0] = 5;
        j[2] = j[1];
        j[2][0] = 8;
        System.out.println(m.length + " " + m[0].length + " " + j[1][0]);
        System.out.println(j[0].length + " " + j[2].length);
    }
}

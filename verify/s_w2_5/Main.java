public class Main {
    public static void main(String[] args) {
        int[][] p = new int[5][];             // rows not created yet
        for (int i = 0; i < p.length; i++) {
            p[i] = new int[i + 1];
            p[i][0] = 1;
            p[i][i] = 1;
            for (int j = 1; j < i; j++)
                p[i][j] = p[i - 1][j - 1] + p[i - 1][j];
        }
        for (int[] row : p) {
            for (int x : row) System.out.print(x + " ");
            System.out.println();
        }
        for (int i = 0; i < p.length; i++)
            System.out.println("Row " + i + " has " + p[i].length + " elements");
    }
}

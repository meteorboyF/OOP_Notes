import java.util.Scanner;

public class Main {
    static void print(int[][] m) {
        for (int[] row : m) {
            for (int x : row) System.out.print(x + " ");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[][] m = new int[3][3];
        System.out.println("Enter a 3x3 matrix:");
        for (int i = 0; i < m.length; i++)
            for (int j = 0; j < m[i].length; j++)
                m[i][j] = sc.nextInt();

        print(m);
        for (int i = 0; i < m.length; i++) {
            int s = 0;
            for (int j = 0; j < m[i].length; j++) s += m[i][j];
            System.out.println("Row " + i + " sum: " + s);
        }
        for (int j = 0; j < m[0].length; j++) {
            int s = 0;
            for (int i = 0; i < m.length; i++) s += m[i][j];
            System.out.println("Column " + j + " sum: " + s);
        }
        int diag = 0;
        for (int i = 0; i < m.length; i++) diag += m[i][i];
        System.out.println("Diagonal sum: " + diag);

        int[][] t = new int[3][3];
        for (int i = 0; i < 3; i++)
            for (int j = 0; j < 3; j++)
                t[j][i] = m[i][j];
        System.out.println("Transpose:");
        print(t);
    }
}

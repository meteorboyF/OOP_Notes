public class Main {
    public static void main(String[] args) {
        int[][] marks = new int[3][];
        marks[0] = new int[]{70, 85};
        marks[1] = new int[]{60, 75, 90};
        marks[2] = new int[]{88, 92, 79, 95};

        for (int i = 0; i < marks.length; i++) {
            System.out.print("Student" + (i + 1) + ": ");
            for (int j = 0; j < marks[i].length; j++) {
                System.out.print(marks[i][j] + " ");
            }
            System.out.println();
        }
    }
}

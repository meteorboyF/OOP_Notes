public class Main {
    public static void main(String[] args) {
        int[][] marks = {
            {80, 75, 90},
            {60, 70, 65},
            {95, 88, 92}
        };
        for (int i = 0; i < marks.length; i++) {
            int sum = 0;
            for (int j = 0; j < marks[i].length; j++) {
                sum += marks[i][j];
            }
            double avg = (double) sum / marks[i].length;
            System.out.printf("Student %d average: %.2f%n", i + 1, avg);
        }
    }
}

import java.util.Scanner;

class Movie {
    String title, theaterName;
    boolean[][] booked;

    Movie(String title, String theaterName, int[] rowSizes) {
        this.title = title;
        this.theaterName = theaterName;
        booked = new boolean[rowSizes.length][];
        for (int i = 0; i < rowSizes.length; i++) booked[i] = new boolean[rowSizes[i]];
    }

    void book(int row, int seat) {
        if (row < 0 || row >= booked.length || seat < 0 || seat >= booked[row].length)
            System.out.println("Seat (" + row + "," + seat + ") does not exist");
        else if (booked[row][seat])
            System.out.println("Seat (" + row + "," + seat + ") already booked");
        else {
            booked[row][seat] = true;
            System.out.println("Booked seat (" + row + "," + seat + ")");
        }
    }

    void showChart() {
        System.out.println(title + " @ " + theaterName + "  (O = free, X = booked)");
        for (int i = 0; i < booked.length; i++) {
            System.out.print("Row " + i + ": ");
            for (int j = 0; j < booked[i].length; j++) System.out.print(booked[i][j] ? "X " : "O ");
            System.out.println();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Movie m = new Movie("Avengers", "Star Cineplex", new int[]{3, 5, 4});
        for (int k = 0; k < 4; k++) {
            System.out.print("Row and seat: ");
            m.book(sc.nextInt(), sc.nextInt());
        }
        m.showChart();
    }
}

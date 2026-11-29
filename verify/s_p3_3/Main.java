import java.util.Scanner;

class Movie {
    String title, theaterName;
    int[][] seats;          // 0 = free, 1 = booked

    Movie(String title, String theaterName, int[][] seats) {
        this.title = title;
        this.theaterName = theaterName;
        this.seats = seats;
    }

    void bookSeat(int row, int seat) {
        if (row < 0 || row >= seats.length || seat < 0 || seat >= seats[row].length) {
            System.out.println("Invalid seat");
        } else if (seats[row][seat] == 1) {
            System.out.println("Seat already booked");
        } else {
            seats[row][seat] = 1;
            System.out.println("Seat " + row + "-" + seat + " booked for " + title);
        }
    }

    void showSeats() {
        System.out.println(title + " at " + theaterName);
        for (int[] row : seats) {
            for (int s : row) System.out.print(s + " ");
            System.out.println();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[][] seats = { new int[4], new int[6], new int[3] };
        Movie m = new Movie("Avengers", "Blockbuster", seats);
        System.out.print("How many bookings? ");
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.print("Row and seat: ");
            m.bookSeat(sc.nextInt(), sc.nextInt());
        }
        m.showSeats();
    }
}

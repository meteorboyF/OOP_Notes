class Classroom {
    final String building;
    String roomNo;
    boolean[][] seats;
    static int totalBooked = 0;

    static {
        System.out.println("Seat Planner Started");
    }

    {
        building = "UIU Main";
    }

    Classroom() {
        roomNo = "000";
        seats = new boolean[2][2];
    }

    Classroom(String roomNo, int[] rowSizes) {
        this.roomNo = roomNo;
        seats = new boolean[rowSizes.length][];
        for (int i = 0; i < rowSizes.length; i++) {
            seats[i] = new boolean[rowSizes[i]];
        }
    }

    boolean valid(int r, int c) {
        return r >= 0 && r < seats.length && c >= 0 && c < seats[r].length;
    }

    boolean bookSeat(int r, int c) {
        if (!valid(r, c)) {
            System.out.println(roomNo + ": seat (" + r + "," + c + ") does not exist");
            return false;
        }
        if (seats[r][c]) {
            System.out.println(roomNo + ": seat (" + r + "," + c + ") already taken");
            return false;
        }
        seats[r][c] = true;
        totalBooked++;
        System.out.println(roomNo + ": booked (" + r + "," + c + ")");
        return true;
    }

    void cancelSeat(int r, int c) {
        if (valid(r, c) && seats[r][c]) {
            seats[r][c] = false;
            totalBooked--;
            System.out.println(roomNo + ": cancelled (" + r + "," + c + ")");
        } else {
            System.out.println(roomNo + ": nothing to cancel at (" + r + "," + c + ")");
        }
    }

    int freeSeats() {
        int free = 0;
        for (int i = 0; i < seats.length; i++)
            for (int j = 0; j < seats[i].length; j++)
                if (!seats[i][j]) free++;
        return free;
    }

    void display() {
        System.out.println(building + " room " + roomNo + " (" + freeSeats() + " free)");
        for (int i = 0; i < seats.length; i++) {
            for (int j = 0; j < seats[i].length; j++)
                System.out.print(seats[i][j] ? "[X]" : "[ ]");
            System.out.println();
        }
    }

    void moveStudent(Classroom to, int r1, int c1, int r2, int c2) {
        if (!valid(r1, c1) || !seats[r1][c1]) {
            System.out.println("No student at (" + r1 + "," + c1 + ") in " + roomNo);
            return;
        }
        if (to.bookSeat(r2, c2)) cancelSeat(r1, c1);
    }
}

public class SeatPlan {
    public static void main(String[] args) {
        Classroom a = new Classroom("327", new int[]{3, 4, 2});
        Classroom b = new Classroom();

        a.bookSeat(0, 1);
        a.bookSeat(1, 3);
        a.bookSeat(2, 2);      // row 2 has only 2 seats
        a.bookSeat(0, 1);      // already taken
        a.display();

        a.moveStudent(b, 1, 3, 0, 0);
        a.display();
        b.display();

        a.cancelSeat(2, 0);
        System.out.println("Total booked: " + Classroom.totalBooked);
    }
}

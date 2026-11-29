import java.util.Scanner;

class Hostel {
    boolean[][] occupied;

    static {
        System.out.println("Hostel Management System Ready");
    }

    Hostel(int[] roomsPerFloor) {
        occupied = new boolean[roomsPerFloor.length][];
        for (int i = 0; i < roomsPerFloor.length; i++) occupied[i] = new boolean[roomsPerFloor[i]];
    }

    boolean valid(int f, int r) {
        return f >= 0 && f < occupied.length && r >= 0 && r < occupied[f].length;
    }

    void allocateRoom(int f, int r) {
        if (!valid(f, r)) System.out.println("Room " + f + "-" + r + " does not exist");
        else if (occupied[f][r]) System.out.println("Room " + f + "-" + r + " is occupied");
        else { occupied[f][r] = true; System.out.println("Allocated " + f + "-" + r); }
    }

    void vacateRoom(int f, int r) {
        if (!valid(f, r) || !occupied[f][r]) System.out.println("Room " + f + "-" + r + " is not occupied");
        else { occupied[f][r] = false; System.out.println("Vacated " + f + "-" + r); }
    }

    void displayRooms() {
        for (int i = 0; i < occupied.length; i++) {
            System.out.print("Floor " + i + ": ");
            for (boolean b : occupied[i]) System.out.print(b ? "X " : "_ ");
            System.out.println();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Hostel h = new Hostel(new int[]{3, 2, 4});
        while (true) {
            System.out.print("A/V floor room, or Q: ");
            char c = sc.next().charAt(0);
            if (c == 'Q') break;
            int f = sc.nextInt(), r = sc.nextInt();
            if (c == 'A') h.allocateRoom(f, r);
            else h.vacateRoom(f, r);
        }
        h.displayRooms();
    }
}

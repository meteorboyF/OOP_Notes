import java.util.Scanner;

class Hotel {
    int[][] rooms;

    Hotel(int floors, int perFloor) {
        rooms = new int[floors][perFloor];
    }

    void bookRoom(int floor, int roomNo) {
        if (floor < 0 || floor >= rooms.length || roomNo < 0 || roomNo >= rooms[floor].length)
            System.out.println("Invalid room");
        else if (rooms[floor][roomNo] == 1)
            System.out.println("Room " + floor + "-" + roomNo + " already booked");
        else {
            rooms[floor][roomNo] = 1;
            System.out.println("Room " + floor + "-" + roomNo + " booked");
        }
    }

    int checkAvailability() {
        int free = 0;
        for (int[] f : rooms) for (int r : f) if (r == 0) free++;
        return free;
    }

    void show() {
        for (int i = 0; i < rooms.length; i++) {
            System.out.print("Floor " + i + ": ");
            for (int r : rooms[i]) System.out.print(r + " ");
            System.out.println();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Hotel h = new Hotel(3, 4);
        for (int k = 0; k < 4; k++) {
            System.out.print("Floor and room: ");
            h.bookRoom(sc.nextInt(), sc.nextInt());
        }
        h.show();
        System.out.println("Available rooms: " + h.checkAvailability());
    }
}

import java.util.Scanner;

class Hotel {
    int[][] rooms;

    Hotel(int floors, int roomsPerFloor) {
        rooms = new int[floors][roomsPerFloor];
        for (int i = 0; i < floors; i++)
            for (int j = 0; j < roomsPerFloor; j++)
                rooms[i][j] = 0;
    }

    boolean checkAvailability(int floor, int room) {
        return rooms[floor][room] == 0;
    }

    void bookRoom(int floor, int room) {
        if (floor < 0 || floor >= rooms.length || room < 0 || room >= rooms[0].length) {
            System.out.println("Invalid room");
        } else if (!checkAvailability(floor, room)) {
            System.out.println("Room " + floor + "-" + room + " is already booked");
        } else {
            rooms[floor][room] = 1;
            System.out.println("Room " + floor + "-" + room + " booked");
        }
    }

    void showRooms() {
        for (int i = 0; i < rooms.length; i++) {
            System.out.print("Floor " + i + ": ");
            for (int j = 0; j < rooms[i].length; j++) System.out.print(rooms[i][j] + " ");
            System.out.println();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Hotel h = new Hotel(3, 5);
        while (true) {
            System.out.print("Floor and room (-1 -1 to stop): ");
            int f = sc.nextInt(), r = sc.nextInt();
            if (f == -1) break;
            h.bookRoom(f, r);
        }
        h.showRooms();
    }
}

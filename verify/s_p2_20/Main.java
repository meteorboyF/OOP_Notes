class Hostel {
    String[][] rooms;

    static {
        System.out.println("Welcome to ABC Hostel");
    }

    Hostel(int[] roomsPerFloor) {
        rooms = new String[roomsPerFloor.length][];
        for (int i = 0; i < roomsPerFloor.length; i++) rooms[i] = new String[roomsPerFloor[i]];
    }

    void allocateRoom(int floor, int room, String student) {
        if (floor >= rooms.length || room >= rooms[floor].length) System.out.println("No room " + floor + "-" + room);
        else if (rooms[floor][room] != null) System.out.println("Room " + floor + "-" + room + " taken by " + rooms[floor][room]);
        else {
            rooms[floor][room] = student;
            System.out.println(student + " -> room " + floor + "-" + room);
        }
    }

    void displayRooms() {
        for (int i = 0; i < rooms.length; i++) {
            System.out.print("Floor " + i + ": ");
            for (String s : rooms[i]) System.out.print((s == null ? "[free]" : "[" + s + "]") + " ");
            System.out.println();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Hostel h = new Hostel(new int[]{2, 3, 1});
        h.allocateRoom(0, 1, "Asif");
        h.allocateRoom(1, 2, "Bijoy");
        h.allocateRoom(0, 1, "Chayan");
        h.allocateRoom(2, 1, "Dipu");
        h.displayRooms();
    }
}

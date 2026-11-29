class ParkingLot {
    int lotNumber;
    boolean isOccupied;
    static int totalCars = 0;

    ParkingLot(int lotNumber) {
        this.lotNumber = lotNumber;
    }

    void park() {
        isOccupied = true;
        totalCars++;
    }
}

public class Main {
    public static void main(String[] args) {
        ParkingLot[] lots = new ParkingLot[8];
        for (int i = 0; i < lots.length; i++) lots[i] = new ParkingLot(i + 1);

        for (int car = 1; car <= 5; car++) {
            int idx;
            do {
                idx = (int) (Math.random() * lots.length);
            } while (lots[idx].isOccupied);
            lots[idx].park();
            System.out.println("Car " + car + " -> lot " + lots[idx].lotNumber);
        }
        System.out.println("Cars parked: " + ParkingLot.totalCars);
        System.out.print("Free lots: ");
        for (ParkingLot l : lots) if (!l.isOccupied) System.out.print(l.lotNumber + " ");
        System.out.println();
    }
}

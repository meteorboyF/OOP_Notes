import java.util.Scanner;

class ParkingLot {
    int lotNumber;
    boolean isOccupied;
    static int totalCars = 0;

    ParkingLot(int lotNumber) {
        this.lotNumber = lotNumber;
    }

    void parkCar() {
        if (isOccupied) System.out.println("Lot " + lotNumber + " is occupied");
        else { isOccupied = true; totalCars++; System.out.println("Parked at lot " + lotNumber); }
    }

    void removeCar() {
        if (!isOccupied) System.out.println("Lot " + lotNumber + " is already empty");
        else { isOccupied = false; totalCars--; System.out.println("Removed car from lot " + lotNumber); }
    }
}

public class Main {
    public static void main(String[] args) {
        ParkingLot[] lots = new ParkingLot[10];
        for (int i = 0; i < 10; i++) lots[i] = new ParkingLot(i + 1);

        for (int k = 0; k < 4; k++) {                 // random cars arrive
            int idx = (int) (Math.random() * 10);
            if (!lots[idx].isOccupied) lots[idx].parkCar();
        }

        Scanner sc = new Scanner(System.in);
        while (true) {
            System.out.print("P lot / R lot / Q: ");
            char c = sc.next().charAt(0);
            if (c == 'Q') break;
            int n = sc.nextInt();
            if (c == 'P') lots[n - 1].parkCar();
            else lots[n - 1].removeCar();
        }
        System.out.print("Available: ");
        for (ParkingLot l : lots) if (!l.isOccupied) System.out.print(l.lotNumber + " ");
        System.out.println("\nTotal cars parked: " + ParkingLot.totalCars);
    }
}

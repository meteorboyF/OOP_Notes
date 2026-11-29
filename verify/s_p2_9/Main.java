import java.util.Scanner;

class Flight {
    String flightNumber, destination;
    int availableSeats;
    static int totalFlights = 0;

    Flight(String flightNumber, String destination, int availableSeats) {
        this.flightNumber = flightNumber;
        this.destination = destination;
        this.availableSeats = availableSeats;
        totalFlights++;
    }

    void book(int n) {
        if (availableSeats == 0) System.out.println(flightNumber + ": Flight Full");
        else if (n > availableSeats) System.out.println(flightNumber + ": only " + availableSeats + " seat(s) left");
        else {
            availableSeats -= n;
            System.out.println(flightNumber + " to " + destination + ": booked " + n + ", " + availableSeats + " left");
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Flight[] flights = { new Flight("BG101", "Chattogram", 3), new Flight("BS202", "Sylhet", 1) };
        for (int k = 0; k < 4; k++) {
            System.out.print("Flight and tickets: ");
            String no = sc.next();
            int n = sc.nextInt();
            boolean found = false;
            for (Flight f : flights) {
                if (f.flightNumber.equals(no)) { f.book(n); found = true; }
            }
            if (!found) System.out.println(no + ": no such flight");
        }
        System.out.println("Total flights: " + Flight.totalFlights);
    }
}

class Transport {
    static int bookingNo = 0;
    static double totalFares = 0;

    static int computeDistance(String from, String to) {
        String key = from + "-" + to;
        if (key.equals("CityA-CityB") || key.equals("CityB-CityA")) return 100;
        if (key.equals("CityA-CityC") || key.equals("CityC-CityA")) return 250;
        if (key.equals("CityB-CityC") || key.equals("CityC-CityB")) return 180;
        return -1;
    }
    String bookTicket(String from, String to) { return "Ticket from " + from + " to " + to; }

    String book(String kind, String from, String to, double perKm, double extra, String seatPrefix) {
        int d = computeDistance(from, to);
        if (d < 0) return kind + ": unknown route " + from + " -> " + to;
        double fare = d * perKm + extra;
        totalFares += fare;
        bookingNo++;
        return String.format("%s %s->%s %d km, seat %s%03d, fare %.2f", kind, from, to, d, seatPrefix, bookingNo, fare);
    }
}
class Bus extends Transport {
    @Override String bookTicket(String from, String to) { return book("Bus", from, to, 1.0, 0, "B"); }
}
class Train extends Transport {
    @Override String bookTicket(String from, String to) { return book("Train", from, to, 0.5, 0, "T"); }
}
class Flight extends Transport {
    @Override String bookTicket(String from, String to) { return book("Flight", from, to, 3.0, 500, "F"); }
}

public class Main {
    public static void main(String[] args) {
        Transport[] options = { new Bus(), new Train(), new Flight() };
        String[][] routes = { {"CityA", "CityB"}, {"CityB", "CityC"}, {"CityA", "Mars"} };
        for (String[] r : routes)
            for (Transport t : options)
                System.out.println(t.bookTicket(r[0], r[1]));
        System.out.printf("Total fares collected: %.2f%n", Transport.totalFares);
    }
}

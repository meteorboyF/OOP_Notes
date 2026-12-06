class Workshop {
    void repair() { System.out.println("General vehicle repair in progress..."); }
}
class CarWorkshop extends Workshop {
    @Override void repair() { System.out.println("Car repair started..."); }
    void repair(String partName) { System.out.println("Repairing " + partName + " in car..."); }
    void repair(String partName, int cost) {
        if (cost < 0) System.out.println("Invalid cost for " + partName);
        else System.out.println("Repairing " + partName + " in car with cost " + cost);
    }
    int estimateCost(String[] parts, int[] costs) {
        int total = 0;
        for (int i = 0; i < parts.length; i++) {
            System.out.println("  " + parts[i] + ": " + costs[i]);
            total += costs[i];
        }
        return total;
    }
}
class BikeWorkshop extends Workshop {
    @Override void repair() { System.out.println("Bike repair started..."); }
    void repair(String partName, boolean urgent) {
        System.out.println((urgent ? "URGENT: " : "") + "Repairing " + partName + " in bike...");
    }
}

public class Main {
    static void performWorkshop(Workshop[] workshops) {
        for (Workshop w : workshops) w.repair();
    }
    public static void main(String[] args) {
        Workshop[] shops = { new CarWorkshop(), new BikeWorkshop(), new Workshop() };
        performWorkshop(shops);

        CarWorkshop car = (CarWorkshop) shops[0];
        car.repair("brake pads");
        car.repair("gearbox", 12000);
        car.repair("mirror", -50);
        System.out.println("Estimate: " + car.estimateCost(new String[]{"oil", "filter", "tyre"}, new int[]{2500, 800, 6000}));

        ((BikeWorkshop) shops[1]).repair("chain", true);
    }
}

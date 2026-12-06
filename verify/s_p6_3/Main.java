class Vehicle {
    private String plate;
    private double baseRate;

    Vehicle(String plate, double baseRate) {
        this.plate = plate;
        setBaseRate(baseRate);
    }
    public String getPlate() { return plate; }
    public double getBaseRate() { return baseRate; }
    public void setBaseRate(double r) { if (r >= 0) baseRate = r; }
    public double quote(int days) {
        if (days <= 0) return 0;
        return days * baseRate;
    }
    public String type() { return "Vehicle"; }
}

class Car extends Vehicle {
    Car(String plate, double rate) { super(plate, rate); }
    @Override
    public double quote(int days) {
        return days >= 7 ? 0.9 * super.quote(days) : super.quote(days);
    }
    @Override public String type() { return "Car"; }
}

class Bike extends Vehicle {
    Bike(String plate, double rate) { super(plate, rate); }
    @Override public double quote(int days) { return 0.85 * super.quote(days); }
    @Override public String type() { return "Bike"; }
}

class Truck extends Vehicle {
    Truck(String plate, double rate) { super(plate, rate); }
    @Override
    public double quote(int days) {
        if (days <= 0) return 0;
        return super.quote(days) + 500;
    }
    @Override public String type() { return "Truck"; }
}

public class Main {
    public static void main(String[] args) {
        Vehicle[] fleet = { new Car("DHA-1234", 3000), new Bike("DHA-55", 800), new Truck("CTG-900", 5000) };
        int[] plans = {3, 7, 0};
        for (int days : plans) {
            System.out.println("For " + days + " day(s):");
            for (Vehicle v : fleet)
                System.out.printf("  %-5s %-9s %.2f%n", v.type(), v.getPlate(), v.quote(days));
        }
    }
}

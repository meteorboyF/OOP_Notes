class Vehicle {
    String brand;
    int year;
    Vehicle(String brand, int year) {
        this.brand = brand;
        this.year = year;
        System.out.println("Vehicle constructor");
    }
    void info() { System.out.println(brand + " (" + year + ")"); }
}

class Car extends Vehicle {
    int seats;
    Car(String brand, int year, int seats) {
        super(brand, year);                 // must be the first line
        this.seats = seats;
        System.out.println("Car constructor");
    }
    void honk() { System.out.println(brand + " goes beep beep"); }
}

class ElectricCar extends Car {
    int batteryKwh;
    ElectricCar(String brand, int year, int seats, int batteryKwh) {
        super(brand, year, seats);
        this.batteryKwh = batteryKwh;
        System.out.println("ElectricCar constructor");
    }
    void charge() { System.out.println("Charging " + batteryKwh + " kWh battery"); }
}

public class Main {
    public static void main(String[] args) {
        ElectricCar e = new ElectricCar("Tesla", 2024, 5, 75);
        e.info();            // from Vehicle
        e.honk();            // from Car
        e.charge();          // its own
        System.out.println("Seats: " + e.seats);

        Vehicle v = new Vehicle("Bajaj", 2019);
        v.info();
        // v.honk();         // ERROR: cannot find symbol (Vehicle has no honk)
    }
}

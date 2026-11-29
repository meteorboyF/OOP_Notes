class Car {
    String model;
    static int totalCars = 0;

    Car(String model) {
        this.model = model;
        totalCars++;
    }
}

public class Main {
    public static void main(String[] args) {
        new Car("Axio");
        new Car("Premio");
        Car c3 = new Car("Allion");
        System.out.println("Total cars: " + Car.totalCars);
        System.out.println("Last model: " + c3.model);
    }
}

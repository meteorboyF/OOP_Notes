class Car {
    static int count = 0;
    String model;
    Car(String model) {
        this.model = model;
        count++;
    }
}
public class Main {
    public static void main(String[] args) {
        Car a = new Car("Axio");
        Car b = new Car("Premio");
        Car c = a;
        c.model = "Allion";
        System.out.println(Car.count);
        System.out.println(a.model + " " + b.model + " " + c.model);
        System.out.println(c.count);
    }
}

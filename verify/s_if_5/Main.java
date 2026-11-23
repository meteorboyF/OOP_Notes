interface Vehicle {
    void start();
    default void service() {
        System.out.println("Service required");
    }
}
class Car implements Vehicle {
    public void start() { System.out.println("Car engine started"); }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Car();
        c.start();
        c.service();
    }
}

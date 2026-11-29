class Car {
    String name;
    String color;
    String model;

    public Car(String name) {      // generated with Alt+Insert
        this.name = name;
    }
    Car(String name, String color, String model) {
        this.name = name;          // this.name = attribute, name = parameter
        this.color = color;
        this.model = model;
    }
    Car(String name, String color) {
        this.name = name;
        this.color = color;
    }
    Car() {                        // default constructor with no parameter
    }
    void Print() {
        System.out.println("Name: " + name + ", Color: " + color + ", Model: " + model);
    }
}
public class Code3 {
    public static void main(String[] args) {
        Car c1 = new Car("Corolla", "Silver", "XYZ");
        c1.Print();
        double d = 3.556;
        System.out.printf("d = %.2f \n", d);   // 2 decimal places
        Car c2 = new Car("Allion", "Black");
        c2.Print();
        Car c3 = new Car();
        c3.Print();
    }
}

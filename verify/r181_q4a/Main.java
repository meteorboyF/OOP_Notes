abstract class Pet {
    int bodyTemperature;
    public Pet(int bodyTemperature) {
        this.bodyTemperature = bodyTemperature;
    }
    abstract void make_noise();
    boolean is_heated() {
        return (bodyTemperature >= 80);
    }
    final void sleep() {
        System.out.println("Pet sleeping");
    }
}
class Cat extends Pet {
    Cat(int bodyTemperature) { super(bodyTemperature); }
    void make_noise() { System.out.println("Meow"); }
    @Override
    boolean is_heated() { return bodyTemperature >= 50; }
}
class Dog extends Pet {
    Dog(int bodyTemperature) { super(bodyTemperature); }
    void make_noise() { System.out.println("Ghew"); }
}
public class Main {
    public static void main(String[] args) {
        Pet[] pets = new Pet[2];
        pets[0] = new Cat(50);
        pets[1] = new Dog(60);
        for (Pet p : pets) {
            p.make_noise();
            System.out.println("Warm: " + p.is_heated());
            p.sleep();
        }
    }
}


class Animal {
    void eat() { System.out.println("Animal eats"); }
    void sleep() { System.out.println("Animal sleeps"); }
}
class Bird extends Animal {
    void fly() { System.out.println("Bird flies"); }
}
class Horse extends Animal {
    void sleep() { System.out.println("Horse sleeps standing"); }
}
public class TestPolymorphism {
    public static void main(String[] args) {
        Animal a = new Bird();
        a.sleep();
        Animal h = new Horse();
        h.sleep();
        if (a instanceof Bird)
            ((Bird) a).fly();
        System.out.println(h instanceof Bird);
    }
}

abstract class Animal {
    abstract String sound();
    abstract String habitat();
}
interface Pet {
    void play();
}
class Dog extends Animal implements Pet {
    String sound() { return "Woof"; }
    String habitat() { return "Home"; }
    public void play() { System.out.println("  Dog fetches the ball"); }
}
class Cat extends Animal implements Pet {
    String sound() { return "Meow"; }
    String habitat() { return "Home"; }
    public void play() { System.out.println("  Cat chases a laser"); }
}
class Lion extends Animal {
    String sound() { return "Roar"; }
    String habitat() { return "Savanna"; }
}

public class Main {
    public static void main(String[] args) {
        Animal[] zoo = { new Dog(), new Lion(), new Cat() };
        for (Animal a : zoo) {
            System.out.println(a.getClass().getSimpleName() + " says " + a.sound() + ", lives in " + a.habitat());
            if (a instanceof Pet) ((Pet) a).play();
        }
    }
}

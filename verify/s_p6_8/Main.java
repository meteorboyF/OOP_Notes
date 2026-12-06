class Animal { String makeSound() { return "Some sound"; } }
class Dog extends Animal { @Override String makeSound() { return "Woof"; } }
class Cat extends Animal { @Override String makeSound() { return "Meow"; } }
class Cow extends Animal { @Override String makeSound() { return "Moo"; } }

public class Main {
    static void chorus(Animal[] animals) {
        StringBuilder sb = new StringBuilder("Chorus:");
        for (Animal a : animals) sb.append(" ").append(a.makeSound());
        System.out.println(sb);
    }

    public static void main(String[] args) {
        Animal[] animals = { new Dog(), new Cat(), new Cow(), new Dog(), new Animal() };
        for (Animal a : animals)
            System.out.println(a.getClass().getSimpleName() + ": " + a.makeSound());
        chorus(animals);
    }
}

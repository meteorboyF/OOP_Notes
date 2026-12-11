class Animal {
    void makeSound() { System.out.println("Generic animal sound"); }
}
class Dog extends Animal {
    @Override
    void makeSound() { System.out.println("Bark!"); }
    void fetch() { System.out.println("Dog is fetching the ball"); }
}
class Cat extends Animal {
    @Override
    void makeSound() { System.out.println("Meow!"); }
}

public class SafeCastTest {
    static void processAnimal(Animal a) {
        a.makeSound();
        if (a instanceof Dog) {
            Dog d = (Dog) a;     // guaranteed safe: checked first
            d.fetch();
        }
    }

    public static void main(String[] args) {
        Animal[] zoo = { new Dog(), new Cat() };

        for (Animal animal : zoo) {
            processAnimal(animal);
            System.out.println("---");
        }
    }
}

class Animal {
    void eat() {
        System.out.println("Animal is eating");
    }

    void makeSound() {
        System.out.println("Generic animal sound");
    }
}

class Dog extends Animal {
    @Override
    void makeSound() {
        System.out.println("Bark!");
    }

    void fetch() {
        System.out.println("Dog is fetching the ball");
    }
}

class Cat extends Animal {
    @Override
    void makeSound() {
        System.out.println("Meow!");
    }
}

public class UpcastDemo {
    // Use Case: Single method handles ANY Animal subtype!
    static void checkup(Animal a) {
        a.eat();          // Calls inherited method
        a.makeSound();    // Runtime polymorphism: runs Dog's or Cat's overridden version!
        // a.fetch();     // COMPILE ERROR: Animal reference doesn't know about fetch()
    }

    public static void main(String[] args) {
        // 1. Explicit variable upcasting (implicit - no cast needed)
        Animal myPet = new Dog();
        myPet.makeSound();               // Prints "Bark!" (actual object is Dog)

        // 2. Real-world use case: Heterogeneous collections/arrays
        Animal[] shelter = { new Dog(), new Cat() };
        for (Animal a : shelter) {
            checkup(a);                  // Upcasts automatically when passed to checkup(Animal)
        }
    }
}

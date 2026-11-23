class Animal {
    String name;
    int age;
    Animal(String name, int age) {
        this.name = name;
        this.age = age;
    }
    void makeSound() {
        System.out.println("Animal makes a sound");
    }
    String getInfo() {
        return "Name: " + name + ", Age: " + age;
    }
}
class Dog extends Animal {
    Dog(String name, int age) {
        super(name, age);
    }
    @Override
    void makeSound() {
        System.out.println(name + " barks");
    }
    void showDetails() {
        System.out.println(super.getInfo());
        System.out.println("This is a dog.");
    }
}
public class Main {
    public static void main(String[] args) {
        Dog d = new Dog("Buddy", 3);
        d.makeSound();
        d.showDetails();
    }
}

class Animal {
    void eat() {
        System.out.println("Animal is eating");
    }
}
class Cat extends Animal {
    void meow() {
        System.out.println("Meow!");
    }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Cat();        // upcast (implicit)
        a.eat();
        // a.meow();                 // compile error: Animal has no meow()
        if (a instanceof Cat) {
            Cat c = (Cat) a;         // downcast (explicit)
            c.meow();
        }
    }
}

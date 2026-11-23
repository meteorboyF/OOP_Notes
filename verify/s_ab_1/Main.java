abstract class Animal {
    abstract void sound();
}
class Dog extends Animal {
    void sound() { System.out.println("Woof"); }
}
class Cat extends Animal {
    void sound() { System.out.println("Meow"); }
}
public class Main {
    public static void main(String[] args) {
        new Dog().sound();
        new Cat().sound();
    }
}

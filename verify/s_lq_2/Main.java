class Animal {
    String name = "animal";
    void sound() { System.out.println("..."); }
    void intro() { System.out.print("I am an " + name + ": "); sound(); }
}
class Dog extends Animal {
    void sound() { System.out.println("Woof"); }
    void fetch() { System.out.println("Fetching"); }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.sound();
        a.intro();
        ((Dog) a).fetch();
        Animal b = new Animal();
        b.intro();
    }
}

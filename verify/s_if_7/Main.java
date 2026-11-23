interface Animal {
    void eat();
}
interface Pet extends Animal {
    void play();
}
class Dog implements Pet {
    public void eat() { System.out.println("Dog eats kibble"); }
    public void play() { System.out.println("Dog plays fetch"); }
}
public class Main {
    public static void main(String[] args) {
        Pet p = new Dog();
        p.eat();
        p.play();
        Animal a = p;
        a.eat();
    }
}

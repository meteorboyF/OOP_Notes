abstract class Animal {
    abstract void eat();
}
class Lion extends Animal {
    void eat() { System.out.println("Lion eats meat"); }
}
class Elephant extends Animal {
    void eat() { System.out.println("Elephant eats plants"); }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Lion();
        a.eat();
        a = new Elephant();
        a.eat();
    }
}

class Animal {
    String name() { return "animal"; }
    void meet(Animal a) { System.out.println(name() + " meets animal"); }
}
class Dog extends Animal {
    String name() { return "dog"; }
    void meet(Animal a) { System.out.println(name() + " sniffs " + a.name()); }
    void meet(Dog d) { System.out.println(name() + " plays with dog"); }
}
public class Main {
    public static void main(String[] args) {
        Animal x = new Dog();
        Dog d = new Dog();
        x.meet(d);
        d.meet(d);
        d.meet(x);
    }
}

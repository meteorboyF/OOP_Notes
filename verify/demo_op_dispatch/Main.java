class Animal {
    String name;
    Animal(String name) { this.name = name; }
    void show() { System.out.println("Animal show"); }
    void describe() {
        System.out.print("I am " + name + ": ");
        show();
    }
}
class Dino extends Animal {
    Dino(String name) { super(name); }
    void show() { System.out.println("Dino show"); }
}
class TRex extends Dino {
    TRex() { super("TRex"); }
    void show() {
        super.show();
        System.out.println("TRex show");
    }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Animal("Rat");
        Dino d = new TRex();
        a.show();
        d.show();
        a = d;
        a.show();
        a.describe();
    }
}

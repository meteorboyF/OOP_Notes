class Animal {
    String name;
    Animal(String name) { this.name = name; }
    void sound() { System.out.println(name + " makes a sound"); }
    void feed() { System.out.println(name + " eats its usual food"); }
    void feed(String food) { System.out.println(name + " eats " + food); }
    void feed(String food, int grams) { System.out.println(name + " eats " + grams + " g of " + food); }
}
class Lion extends Animal {
    Lion(String n) { super(n); }
    @Override void sound() { System.out.println(name + " roars"); }
}
class Elephant extends Animal {
    Elephant(String n) { super(n); }
    @Override void sound() { System.out.println(name + " trumpets"); }
}
class Parrot extends Animal {
    Parrot(String n) { super(n); }
    @Override void sound() { System.out.println(name + " squawks"); }
    void talk(String words) { System.out.println(name + " says \"" + words + "\""); }
}

public class Main {
    static int countLions(Animal[] zoo) {
        int c = 0;
        for (Animal a : zoo) if (a instanceof Lion) c++;
        return c;
    }

    public static void main(String[] args) {
        Animal[] zoo = { new Lion("Simba"), new Elephant("Dumbo"), new Parrot("Mithu"), new Lion("Nala"), new Animal("Mystery") };
        for (Animal a : zoo) a.sound();

        zoo[0].feed("meat", 5000);
        zoo[1].feed("bananas");
        zoo[2].feed();

        System.out.println("Lions: " + countLions(zoo));
        for (Animal a : zoo)
            if (a instanceof Parrot) ((Parrot) a).talk("Lab mid e A+!");
    }
}

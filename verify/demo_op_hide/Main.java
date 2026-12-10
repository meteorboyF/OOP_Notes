class Animal {
    String name = "Animal";
    String getName() { return name; }
    String kind() { return "animal"; }
    static String tag() { return "A"; }
}
class Cat extends Animal {
    String name = "Cat";
    String kind() { return "cat"; }
    static String tag() { return "C"; }
}
class Dog extends Animal {
    Dog() { name = "Dog"; }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Cat();
        Cat c = (Cat) a;
        System.out.println(a.name + " " + c.name);
        System.out.println(a.getName() + " " + a.kind());
        System.out.println(a.tag() + " " + c.tag());
        Animal d = new Dog();
        System.out.println(d.name + " " + d.getName());
    }
}

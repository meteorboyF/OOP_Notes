class Animal { }
class Dog extends Animal { }
class Vet {
    void treat(Animal a) { System.out.println("treating an animal"); }
    void treat(Dog d) { System.out.println("treating a dog"); }
}
public class Main {
    public static void main(String[] args) {
        Vet v = new Vet();
        Animal a = new Dog();
        Dog d = new Dog();
        v.treat(a);
        v.treat(d);
        v.treat((Dog) a);
        v.treat(new Animal());
    }
}

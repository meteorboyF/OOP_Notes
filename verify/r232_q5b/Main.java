abstract class Animal {}
class Baby extends Animal {
    public double age;
}
class Cat extends Animal {
    public void sleep(int time) {
        System.out.println("Sleeping");
    }
}
class Dog extends Animal {}
public class Main {
    public void speak(Animal target) {
        if (target instanceof Baby) {
            System.out.println("WAAHHH");
        } else if (target instanceof Cat) {
            System.out.println("Meow");
        } else {
            System.out.println("Grrrrr");
        }
    }
    public static void main(String[] args) {
        Main m = new Main();
        m.speak(new Baby());
        m.speak(new Cat());
        m.speak(new Dog());
    }
}

class Dog {
    String name;
    Dog(String name) { this.name = name; }
}

public class SwapTrap {
    static void swap(Dog a, Dog b) {
        Dog temp = a;
        a = b;
        b = temp;
    }

    public static void main(String[] args) {
        Dog d1 = new Dog("Rex");
        Dog d2 = new Dog("Spot");

        swap(d1, d2);

        System.out.println("d1 = " + d1.name + ", d2 = " + d2.name);
    }
}

class Dog {
    String name;
    Dog(String name) { this.name = name; }
}

public class ReferencePass {
    static void mutate(Dog d) {
        d.name = "Max";             // follows the copied address -> changes the shared Dog
    }

    static void reassign(Dog d) {
        d = new Dog("Rocky");       // points the LOCAL d at a new Dog -> original unaffected
    }

    public static void main(String[] args) {
        Dog myDog = new Dog("Buddy");

        mutate(myDog);
        System.out.println("After mutate:   " + myDog.name);

        reassign(myDog);
        System.out.println("After reassign: " + myDog.name);
    }
}

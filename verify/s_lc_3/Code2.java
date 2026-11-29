class Animal {
    String name;
    int id;

    // Initialization block: runs every time an object is created
    {
        System.out.println("Welcome to Animal Kingdom");
        name = "Animal";
    }

    // Static block: runs only once, when the class is used for the first time
    static {
        System.out.println("Static Block");
    }

    void Print() {
        System.out.println("Name: " + name + ", ID: " + id);
    }
}
public class Code2 {
    public static void main(String[] args) {
        System.out.println("Inside Main");
        Animal a1 = new Animal();
        a1.Print();
        Animal a2 = new Animal();
        a2.Print();
        a2.name = "Cat";
        a2.id = 10;
        a2.Print();
    }
}

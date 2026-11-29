class Pet {
    String name;
    int age;
    Pet(String name, int age) {
        name = name;
        this.age = age;
    }
}
public class Main {
    public static void main(String[] args) {
        Pet p = new Pet("Tom", 3);
        System.out.println(p.name + " " + p.age);
    }
}

abstract class Animal {
    public abstract void makeSound();
}
public class Test {
    public static void main(String[] args) {
        Animal obj = new Animal() {
            @Override
            public void makeSound() {
                System.out.println("Chirp");
            }
        };
        obj.makeSound();
    }
}

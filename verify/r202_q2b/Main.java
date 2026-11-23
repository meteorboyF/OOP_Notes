class Bird {
    void fly() {
        System.out.println("Bird is flying");
    }
}
class Parrot extends Bird {
    void fly() {
        System.out.println("Parrot is flying");
    }
    void speak(String line) {
        System.out.print("Parrot is speaking: ");
        System.out.println(line);
    }
}
class Main {
    public static void main(String[] args) {
        Bird bird = new Parrot();
        bird.fly();
        // bird.speak("HELLO WORLD!")
    }
}

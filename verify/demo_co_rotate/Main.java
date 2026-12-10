class Wizard {
    String name;
    Wizard(String name) { this.name = name; }
}
public class Main {
    public static void main(String[] args) {
        Wizard w1 = new Wizard("Ana");
        Wizard w2 = new Wizard("Ben");
        Wizard w3 = new Wizard("Cal");
        new Wizard("Dot");
        w1 = w2;
        w2 = w3;
        w3 = w1;
        System.out.println(w1.name + " " + w2.name + " " + w3.name);
    }
}

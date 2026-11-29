class Voter {
    String name;
    int age;

    Voter(String name, int age) {
        this.name = name;
        this.age = age;
    }

    static boolean isEligible(int age) {
        return age >= 18;
    }
}

public class Main {
    public static void main(String[] args) {
        Voter[] voters = { new Voter("Rina", 22), new Voter("Tutul", 17), new Voter("Habib", 18) };
        for (Voter v : voters) {
            System.out.println(v.name + " (" + v.age + "): " + (Voter.isEligible(v.age) ? "Eligible" : "Not eligible"));
        }
    }
}

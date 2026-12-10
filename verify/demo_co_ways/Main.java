class Player {
    String name;
    Player(String name) {
        this.name = name;
        System.out.println("Player(" + name + ") created");
    }
    void greet() {
        System.out.println("Hi, I am " + name);
    }
}
public class Main {
    static void welcome(Player p) {
        System.out.println("Welcome, " + p.name);
    }
    public static void main(String[] args) {
        Player a = new Player("Ana");
        a.greet();
        new Player("Bob").greet();
        welcome(new Player("Cid"));
        System.out.println(new Player("Dev").name.length());
    }
}

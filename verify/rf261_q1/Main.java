interface FastMovable {
    void move();
}
interface SlowMovable {
    String move();
}
abstract class Character {
    String name;
    Character(String name) {
        this.name = name;
    }
    abstract void move();
}
class Player extends Character implements FastMovable {
    Player(String name) {
        super(name);
    }
    @Override
    public void move() {
        System.out.println(name + " moves");
    }
}
public class Main {
    public static void main(String[] args) {
        Player p1 = new Player("Bokul");
        Character p2 = new Player("Chameli");
        FastMovable p3 = new Player("Dahlia");
        p1.move();
        p2.move();
        p3.move();
    }
}

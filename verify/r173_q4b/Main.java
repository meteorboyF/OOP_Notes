interface Rules {
    int var = 10;
    void ruleOne();
    void ruleTwo();
}
interface Points {
    void addPoints();
}
class ClassRules implements Rules {
    public void ruleOne() {
        System.out.println("Class rule 1");
    }
    public void ruleTwo() {
        System.out.println("Class rule 2");
    }
    void show() {
        System.out.println("Class Rules");
    }
}
abstract class GameRules implements Rules {
    public void ruleOne() {
        System.out.println("Game rule 1");
        int v = var + 10;
    }
}
class Game extends ClassRules implements Points {
    int point = 0;
    public void addPoints() {
        point += 5;
    }
}
public class Main {
    public static void main(String[] args) {
        Rules cr = new ClassRules();
        System.out.println("Variable = " + Rules.var);
        ((ClassRules) cr).show();
        Game g1 = new Game();
        g1.addPoints();
        System.out.print(g1.point);
    }
}

interface Playable { void play(); }
interface Scorable { int getScore(); }

class Football implements Playable, Scorable {
    private int goals = 0;
    public void play() { goals++; System.out.println("Football: GOAL! (" + goals + ")"); }
    public int getScore() { return goals; }
}
class Cricket implements Playable, Scorable {
    private int runs = 0;
    private int ball = 0;
    public void play() {
        int[] pattern = {4, 1, 6, 0};
        int r = pattern[ball++ % pattern.length];
        runs += r;
        System.out.println("Cricket: " + r + " run(s)");
    }
    public int getScore() { return runs; }
}

public class Main {
    public static void main(String[] args) {
        Playable[] games = { new Football(), new Cricket() };
        for (int round = 0; round < 3; round++)
            for (Playable g : games) g.play();
        for (Playable g : games)
            System.out.println(g.getClass().getSimpleName() + " score: " + ((Scorable) g).getScore());
    }
}

import java.util.Arrays;

class LeakyGrades {
    private int[] scores;
    LeakyGrades(int[] scores) { this.scores = scores; }        // keeps the caller's array
    int[] getScores() { return scores; }                       // hands out the private array
}

class Grades {
    private int[] scores;
    Grades(int[] scores) { this.scores = scores.clone(); }     // defensive copy IN
    int[] getScores() { return scores.clone(); }               // defensive copy OUT
}

public class LeakDemo {
    public static void main(String[] args) {
        int[] initial = {85, 90};
        LeakyGrades bad = new LeakyGrades(initial);
        Grades good = new Grades(initial);

        initial[1] = 70;               // the caller edits its own array later

        int[] leaked = bad.getScores();
        leaked[0] = 0;                 // writes straight into bad's private array!

        int[] copy = good.getScores();
        copy[0] = 0;                   // changes only the copy

        System.out.println("Leaky: " + Arrays.toString(bad.getScores()));
        System.out.println("Safe:  " + Arrays.toString(good.getScores()));
    }
}

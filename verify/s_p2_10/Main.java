class Team {
    String name;
    int[] scores;

    Team(String name, int[] scores) {
        this.name = name;
        this.scores = scores;
    }

    double average() {
        int sum = 0;
        for (int s : scores) sum += s;
        return (double) sum / scores.length;
    }

    static Team findWinner(Team[] teams) {
        Team best = teams[0];
        for (Team t : teams) {
            if (t.average() > best.average()) best = t;
        }
        return best;
    }
}

public class Main {
    public static void main(String[] args) {
        Team[] teams = {
            new Team("Tigers", new int[]{3, 1, 2}),
            new Team("Eagles", new int[]{2, 4}),
            new Team("Sharks", new int[]{1, 0, 5, 2})
        };
        for (Team t : teams) System.out.printf("%s average %.2f%n", t.name, t.average());
        System.out.println("Winner: " + Team.findWinner(teams).name);
    }
}

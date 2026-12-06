class Player {
    private String name;
    private int age;
    Player(String name, int age) { this.name = name; setAge(age); }
    public String getName() { return name; }
    public int getAge() { return age; }
    public void setAge(int age) { if (age > 0) this.age = age; }
    public String stats() { return name + " (" + age + ")"; }
}

class CricketPlayer extends Player {
    private int runs, wickets;
    CricketPlayer(String n, int a, int runs, int wickets) { super(n, a); this.runs = runs; this.wickets = wickets; }
    public int getRuns() { return runs; }
    public void setRuns(int runs) { if (runs >= 0) this.runs = runs; }
    public void setWickets(int w) { if (w >= 0) wickets = w; }
    @Override public String stats() { return super.stats() + " runs " + runs + ", wickets " + wickets; }
}

class FootballPlayer extends Player {
    private int goals, assists;
    FootballPlayer(String n, int a, int goals, int assists) { super(n, a); this.goals = goals; this.assists = assists; }
    public int getGoals() { return goals; }
    public void setGoals(int g) { if (g >= 0) goals = g; }
    @Override public String stats() { return super.stats() + " goals " + goals + ", assists " + assists; }
}

public class Main {
    static void teamSummary(Player[] squad) {
        System.out.printf("%-10s | %s%n", "Type", "Stats");
        for (Player p : squad) System.out.printf("%-10s | %s%n", p.getClass().getSimpleName().replace("Player", ""), p.stats());
    }

    public static void main(String[] args) {
        Player[] squad = {
            new CricketPlayer("Shakib", 37, 7500, 300), new CricketPlayer("Mushfiq", 36, 7000, 0),
            new FootballPlayer("Jamal", 34, 12, 20), new FootballPlayer("Topu", 30, 5, 8)
        };
        CricketPlayer c = (CricketPlayer) squad[1];
        System.out.println("Before: " + c.stats());
        c.setRuns(7100);
        c.setWickets(-1);
        System.out.println("After:  " + c.stats());

        teamSummary(squad);

        int runs = 0, goals = 0;
        for (Player p : squad) {
            if (p instanceof CricketPlayer) {
                runs += ((CricketPlayer) p).getRuns();
                System.out.println(p.getName() + ": this player is a cricket specialist");
            } else if (p instanceof FootballPlayer) {
                goals += ((FootballPlayer) p).getGoals();
                System.out.println(p.getName() + ": this player is a football specialist");
            }
        }
        System.out.println("Total runs " + runs + ", total goals " + goals);
    }
}

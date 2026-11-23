class Fifa {
    private int noOfGoals;
    private String venue;
    public Fifa() {
        System.out.println("Who will be winner?");
    }
    public Fifa(int noOfGoals, String venue) {
        this();
        this.noOfGoals = noOfGoals;
        this.venue = venue;
    }
    public int getNoOfGoals() { return noOfGoals; }
    public String toString() {
        return "Fifa -> noofGoals: " + noOfGoals + ", venue:" + venue;
    }
}
class ArgentinaFans extends Fifa {
    private int havingWorldCups;
    public ArgentinaFans(int noOfGoals, String venue, int havingWorldCups) {
        super(noOfGoals, venue);
        this.havingWorldCups = havingWorldCups;
        System.out.println("Argentina will win");
    }
    public void incrementWorldCups() { havingWorldCups++; }
    public String toString() {
        return "ArgentinaFans -> [" + super.toString() + "], havingWorldCups:" + havingWorldCups;
    }
}
class BrazilFans extends Fifa {
    private int havingWorldCups;
    public BrazilFans(int noOfGoals, String venue, int havingWorldCups) {
        super(noOfGoals, venue);
        this.havingWorldCups = havingWorldCups;
        System.out.println("Brazil will win");
    }
    public void incrementWorldCups() { havingWorldCups++; }
    public String toString() {
        return "BrazilFans -> [" + super.toString() + "], havingWorldCups:" + havingWorldCups;
    }
}
public class Mid {
    public static void main(String[] args) {
        ArgentinaFans arg = new ArgentinaFans(10, "Qatar", 2);
        BrazilFans bra = new BrazilFans(7, "Qatar", 5);
        System.out.println(arg);
        System.out.println(bra);
        if (arg.getNoOfGoals() > bra.getNoOfGoals()) arg.incrementWorldCups();
        else bra.incrementWorldCups();
        System.out.println(arg);
        System.out.println(bra);
    }
}

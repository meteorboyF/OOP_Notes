class TeachingAssistant {
    private String name;
    private String id;
    public TeachingAssistant(String name, String id) {
        this.name = name;
        this.id = id;
    }
    public void printEarnings() {
        System.out.println("Name: " + name + ", ID: " + id);
    }
}
class Grader extends TeachingAssistant {
    private int count;
    private double payPerAssignment;
    public Grader(String name, String id, int count, double payPerAssignment) {
        super(name, id);
        this.count = count;
        this.payPerAssignment = payPerAssignment;
    }
    @Override
    public void printEarnings() {
        super.printEarnings();
        System.out.println("Grader earning: " + (count * payPerAssignment));
    }
}
class LabAssistant extends TeachingAssistant {
    private int hour;
    private double hourlyPay;
    public LabAssistant(String name, String id, int hour, double hourlyPay) {
        super(name, id);
        this.hour = hour;
        this.hourlyPay = hourlyPay;
    }
    @Override
    public void printEarnings() {
        super.printEarnings();
        System.out.println("Lab assistant earning: " + (hour * hourlyPay));
    }
}
public class Main {
    public static void main(String[] args) {
        TeachingAssistant[] tas = { new Grader("Rafi", "011201001", 40, 50), new LabAssistant("Mitu", "011201002", 12, 300) };
        for (TeachingAssistant t : tas) t.printEarnings();
    }
}

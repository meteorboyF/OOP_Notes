class Employee {
    private String name;
    protected double baseSalary;
    Employee(String name, double baseSalary) { this.name = name; this.baseSalary = baseSalary; }
    public String getName() { return name; }
    public double getBaseSalary() { return baseSalary; }
    public void setBaseSalary(double s) { if (s >= 0) baseSalary = s; }
    public void increaseSalary(double percent) { baseSalary += baseSalary * percent / 100; }
    public double bonus() { return 0; }
    public String displayCompensation() {
        return String.format("%s: base %.0f, bonus %.0f", name, baseSalary, bonus());
    }
}
class PermanentEmployee extends Employee {
    PermanentEmployee(String n, double s) { super(n, s); }
    @Override public double bonus() { return baseSalary * 0.20; }
}
class ContractEmployee extends Employee {
    ContractEmployee(String n, double s) { super(n, s); }
    @Override public double bonus() { return baseSalary > 30000 ? 5000 : 2000; }
}

public class Main {
    static void companyBonusReport(Employee[] staff) {
        double total = 0;
        for (Employee e : staff) total += e.bonus();
        System.out.printf("Total bonuses: %.0f%n", total);
    }

    public static void main(String[] args) {
        Employee[] staff = { new PermanentEmployee("Rina", 50000), new ContractEmployee("Tanvir", 28000) };
        for (Employee e : staff) System.out.println(e.displayCompensation());
        companyBonusReport(staff);

        staff[1].setBaseSalary(32000);        // crosses the threshold
        staff[0].increaseSalary(10);
        for (Employee e : staff) {
            System.out.println(e.displayCompensation());
            if (e instanceof ContractEmployee) System.out.println("  (contract staff)");
            else if (e instanceof PermanentEmployee) System.out.println("  (permanent staff)");
        }
        companyBonusReport(staff);
    }
}

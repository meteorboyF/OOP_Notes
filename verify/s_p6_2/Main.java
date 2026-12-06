class Employee {
    private String name;
    private double baseSalary;

    Employee(String name, double baseSalary) {
        this.name = name;
        setBaseSalary(baseSalary);
    }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public double getBaseSalary() { return baseSalary; }
    public void setBaseSalary(double s) {
        if (s >= 0) baseSalary = s;
        else System.out.println("Invalid salary " + s);
    }
    public String role() { return "Employee"; }
    public double totalComp() { return baseSalary; }
}

class Manager extends Employee {
    private String department;
    private double allowance;
    Manager(String name, double baseSalary, String department, double allowance) {
        super(name, baseSalary);
        this.department = department;
        this.allowance = allowance;
    }
    @Override public String role() { return "Manager"; }
    @Override public double totalComp() { return getBaseSalary() + allowance; }
}

class Developer extends Employee {
    private String language;
    private double bonus;
    Developer(String name, double baseSalary, String language, double bonus) {
        super(name, baseSalary);
        this.language = language;
        this.bonus = bonus;
    }
    @Override public String role() { return "Developer"; }
    @Override public double totalComp() { return getBaseSalary() + bonus; }
}

public class Main {
    public static void main(String[] args) {
        Employee[] staff = {
            new Manager("Nadia", 90000, "Sales", 15000),
            new Developer("Rahim", 70000, "Java", 8000),
            new Developer("Sumi", 65000, "Python", 6000)
        };
        for (Employee e : staff)
            System.out.println(e.getName() + " (" + e.role() + "): " + e.totalComp());

        Employee dev = staff[1];
        System.out.println("Before raise: " + dev.getBaseSalary());
        dev.setBaseSalary(-5);
        dev.setBaseSalary(80000);
        System.out.println("After raise: " + dev.getBaseSalary() + ", total " + dev.totalComp());
    }
}

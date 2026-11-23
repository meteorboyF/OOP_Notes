abstract class Employee {
    protected String name;
    protected int age;
    public Employee(String name, int age) {
        this.name = name;
        this.age = age;
    }
    public abstract double calculateMonthlySalary();
}
class DailySalariedEmployee extends Employee {
    private double dailySalary;
    public DailySalariedEmployee(String name, int age, double dailySalary) {
        super(name, age);
        this.dailySalary = dailySalary;
    }
    public double calculateMonthlySalary() {
        return dailySalary * 22;
    }
}
class HourlySalariedEmployee extends Employee {
    private double hourlySalary;
    public HourlySalariedEmployee(String name, int age, double hourlySalary) {
        super(name, age);
        this.hourlySalary = hourlySalary;
    }
    public double calculateMonthlySalary() {
        return hourlySalary * 176;
    }
}
public class Payroll {
    public static void main(String[] args) {
        Employee[] staff = { new DailySalariedEmployee("Rafi", 30, 1500), new HourlySalariedEmployee("Mitu", 25, 200) };
        for (Employee e : staff) System.out.println(e.name + ": " + e.calculateMonthlySalary());
    }
}

abstract class Employee {
    String name;
    Employee(String name) { this.name = name; }
    abstract double getSalary();
}
class FullTimeEmployee extends Employee {
    double monthlySalary;
    FullTimeEmployee(String name, double monthlySalary) {
        super(name);
        this.monthlySalary = monthlySalary;
    }
    double getSalary() { return monthlySalary; }
}
class PartTimeEmployee extends Employee {
    int hours;
    double hourlyRate;
    PartTimeEmployee(String name, int hours, double hourlyRate) {
        super(name);
        this.hours = hours;
        this.hourlyRate = hourlyRate;
    }
    double getSalary() { return hours * hourlyRate; }
}
public class Main {
    public static void main(String[] args) {
        Employee a = new FullTimeEmployee("Nadia", 60000);
        Employee b = new PartTimeEmployee("Rafi", 60, 350);
        System.out.println(a.name + ": " + a.getSalary());
        System.out.println(b.name + ": " + b.getSalary());
    }
}

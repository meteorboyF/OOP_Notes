abstract class Employee {
    String name;
    Employee(String name) { this.name = name; }
    abstract double calculateSalary();
}
class FullTimeEmployee extends Employee {
    double base, allowance;
    FullTimeEmployee(String n, double base, double allowance) { super(n); this.base = base; this.allowance = allowance; }
    double calculateSalary() { return base + allowance; }
}
class PartTimeEmployee extends Employee {
    double hourlyWage;
    int hours;
    PartTimeEmployee(String n, double wage, int hours) { super(n); hourlyWage = wage; this.hours = hours; }
    double calculateSalary() { return hourlyWage * hours; }
}

public class Main {
    public static void main(String[] args) {
        Employee[] list = { new FullTimeEmployee("Anika", 45000, 8000), new PartTimeEmployee("Sabbir", 350, 60) };
        double total = 0;
        for (Employee e : list) {
            System.out.println(e.name + ": " + e.calculateSalary());
            total += e.calculateSalary();
        }
        System.out.println("Payroll: " + total);
    }
}

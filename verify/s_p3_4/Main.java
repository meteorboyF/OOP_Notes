import java.util.Scanner;

class Employee {
    int id;
    String name;
    double basicSalary;
    static String companyName = "TechCorp";

    Employee(int id, String name, double basicSalary) {
        this.id = id;
        this.name = name;
        this.basicSalary = basicSalary;
    }

    long calculateBonus() {
        return Math.round(basicSalary * 0.10);
    }

    void displaySalarySlip() {
        System.out.println(companyName + " | " + id + " " + name + " | basic " + basicSalary
                + " | bonus " + calculateBonus() + " | total " + (basicSalary + calculateBonus()));
    }

    static double calculateTotalPayroll(Employee[] e) {
        double total = 0;
        for (Employee x : e) total += x.basicSalary + x.calculateBonus();
        return total;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Employee[] staff = new Employee[5];
        for (int i = 0; i < 5; i++) staff[i] = new Employee(sc.nextInt(), sc.next(), sc.nextDouble());
        for (Employee e : staff) e.displaySalarySlip();
        System.out.println("Total payroll: " + Employee.calculateTotalPayroll(staff));
    }
}

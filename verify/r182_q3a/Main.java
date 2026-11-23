class Employee {
    protected String name;
    protected double salary;
    public Employee(String name, double salary) {
        this.name = name;
        this.salary = salary;
    }
    void printSalary() {
        System.out.println(name + "'s salary: " + salary);
    }
}
class PlatinumEmployee extends Employee {
    public PlatinumEmployee(String name, double salary) { super(name, salary); }
    @Override
    void printSalary() {
        super.printSalary();
        double bonus = salary * 0.15;
        System.out.println(name + "'s bonus: " + bonus);
        System.out.println("Total salary: " + (salary + bonus));
    }
}
class SilverEmployee extends Employee {
    public SilverEmployee(String name, double salary) { super(name, salary); }
    @Override
    void printSalary() {
        super.printSalary();
        double bonus = salary * 0.07;
        System.out.println(name + "'s bonus: " + bonus);
        System.out.println("Total salary: " + (salary + bonus));
    }
}
public class Main {
    public static void main(String[] args) {
        Employee[] list = { new PlatinumEmployee("Nadia", 60000), new SilverEmployee("Tamim", 40000) };
        for (Employee e : list) e.printSalary();
    }
}

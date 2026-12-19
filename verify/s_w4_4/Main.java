class Employee {
    private String name;
    private double salary;

    Employee(String name, double salary) {
        this.name = name;
        setSalary(salary);
    }
    public String getName() { return name; }
    public double getSalary() { return salary; }
    public void setSalary(double salary) {
        if (salary >= 0) this.salary = salary;
        else System.out.println("Invalid salary " + salary);
    }
    public String getDetails() { return name + ", salary " + salary; }
}

class Manager extends Employee {
    private double bonus;

    Manager(String name, double salary, double bonus) {
        super(name, salary);
        this.bonus = bonus;
    }
    double totalPay() {
        return getSalary() + bonus;          // 'salary' is private in Employee
    }
    public String getDetails() {
        return "Manager " + super.getDetails() + ", bonus " + bonus + ", total " + totalPay();
    }
}

public class Main {
    public static void main(String[] args) {
        Employee e = new Employee("Karim", 40000);
        Manager m = new Manager("Nadia", 70000, 15000);
        System.out.println(e.getDetails());
        System.out.println(m.getDetails());
        m.setSalary(-1);
        m.setSalary(80000);                  // inherited setter
        System.out.println(m.getDetails());
    }
}

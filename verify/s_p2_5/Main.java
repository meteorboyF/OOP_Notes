import java.util.Scanner;

class Employee {
    String name;
    int id;
    double salary;

    Employee(String name, int id, double salary) {
        this.name = name;
        this.id = id;
        this.salary = salary;
    }

    static long calculateBonus(Employee e) {
        return Math.round(e.salary * 0.10);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Employee[] list = new Employee[3];
        for (int i = 0; i < 3; i++) {
            System.out.print("name id salary: ");
            list[i] = new Employee(sc.next(), sc.nextInt(), sc.nextDouble());
        }
        System.out.println();
        for (Employee e : list) {
            long bonus = Employee.calculateBonus(e);
            System.out.println(e.id + " " + e.name + ": salary " + e.salary + " + bonus " + bonus + " = " + (e.salary + bonus));
        }
    }
}

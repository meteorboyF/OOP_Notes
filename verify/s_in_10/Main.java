class Employee {
    void work() {
        System.out.println("Employee is working");
    }
}
class Manager extends Employee {
    void work() {
        System.out.println("Manager is planning");
    }
}
class Developer extends Employee {
    void work() {
        System.out.println("Developer is coding");
    }
}
public class Main {
    public static void main(String[] args) {
        Employee[] staff = { new Manager(), new Developer(), new Employee() };
        for (Employee e : staff) {
            e.work();
        }
    }
}

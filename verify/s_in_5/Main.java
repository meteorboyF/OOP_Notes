class Person {
    protected String name;
}
class Employee extends Person {
    int employeeId;
    Employee(String name, int employeeId) {
        this.name = name;
        this.employeeId = employeeId;
    }
    void show() {
        System.out.println("Employee " + employeeId + ": " + name);
    }
}
public class Main {
    public static void main(String[] args) {
        Employee e = new Employee("Nadia", 101);
        e.show();
    }
}

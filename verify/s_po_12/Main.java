class Person {
    String name;
    Person() {
        this("Unknown");
    }
    Person(String name) {
        this.name = name;
    }
}
class Employee extends Person {
    double salary;
    Employee() {
        super();
        salary = 0;
    }
    Employee(String name, double salary) {
        super(name);
        this.salary = salary;
    }
    void show() {
        System.out.println(name + " earns " + salary);
    }
}
public class Main {
    public static void main(String[] args) {
        Person p1 = new Employee();
        Person p2 = new Employee("Nadia", 55000);
        ((Employee) p1).show();
        ((Employee) p2).show();
    }
}

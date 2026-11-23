class Person {
    String name;
    Person(String name) { this.name = name; }
    String getDetails() {
        return "Name: " + name;
    }
}
class Employee extends Person {
    int id;
    Employee(String name, int id) {
        super(name);
        this.id = id;
    }
    @Override
    String getDetails() {
        return super.getDetails() + ", ID: " + id;
    }
}
public class Main {
    public static void main(String[] args) {
        Person p = new Employee("Tamim", 102);
        System.out.println(p.getDetails());
    }
}

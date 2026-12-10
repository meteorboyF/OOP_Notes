public class Employee {
    String name;                        // instance: a separate copy per object
    int empId;                          // instance: a separate copy per object
    static String company = "TechCorp"; // static: ONE shared copy for all objects
    static int count = 0;               // static counter shared by all objects

    public Employee(String name) {
        this.name = name;
        count++;                        // increments the single shared counter
        this.empId = count;             // copies its current value into this object
    }

    void display() {
        System.out.println(empId + " | " + name + " | " + company);
    }

    public static void main(String[] args) {
        System.out.println("Initial count: " + Employee.count);

        Employee e1 = new Employee("Alice");
        Employee e2 = new Employee("Bob");

        e1.company = "NextGenAI";       // changes it for ALL objects

        e1.display();
        e2.display();
        System.out.println("Total employees: " + Employee.count);
    }
}

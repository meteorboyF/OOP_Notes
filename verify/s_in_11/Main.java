abstract class Employee {
    abstract double calculateSalary();
}
class FullTimeEmployee extends Employee {
    double monthly = 50000;
    double calculateSalary() {
        return monthly;
    }
}
class PartTimeEmployee extends Employee {
    int hours = 80;
    double rate = 300;
    double calculateSalary() {
        return hours * rate;
    }
}
public class Main {
    public static void main(String[] args) {
        Employee[] list = { new FullTimeEmployee(), new PartTimeEmployee() };
        for (Employee e : list) {
            System.out.println(e.calculateSalary());
        }
    }
}

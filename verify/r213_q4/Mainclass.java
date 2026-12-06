class Member {
    private String name;
    private int age;
    private String number;
    private double salary;
    private double experience;

    public Member(String name, int age, String number, double salary, double experience) {
        this.name = name;
        this.age = age;
        this.number = number;
        this.salary = salary;
        this.experience = experience;
    }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }
    public String getNumber() { return number; }
    public void setNumber(String number) { this.number = number; }
    public double getSalary() { return salary; }
    public void setSalary(double salary) { this.salary = salary; }
    public double getExperience() { return experience; }
    public void setExperience(double experience) { this.experience = experience; }
}

class Employee extends Member {
    private String designation;

    public Employee(String name, int age, String number, double salary, double experience, String designation) {
        super(name, age, number, salary, experience);
        this.designation = designation;
    }
    public void changedesignation() {
        if (getExperience() > 5) {
            designation = "Senior " + designation;
            System.out.println("Designation changed for " + getName());
        } else {
            System.out.println("Designation change is not possible for " + getName());
        }
    }
    public String getdesignation() { return designation; }
}

public class Mainclass {
    public static void main(String[] args) {
        Employee e1 = new Employee("Rahim", 32, "01711000000", 60000, 7, "Engineer");
        System.out.println("Before: " + e1.getdesignation());
        e1.changedesignation();
        System.out.println("After: " + e1.getdesignation());

        Employee e2 = new Employee("Karim", 25, "01811000000", 35000, 2.5, "Engineer");
        e2.changedesignation();
        System.out.println("After: " + e2.getdesignation());
    }
}

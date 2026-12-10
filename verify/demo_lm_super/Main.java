class Person {
    private String name;
    private int age;
    Person(String name, int age) {
        this.name = name;
        setAge(age);
        System.out.println("Person constructor called");
    }
    public String getName() { return name; }
    public int getAge() { return age; }
    public void setAge(int age) {
        if (age > 0 && age < 120) this.age = age;
        else System.out.println("Invalid age: " + age);
    }
    public String getDetails() {
        return "Person: " + name + ", " + age;
    }
}
class Student extends Person {
    String major;
    Student(String name, int age, String major) {
        super(name, age);
        this.major = major;
        System.out.println("Student constructor called");
    }
    @Override
    public String getDetails() {
        return "Student: " + getName() + ", " + getAge() + ", " + major;
    }
}
public class Main {
    public static void main(String[] args) {
        Person p = new Student("Rahim", 22, "CSE");
        System.out.println(p.getDetails());
        p.setAge(150);
        System.out.println(p.getDetails());
    }
}

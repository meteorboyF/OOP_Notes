abstract class Student {
    String firstName, lastName, studentID;
    int age;
    abstract void register();
    void display() {
        System.out.println(firstName + " " + lastName + ", " + studentID + ", " + age);
    }
}
interface TA {
    String ROLE = "teaching assistant";
    void assistProfessor();
}
interface RA {
    String role = "research assistant";
    void conductResearch();
}
class UG_SuperStudent extends Student implements TA, RA {
    String professor;
    String research;
    int salary;

    @Override
    void register() {
        System.out.println("Registered to: OOP, Algorithms");
    }
    @Override
    public void assistProfessor() {
        System.out.println("Assisting " + professor);
    }
    @Override
    public void conductResearch() {
        System.out.println("Working on " + research);
    }
    @Override
    void display() {
        super.display();                       // the inherited attributes
        System.out.println("Roles: " + ROLE + ", " + role);
        System.out.println("Professor: " + professor + ", Research: " + research + ", Salary: " + salary);
    }
}
public class Main {
    public static void main(String[] args) {
        UG_SuperStudent s = new UG_SuperStudent();
        s.firstName = "Mina"; s.lastName = "Akter"; s.studentID = "011"; s.age = 21;
        s.professor = "Dr. Rahman"; s.research = "Graph AI"; s.salary = 15000;
        s.register();
        s.assistProfessor();
        s.conductResearch();
        s.display();
    }
}

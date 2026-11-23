class Employee {
    void work() { System.out.println("Employee working"); }
}
class Manager extends Employee {
    void work() { System.out.println("Manager managing the team"); }
}
class Developer extends Employee {
    void work() { System.out.println("Developer writing code"); }
}
public class Main {
    public static void main(String[] args) {
        Employee[] team = new Employee[3];
        team[0] = new Manager();
        team[1] = new Developer();
        team[2] = new Developer();
        for (int i = 0; i < team.length; i++) {
            team[i].work();
        }
    }
}

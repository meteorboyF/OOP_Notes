import java.util.Scanner;

public class Member {
    String name;
    int age;
    String planType;

    static {
        System.out.println("Welcome to FitLife Gym");
    }

    Member(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        for (int i = 0; i < 3; i++) {
            System.out.print("Name and age: ");
            Member m = new Member(sc.next(), sc.nextInt());
            if (m.age < 18) {
                m.planType = "Minor Membership";
            } else {
                System.out.print("Plan (M = Monthly, Y = Yearly): ");
                char c = sc.next().charAt(0);
                m.planType = (c == 'Y' || c == 'y') ? "Yearly" : "Monthly";
            }
            System.out.println(m.name + " -> " + m.planType);
        }
    }
}

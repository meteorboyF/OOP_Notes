import java.util.Scanner;

class Employee {
    String name;
    int id;
    String department;

    {
        department = "General";
    }

    Employee(String name, int id) {
        this.name = name;
        this.id = id;
    }

    void print() {
        System.out.println(id + " | " + name + " | " + department);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: ");
        String name = sc.nextLine();
        System.out.print("ID: ");
        int id = sc.nextInt();
        Employee e = new Employee(name, id);
        e.print();
    }
}

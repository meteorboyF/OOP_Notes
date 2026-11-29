import java.util.Scanner;

class StudentRecord {
    String name;
    String roll;
    int[] marks = new int[3];
    String college;

    {
        college = "United International University";
    }

    StudentRecord(String name, String roll) {
        this.name = name;
        this.roll = roll;
    }

    static double average(int[] marks) {
        int sum = 0;
        for (int m : marks) sum += m;
        return (double) sum / marks.length;
    }

    void print() {
        System.out.println(name + " (" + roll + "), " + college);
        System.out.print("Marks: ");
        for (int m : marks) System.out.print(m + " ");
        System.out.println();
        System.out.printf("Average: %.2f%n", average(marks));
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: ");
        String name = sc.nextLine();
        System.out.print("Roll: ");
        String roll = sc.nextLine();
        StudentRecord s = new StudentRecord(name, roll);
        System.out.print("Marks of 3 subjects: ");
        for (int i = 0; i < 3; i++) s.marks[i] = sc.nextInt();
        System.out.println();
        s.print();
    }
}

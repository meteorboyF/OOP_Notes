import java.util.Scanner;

class Student {
    String name;
    int roll;
    int[] marks;

    Student(String name, int roll) {
        this.name = name;
        this.roll = roll;
        marks = new int[5];
    }

    double average() {
        int sum = 0;
        for (int m : marks) sum += m;
        return Math.floor((double) sum / marks.length);
    }

    char grade() {
        double a = average();
        if (a >= 80) return 'A';
        if (a >= 65) return 'B';
        return 'C';
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Student s = new Student("Jannat", 42);
        System.out.print("Enter 5 marks: ");
        for (int i = 0; i < 5; i++) s.marks[i] = sc.nextInt();
        System.out.println();
        System.out.println(s.name + " (" + s.roll + ") average " + s.average() + ", grade " + s.grade());
    }
}

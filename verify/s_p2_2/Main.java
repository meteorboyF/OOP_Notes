import java.util.Scanner;

class Student {
    String name;
    int roll;
    int[][] marks = new int[3][3];   // 3 subjects × 3 tests

    static {
        System.out.println("Grade Management System Initialized");
    }

    Student(String name, int roll) {
        this.name = name;
        this.roll = roll;
    }

    double subjectAverage(int s) {
        int sum = 0;
        for (int t = 0; t < marks[s].length; t++) sum += marks[s][t];
        return (double) sum / marks[s].length;
    }

    char grade() {
        double total = 0;
        for (int s = 0; s < marks.length; s++) total += subjectAverage(s);
        long avg = Math.round(total / marks.length);
        if (avg >= 80) return 'A';
        if (avg >= 65) return 'B';
        if (avg >= 50) return 'C';
        return 'F';
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name and roll: ");
        Student st = new Student(sc.next(), sc.nextInt());
        for (int s = 0; s < 3; s++) {
            System.out.print("Subject " + (s + 1) + " test marks: ");
            for (int t = 0; t < 3; t++) st.marks[s][t] = sc.nextInt();
        }
        System.out.println();
        for (int s = 0; s < 3; s++) {
            System.out.printf("Subject %d average: %.2f%n", s + 1, st.subjectAverage(s));
        }
        System.out.println(st.name + " (" + st.roll + ") grade: " + st.grade());
    }
}

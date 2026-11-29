import java.util.Scanner;

class Course {
    final int MAX_STUDENTS;
    String code;
    String title;
    int[] marks;
    int count = 0;

    static {
        System.out.println("Course Registration Open");
    }

    {
        MAX_STUDENTS = 5;
        marks = new int[MAX_STUDENTS];
        System.out.println("Course shell created");
    }

    Course() {
        code = "TBA";
        title = "Untitled";
    }

    Course(String code, String title) {
        this.code = code;
        this.title = title;
    }

    void addMark(int m) {
        if (count == MAX_STUDENTS) {
            System.out.println("Course full, mark " + m + " rejected");
        } else if (m < 0 || m > 100) {
            System.out.println("Invalid mark " + m);
        } else {
            marks[count] = m;
            count++;
        }
    }

    double average() {
        if (count == 0) return 0;
        int sum = 0;
        for (int i = 0; i < count; i++) sum += marks[i];
        return (double) sum / count;
    }

    int highest() {
        int max = marks[0];
        for (int i = 1; i < count; i++) max = Math.max(max, marks[i]);
        return max;
    }

    void display() {
        System.out.print(code + " " + title + " | marks: ");
        for (int i = 0; i < count; i++) System.out.print(marks[i] + " ");
        System.out.println("| avg " + average() + " | highest " + highest());
    }

    void compareAverage(Course other) {
        if (average() > other.average()) System.out.println(code + " has the higher average");
        else System.out.println(other.code + " has the higher (or equal) average");
    }
}

public class Registration {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Course code: ");
        String code = sc.nextLine();
        System.out.print("Course title: ");
        String title = sc.nextLine();
        Course c1 = new Course(code, title);
        System.out.println("Enter 6 marks:");
        for (int i = 0; i < 6; i++) {
            c1.addMark(sc.nextInt());
        }
        c1.display();

        Course c2 = new Course();
        c2.addMark(95);
        c2.addMark(140);
        c2.addMark(81);
        c2.display();

        c1.compareAverage(c2);
        sc.close();
    }
}

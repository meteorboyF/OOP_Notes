import java.util.Scanner;

class Student {
    int rollNo;
    String name;
    int[] marks;
    final String universityName = "ABC University";

    {
        System.out.println("Student Record Created");
    }

    Student(int rollNo, String name, int[] marks) {
        this.rollNo = rollNo;
        this.name = name;
        this.marks = marks;
    }

    double calculateAverage() {
        int sum = 0;
        for (int m : marks) sum += m;
        return (double) sum / marks.length;
    }

    void displayInfo() {
        System.out.printf("%d %s (%s) average %.2f%n", rollNo, name, universityName, calculateAverage());
    }

    static void findTopper(Student[] s) {
        Student top = s[0];
        for (Student st : s) if (st.calculateAverage() > top.calculateAverage()) top = st;
        System.out.println("Topper: " + top.name);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Student[] list = new Student[3];
        for (int i = 0; i < 3; i++) {
            System.out.print("roll name m1 m2 m3: ");
            int roll = sc.nextInt();
            String name = sc.next();
            int[] marks = {sc.nextInt(), sc.nextInt(), sc.nextInt()};
            list[i] = new Student(roll, name, marks);
        }
        for (Student s : list) s.displayInfo();
        Student.findTopper(list);
    }
}

import java.util.Scanner;

class Student {
    int id;
    String name;
    double[] marks;

    Student(int id, String name, double[] marks) {
        this.id = id;
        this.name = name;
        this.marks = marks;
    }

    double average() {
        double sum = 0;
        for (double m : marks) sum += m;
        return sum / marks.length;
    }

    void display() {
        System.out.printf("%d %s average %.2f%n", id, name, average());
    }

    static Student topper(Student[] list) {
        Student best = list[0];
        for (Student s : list)
            if (s.average() > best.average()) best = s;
        return best;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Student[] list = new Student[3];
        for (int i = 0; i < list.length; i++) {
            int id = sc.nextInt();
            String name = sc.next();
            double[] marks = new double[3];          // a NEW array for every student
            for (int j = 0; j < 3; j++) marks[j] = sc.nextDouble();
            list[i] = new Student(id, name, marks);
        }

        for (Student s : list) s.display();
        Student t = Student.topper(list);
        System.out.println("Topper: " + t.name + " (" + t.id + ")");

        double total = 0;
        for (Student s : list) total += s.average();
        System.out.printf("Class average: %.2f%n", total / list.length);
    }
}

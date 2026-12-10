class Student {
    String name;
    double cgpa;
    Student(String name, double cgpa) {
        this.name = name;
        this.cgpa = cgpa;
    }
}
public class Main {
    public static void main(String[] args) {
        Student[] list = new Student[3];
        list[0] = new Student("Ana", 3.5);
        list[1] = new Student("Ben", 3.0);
        for (Student s : list) {
            if (s != null) {
                s.cgpa = s.cgpa + 0.5;
            }
        }
        for (Student s : list) {
            s = new Student("New", 4.0);
        }
        System.out.println(list[0].cgpa + " " + list[1].name + " " + list[2]);
    }
}

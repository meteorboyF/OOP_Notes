class Student {
    String name;
    float cgpa;
    Student(String name, float cgpa) {
        this.name = name;
        this.cgpa = cgpa;
    }
}
class School {
    Student[] students;
    School() {
        students = new Student[3];
    }
    void addStudent(int id, String name, float cgpa) {
        students[id] = new Student(name, cgpa);
    }
    void printStudentDetail(int id) {
        if (students[id] == null) {
            System.out.println("No student at " + id);
        } else {
            System.out.println(students[id].name + " " + students[id].cgpa);
        }
    }
}
public class SchoolDemo {
    public static void main(String[] args) {
        School school = new School();
        school.addStudent(0, "Alice", 3.5f);
        school.addStudent(2, "Trudy", 3.2f);
        school.printStudentDetail(0);
        school.printStudentDetail(1);
        Student top = school.students[0];
        top.cgpa = 3.9f;
        school.printStudentDetail(0);
    }
}

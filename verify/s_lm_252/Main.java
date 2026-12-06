class Student {
    private String name;
    private int rollNumber;
    private int marks1, marks2, marks3;
    private double cgpa;

    public Student(String name, int rollNumber, int marks1, int marks2, int marks3) {
        this.name = name;
        this.rollNumber = rollNumber;
        this.marks1 = marks1;
        this.marks2 = marks2;
        this.marks3 = marks3;
        calculateCGPA();
    }

    public void calculateCGPA() {
        double average = (marks1 + marks2 + marks3) / 3.0;
        cgpa = average / 30;
    }

    public String getName() { return name; }
    public int getRollNumber() { return rollNumber; }
    public int getMarks1() { return marks1; }
    public int getMarks2() { return marks2; }
    public int getMarks3() { return marks3; }
    public double getCgpa() { return cgpa; }

    public void getDetails() {
        System.out.printf("%s (Roll %d) Marks: %d %d %d CGPA: %.2f%n",
                name, rollNumber, marks1, marks2, marks3, cgpa);
    }
}

class GraduateStudent extends Student {
    private String researchTopic;

    public GraduateStudent(String researchTopic) {
        super("Graduate", 900, 100, 100, 100);   // fixed values for the parent part
        this.researchTopic = researchTopic;
    }

    @Override
    public void getDetails() {
        super.getDetails();
        System.out.println("  Research topic: " + researchTopic);
    }
}

class StudentOperations {
    public double calculateAverage(Student s) {
        return (s.getMarks1() + s.getMarks2() + s.getMarks3()) / 3.0;
    }
    public double calculateAverage(Student s1, Student s2) {
        int total = s1.getMarks1() + s1.getMarks2() + s1.getMarks3()
                  + s2.getMarks1() + s2.getMarks2() + s2.getMarks3();
        return total / 6.0;
    }
}

public class Main {
    public static void main(String[] args) {
        Student[] students = new Student[5];
        students[0] = new Student("Ayan", 101, 80, 85, 90);
        students[1] = new Student("Bristy", 102, 70, 75, 72);
        students[2] = new Student("Chayan", 103, 88, 92, 95);
        students[3] = new GraduateStudent("Machine Learning");
        students[4] = new GraduateStudent("Computer Vision");

        for (Student s : students)
            s.getDetails();

        StudentOperations ops = new StudentOperations();
        System.out.printf("Average of %s: %.2f%n", students[0].getName(), ops.calculateAverage(students[0]));
        System.out.printf("Average of %s and %s: %.2f%n", students[0].getName(), students[1].getName(),
                ops.calculateAverage(students[0], students[1]));

        students[2].calculateCGPA();
        System.out.println("CGPA of " + students[2].getName() + ": " + students[2].getCgpa());
    }
}

class StudentRecord {
    final String university;
    String name;
    int id;
    double cgpa;
    static int totalStudents = 0;

    static {
        System.out.println("Student Portal Ready");
    }

    {
        university = "UIU";
        System.out.println("Connecting to UCAM...");
    }

    StudentRecord() {
        System.out.println("Creating student record");
        name = "Unknown";
        cgpa = 0.0;
        totalStudents++;
    }

    StudentRecord(int id, String name, double cgpa) {
        this.id = id;
        this.name = name;
        this.cgpa = cgpa;
        totalStudents++;
        System.out.println("Creating student record");
        display();
    }

    void updateCgpa(double newCgpa) {
        if (newCgpa >= 0.0 && newCgpa <= 4.0) {
            cgpa = newCgpa;
            System.out.println(name + "'s CGPA updated to " + cgpa);
        } else {
            System.out.println("Invalid CGPA");
        }
    }

    void display() {
        System.out.println(university + " | " + id + " | " + name + " | CGPA " + cgpa);
    }

    void compareWith(StudentRecord other) {
        if (this.cgpa > other.cgpa) System.out.println(this.name + " has the higher CGPA");
        else if (this.cgpa < other.cgpa) System.out.println(other.name + " has the higher CGPA");
        else System.out.println(this.name + " and " + other.name + " have equal CGPA");
    }

    static void showTotal() {
        System.out.println("Total students: " + totalStudents);
    }
}

public class Portal {
    public static void main(String[] args) {
        StudentRecord s1 = new StudentRecord();
        StudentRecord s2 = new StudentRecord(101, "Nadia", 3.75);
        StudentRecord s3 = new StudentRecord(102, "Rafi", 3.40);

        s1.updateCgpa(3.90);
        s1.display();
        s2.updateCgpa(4.5);
        s2.display();

        s1.compareWith(s2);
        s3.compareWith(s2);

        StudentRecord.showTotal();
    }
}

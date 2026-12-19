class Student {
    private String name = "Unknown";
    private int marks;

    public Student(String name, int marks) {
        setName(name);
        setMarks(marks);
    }

    public String getName() { return name; }
    public int getMarks() { return marks; }

    public void setName(String name) {
        if (name != null && !name.isEmpty()) this.name = name;
        else System.out.println("Invalid name, keeping " + this.name);
    }

    public void setMarks(int marks) {
        if (marks >= 0 && marks <= 100) this.marks = marks;
        else System.out.println("Invalid marks " + marks + " for " + name);
    }

    public char getGrade() {
        if (marks >= 80) return 'A';
        if (marks >= 65) return 'B';
        if (marks >= 50) return 'C';
        return 'F';
    }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student("Mitu", 86);
        Student s2 = new Student("", 150);
        System.out.println(s1.getName() + " " + s1.getMarks() + " " + s1.getGrade());
        System.out.println(s2.getName() + " " + s2.getMarks() + " " + s2.getGrade());
        s2.setMarks(72);
        s2.setName("Nabil");
        s1.setMarks(-5);
        System.out.println(s1.getName() + " " + s1.getMarks() + " " + s1.getGrade());
        System.out.println(s2.getName() + " " + s2.getMarks() + " " + s2.getGrade());
    }
}

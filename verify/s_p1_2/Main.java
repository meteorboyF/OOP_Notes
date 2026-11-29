class Student {
    String name;
    int rollNumber;
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.name = "Rahim";
        s1.rollNumber = 101;

        Student s2 = s1;          // same object, two references
        s2.name = "Karim";
        s2.rollNumber = 202;

        System.out.println("s1: " + s1.name + " " + s1.rollNumber);
        System.out.println("s2: " + s2.name + " " + s2.rollNumber);
        System.out.println("Same object? " + (s1 == s2));
    }
}

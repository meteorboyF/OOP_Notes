class Student {
    static String uni = "UIU";
    String name;
    Student(String name) { this.name = name; }
    void show() { System.out.println(name + " @ " + uni); }
}
public class Main {
    public static void main(String[] args) {
        Student a = new Student("Ana");
        Student b = new Student("Bob");
        a.show();
        b.uni = "NSU";
        a.show();
        Student.uni = "BRAC";
        b.show();
    }
}

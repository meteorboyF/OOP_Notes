class ShallowStudent {
    String name;
    int[] marks;
    ShallowStudent(String name, int[] marks) {
        this.name = name;
        this.marks = marks;
    }
    ShallowStudent(ShallowStudent other) {      // SHALLOW copy
        this.name = other.name;
        this.marks = other.marks;               // copies the arrow, not the array
    }
}
class DeepStudent {
    String name;
    int[] marks;
    DeepStudent(String name, int[] marks) {
        this.name = name;
        this.marks = marks;
    }
    DeepStudent(DeepStudent other) {            // DEEP copy
        this.name = other.name;
        this.marks = other.marks.clone();       // a new array with the same values
    }
}
public class Main {
    public static void main(String[] args) {
        ShallowStudent s1 = new ShallowStudent("Ana", new int[]{80, 90});
        ShallowStudent s2 = new ShallowStudent(s1);
        s2.name = "Ben";
        s2.marks[0] = 0;
        System.out.println(s1.name + " " + s1.marks[0]);

        DeepStudent d1 = new DeepStudent("Cal", new int[]{70, 60});
        DeepStudent d2 = new DeepStudent(d1);
        d2.marks[0] = 0;
        System.out.println(d1.name + " " + d1.marks[0]);

        System.out.println(s1.marks == s2.marks);
        System.out.println(d1.marks == d2.marks);
    }
}

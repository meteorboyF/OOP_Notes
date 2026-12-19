class Student {
    void read() { System.out.println("Student reads study material"); }
    void eat() { System.out.println("Student eats food"); }
}

class SPLStudent extends Student {
    @Override
    void read() { System.out.println("SPL student reads C Programming"); }
    void code() { System.out.println("Coding in Codeblocks"); }
}

class ThesisStudent extends Student {
    @Override
    void read() { System.out.println("Thesis student reads research papers"); }
    void research() { System.out.println("Running experiments"); }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();          // parent ref, parent object
        s1.read();

        SPLStudent s2 = new SPLStudent();    // child ref, child object
        s2.eat();                            // inherited
        s2.read();                           // overridden
        s2.code();                           // child only

        Student s3 = new SPLStudent();       // parent ref, child object
        s3.eat();
        s3.read();                           // the OBJECT decides: SPL version
        // s3.code();                        // ERROR: cannot find symbol (Student has no code())
        ((SPLStudent) s3).code();            // typecasting

        System.out.println("--- Student[] ---");
        Student[] all = { new Student(), new SPLStudent(), new ThesisStudent() };
        for (Student s : all) {
            s.read();
            if (s instanceof SPLStudent) ((SPLStudent) s).code();
            else if (s instanceof ThesisStudent) ((ThesisStudent) s).research();
        }
        System.out.println(all[1] instanceof Student);   // a child IS-A parent
        System.out.println(all[0] instanceof SPLStudent);
    }
}

interface Teacher {
    void work();
}
interface Researcher {
    void work();
}
class Professor implements Teacher, Researcher {
    public void work() {
        System.out.println("Professor teaches classes and does research");
    }
}
public class Main {
    public static void main(String[] args) {
        Professor p = new Professor();
        p.work();
        Teacher t = p;
        Researcher r = p;
        t.work();
        r.work();
    }
}

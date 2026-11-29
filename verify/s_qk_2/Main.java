class Box {
    static {
        System.out.println("Box static");
    }
    {
        System.out.println("Box init");
    }
    Box() {
        System.out.println("Box constructor");
    }
}
public class Main {
    static {
        System.out.println("Main static");
    }
    public static void main(String[] args) {
        System.out.println("main starts");
        new Box();
        new Box();
        System.out.println("main ends");
    }
}

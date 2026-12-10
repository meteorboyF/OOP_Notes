class Helper {
    static int base = load();
    static {
        System.out.println("Helper: static block, base = " + base);
    }
    static int load() {
        System.out.println("Helper: loading base");
        return 7;
    }
}
public class Main {
    static {
        System.out.println("Main: static block 1");
    }
    public static void main(String[] args) {
        System.out.println("main starts");
        System.out.println("base + 1 = " + (Helper.base + 1));
        System.out.println("again: " + Helper.base);
    }
    static {
        System.out.println("Main: static block 2");
    }
}

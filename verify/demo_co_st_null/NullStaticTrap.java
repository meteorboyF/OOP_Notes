public class NullStaticTrap {
    static String msg = "Hello Static!";
    String name = "instance";

    static void greet() {
        System.out.println("Method called on null reference!");
    }

    public static void main(String[] args) {
        NullStaticTrap obj = null;

        System.out.println(obj.msg);   // no NullPointerException!
        obj.greet();                   // no NullPointerException!
        // System.out.println(obj.name);  // NullPointerException: an instance field needs an object
    }
}

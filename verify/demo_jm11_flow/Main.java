public class Main {
    static int parse(String s) {
        try {
            System.out.println("try " + s);
            int n = Integer.parseInt(s);
            return 100 / n;
        } catch (NumberFormatException e) {
            System.out.println("not a number");
            return -1;
        } finally {
            System.out.println("finally");
        }
    }
    public static void main(String[] args) {
        System.out.println(parse("5"));
        System.out.println(parse("x"));
        try {
            System.out.println(parse("0"));
        } catch (ArithmeticException e) {
            System.out.println("main caught " + e.getMessage());
        }
    }
}

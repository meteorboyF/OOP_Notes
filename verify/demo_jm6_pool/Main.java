public class Main {
    public static void main(String[] args) {
        String a = "Java";
        String b = "Java";
        String c = new String("Java");
        System.out.println(a == b);
        System.out.println(a == c);
        System.out.println(a.equals(c));
        String d = c.intern();
        System.out.println(a == d);
        a = a + "!";
        System.out.println(a + " " + b);
    }
}

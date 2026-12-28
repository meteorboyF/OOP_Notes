public class Main {
    static void change(String s, StringBuilder sb) {
        s = s + "!";
        sb.append("!");
    }
    public static void main(String[] args) {
        String s = "hi";
        StringBuilder sb = new StringBuilder("hi");
        StringBuilder same = sb;
        change(s, sb);
        System.out.println(s + " " + sb);
        same.reverse();
        System.out.println(sb);
        System.out.println(sb == same);
    }
}

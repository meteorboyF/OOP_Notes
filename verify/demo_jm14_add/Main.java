import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> l = new ArrayList<>(3);
        l.add("a");
        l.add("b");
        l.add("c");
        l.add("d");
        l.add(1, "X");
        l.remove(0);
        System.out.println(l + " " + l.size());
    }
}

import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> m = new HashMap<>();
        m.put("Aa", 1);
        m.put("C", 2);
        m.put("BB", 3);
        m.put("Aa", 9);
        System.out.println(m.get("BB"));
        System.out.println(m.get("Zz"));
        System.out.println(m.size());
    }
}

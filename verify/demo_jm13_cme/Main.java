import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> list = new ArrayList<>(List.of("a", "b", "c", "d"));
        try {
            for (String s : list) {
                if (s.equals("b")) list.remove(s);
                System.out.println("saw " + s);
            }
        } catch (ConcurrentModificationException e) {
            System.out.println("CME");
        }
        System.out.println(list);
    }
}

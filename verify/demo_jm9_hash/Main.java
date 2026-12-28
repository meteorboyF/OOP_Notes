import java.util.*;

class Id {
    int n;
    Id(int n) { this.n = n; }
    @Override public boolean equals(Object o) { return o instanceof Id i && i.n == n; }
    @Override public int hashCode() { return n % 4; }
}
public class Main {
    public static void main(String[] args) {
        Set<Id> set = new HashSet<>();
        Id a = new Id(1);
        set.add(a);
        System.out.println(set.contains(new Id(1)));
        a.n = 2;
        System.out.println(set.contains(a));
        System.out.println(set.contains(new Id(1)));
        System.out.println(set.size());
    }
}

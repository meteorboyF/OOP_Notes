// Java Mastery · Module 15: sets, hashing, Comparable and Comparator.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm15a = { q: '<p>A <code>TreeSet</code> uses a comparator that compares people only by <b>age</b>. You add Rafi (21) and Mitu (21). What is the size?</p>', opts: ['2', '1', 'it throws an exception', 'it depends on equals()'], ans: 1, why: '<p>TreeSet never calls <code>equals</code>. For it, <code>compare(a, b) == 0</code> <b>means</b> “the same element”, so Mitu is rejected as a duplicate. Always add a tie-breaker: <code>.thenComparing(Person::name)</code>.</p>' };
  Qz.jm15b = { q: '<p>What is wrong with <code>(a, b) -&gt; a - b</code> as an int comparator?</p>', opts: ['nothing', 'it sorts in descending order', 'the subtraction can overflow and give the wrong sign', 'it does not compile'], ans: 2, why: '<p>For a = 2,000,000,000 and b = −2,000,000,000 the result overflows to a negative number. Use <code>Integer.compare(a, b)</code> or <code>Comparator.comparingInt</code>.</p>' };
  Qz.jm15c = { q: '<p>What does <code>set.add(x)</code> do when an equal element is already in a HashSet?</p>', opts: ['replaces it and returns true', 'throws an exception', 'keeps the old one and returns false', 'stores both'], ans: 2, why: '<p>The old element stays and <code>add</code> returns false. That return value gives a one-line duplicate check: <code>if (!seen.add(x)) …</code>. (A HashMap’s <code>put</code>, in contrast, replaces the <b>value</b> but keeps the old key object.)</p>' };

  page('jm-15', {
    title: 'Module 15 · Sets, hashing, Comparable and Comparator',
    intro: `<p>Sets answer one question: “have I seen this before?”. How they answer depends on <code>hashCode</code>/<code>equals</code> or on a comparator, so this module is also where ordering objects gets its full treatment.</p>
${note('By the end you can explain', `<ul><li>how HashSet is built on HashMap</li><li>HashSet vs LinkedHashSet vs TreeSet</li><li>what red-black trees give you, and the NavigableSet methods</li><li>Comparable vs Comparator, and the modern comparator methods</li><li>“consistent with equals”, and what happens if it is not</li><li>set patterns in coding interviews</li></ul>`)}`,
    sections: [
      {
        id: 'hashset', title: 'HashSet: a HashMap in disguise',
        html: `<p>A HashSet contains a <code>HashMap&lt;E, Object&gt;</code>. Your elements are its <b>keys</b>, and every value is the same dummy object. <code>add(e)</code> is <code>map.put(e, PRESENT) == null</code>. So everything about HashMap (Module 16) applies here too.</p>
<p>To add or find an element: compute <code>hashCode()</code> → choose a bucket → in that bucket, compare the stored hash and then <code>equals()</code>.</p>
<div data-widget="quiz" data-id="jm15c"></div>
${run('m15-three', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> in = List.of("pear", "fig", "apple", "fig", "kiwi");
        System.out.println(new LinkedHashSet<>(in) + " insertion order");
        System.out.println(new TreeSet<>(in) + " sorted");
        System.out.println(new HashSet<>(in).equals(new TreeSet<>(in)) + " same elements, so equal");
        Set<Integer> small = new HashSet<>(List.of(5, 1, 3));
        System.out.println(small + " looks sorted, but that is an accident");
        System.out.println(new HashSet<>(List.of(100, 1, 33, 17)) + " here it does not");

        Set<Integer> a = new TreeSet<>(Set.of(1, 2, 3, 4)), b = Set.of(3, 4, 5);
        Set<Integer> union = new TreeSet<>(a), inter = new TreeSet<>(a), diff = new TreeSet<>(a);
        union.addAll(b); inter.retainAll(b); diff.removeAll(b);
        System.out.println(union + " " + inter + " " + diff + " " + a.containsAll(inter));
    }
}`, { note: '<p>An Integer’s hash is its value, so small numbers fall into buckets in order. With 16 buckets, 1, 33 and 17 share bucket 1. <b>Never rely on HashSet order</b>: it can change with the capacity or the Java version. Copy a set before <code>addAll</code>, <code>retainAll</code> or <code>removeAll</code>, because they change it.</p>' })}
<div class="table-wrap"><table><tr><th></th><th>HashSet</th><th>LinkedHashSet</th><th>TreeSet</th></tr>
<tr><td>Order</td><td>none</td><td>insertion</td><td>sorted</td></tr>
<tr><td>Built on</td><td>HashMap</td><td>LinkedHashMap (hash table + linked list)</td><td>TreeMap (red-black tree)</td></tr>
<tr><td>add, contains, remove</td><td>O(1) average</td><td>O(1) average</td><td>O(log n)</td></tr>
<tr><td>“Same” means</td><td>hashCode + equals</td><td>hashCode + equals</td><td><b>compare == 0</b></td></tr>
<tr><td>null</td><td>one</td><td>one</td><td>no (natural order)</td></tr>
<tr><td>Extra</td><td>fastest</td><td>predictable iteration</td><td>first, floor, ranges…</td></tr></table></div>`
      },
      {
        id: 'treeset', title: 'TreeSet and NavigableSet',
        html: `<p>A TreeSet is a <b>red-black tree</b>: a binary search tree that repaints and rotates nodes after changes so that it never gets much deeper than 2·log₂(n). A plain binary search tree degenerates into a list when you insert sorted data; a red-black tree does not.</p>
${run('m15-nav', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        NavigableSet<Integer> s = new TreeSet<>(List.of(10, 20, 30, 40, 50));
        System.out.println(s.first() + " " + s.last());
        System.out.println(s.floor(25) + " " + s.ceiling(25) + "   floor(20)=" + s.floor(20) + " lower(20)=" + s.lower(20) + " higher(50)=" + s.higher(50));
        System.out.println(s.headSet(30) + " " + s.headSet(30, true) + " " + s.tailSet(30) + " " + s.subSet(20, 40));
        System.out.println(s.descendingSet());
        SortedSet<Integer> view = s.subSet(20, 50);
        s.add(25);                                   // views are live
        view.remove(30);
        System.out.println(view + " " + s);
        try { view.add(99); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
        System.out.println(s.pollFirst() + " " + s.pollLast() + " " + s);
        try { new TreeSet<Object>().add(new Object()); } catch (ClassCastException e) { System.out.println("not Comparable"); }
    }
}`, { note: '<p><b>floor</b> ≤, <b>lower</b> &lt;, <b>ceiling</b> ≥, <b>higher</b> &gt;; null if there is none. Ranges include the start and exclude the end by default. Use a TreeSet for “the closest smaller value”, “everything between x and y”, or a leaderboard.</p>' })}`
      },
      {
        id: 'compare', title: 'Comparable and Comparator',
        html: `<div class="table-wrap"><table><tr><th></th><th>Comparable&lt;T&gt;</th><th>Comparator&lt;T&gt;</th></tr>
<tr><td>Method</td><td><code>a.compareTo(b)</code></td><td><code>cmp.compare(a, b)</code></td></tr>
<tr><td>Lives</td><td>inside the class itself</td><td>outside, as a separate object</td></tr>
<tr><td>How many</td><td>one: the <b>natural order</b></td><td>as many as you like</td></tr>
<tr><td>Can order classes you cannot change</td><td>no</td><td>yes</td></tr>
<tr><td>Package</td><td><code>java.lang</code></td><td><code>java.util</code></td></tr></table></div>
<p>Both return a negative number, 0, or a positive number, meaning: a comes before, same, after b.</p>
<div data-widget="quiz" data-id="jm15b"></div>
${run('m15-cmp', code`
import java.util.*;

public class Main {
    record Emp(String name, String dept, double salary, Integer age) implements Comparable<Emp> {
        @Override public int compareTo(Emp o) { return name.compareTo(o.name); }     // natural order
    }
    static void show(String what, List<Emp> l, Comparator<Emp> c) {
        List<Emp> copy = new ArrayList<>(l);
        copy.sort(c);
        System.out.print(what + ": ");
        for (Emp e : copy) System.out.print(e.name() + " ");
        System.out.println();
    }
    public static void main(String[] args) {
        List<Emp> l = List.of(new Emp("Mitu", "IT", 900, 30), new Emp("Abir", "HR", 700, null),
                              new Emp("Rafi", "IT", 1200, 25), new Emp("Tania", "HR", 700, 41));
        show("natural            ", l, null);
        show("salary             ", l, Comparator.comparingDouble(Emp::salary));
        show("dept, salary desc  ", l, Comparator.comparing(Emp::dept)
                                              .thenComparing(Comparator.comparingDouble(Emp::salary).reversed()));
        show("all reversed (trap)", l, Comparator.comparing(Emp::dept).thenComparing(Emp::salary).reversed());
        show("age, null last     ", l, Comparator.comparing(Emp::age, Comparator.nullsLast(Comparator.naturalOrder())));
    }
}`, { note: '<p><code>reversed()</code> at the end turns around the <b>whole</b> chain, not only the last key. Put it around the one key you mean. With lambdas you may need types: <code>Comparator.comparing((Emp e) -&gt; e.age()).reversed()</code>, because <code>reversed()</code> breaks type inference.</p>' })}
<h3>The rules of a comparator</h3>
<ul><li>Opposite signs when swapped; transitive; no cycles. Breaking them can throw “Comparison method violates its general contract!” in TimSort, or just give a wrong order.</li>
<li><b>Consistent with equals:</b> <code>compare(a, b) == 0</code> exactly when <code>a.equals(b)</code>. Not required by the compiler, but TreeSet and TreeMap behave strangely otherwise.</li></ul>
<div data-widget="quiz" data-id="jm15a"></div>
${predict('m15-bigdec', code`
import java.math.BigDecimal;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        BigDecimal a = new BigDecimal("1.0"), b = new BigDecimal("1.00");
        System.out.println(a.equals(b) + " " + a.compareTo(b));
        System.out.println(new HashSet<>(List.of(a, b)).size() + " " + new TreeSet<>(List.of(a, b)).size());
        Set<String> names = new TreeSet<>(String.CASE_INSENSITIVE_ORDER);
        System.out.println(names.add("Rafi") + " " + names.add("RAFI") + " " + names + " " + names.contains("rAfI"));
    }
}`, '<p>The famous class whose order is <b>not</b> consistent with equals. <code>equals</code> also compares the scale (1.0 vs 1.00), <code>compareTo</code> only the value. So a HashSet keeps both and a TreeSet keeps one. The case-insensitive TreeSet uses the same effect on purpose.</p>')}`
      },
      {
        id: 'drills', title: '🎯 Drills: predict the output', html: `<p>Write the output on paper first. Then open the answer.</p>
${predict('m15-d1', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Set<List<Integer>> s = new HashSet<>();
        List<Integer> l = new ArrayList<>(List.of(1));
        s.add(l);
        l.add(2);
        System.out.println(s.contains(l) + " " + s.contains(List.of(1)) + " " + s.size());
        System.out.println(s.remove(l) + " " + s + " " + s.add(l) + " " + s.size());
    }
}`, '<p>The list changed after it was added, so its hash changed. It sits in the old bucket, and nobody finds it: not with the new content (wrong bucket or wrong stored hash), and not with the old one (the hash fits, but <code>equals</code> fails). In the end the set holds the <b>same object twice</b>.</p>')}
${predict('m15-d2', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Set<String> byLength = new TreeSet<>(Comparator.comparing(String::length));
        Collections.addAll(byLength, "pear", "fig", "kiwi", "apple", "nut");
        System.out.println(byLength + " " + byLength.contains("xxx"));
        byLength.remove("???");
        System.out.println(byLength);
        Set<String> good = new TreeSet<>(Comparator.comparing(String::length).thenComparing(Comparator.reverseOrder()));
        Collections.addAll(good, "pear", "fig", "kiwi", "apple", "nut");
        System.out.println(good);
    }
}`, '<p>For the first set, all words of the same length are the same element. It even “contains” xxx, and removing ??? removes fig. A second comparison key repairs it.</p>')}
${predict('m15-d3', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        try { Set.of(1, 2, 1); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
        Set<Short> s = new HashSet<>();
        for (short i = 0; i < 5; i++) { s.add(i); s.remove(i - 1); }
        System.out.println(s.size());
        Set<Object> mixed = new HashSet<>(Arrays.asList(1, 1L, 1.0, '1', "1", null, null));
        System.out.println(mixed.size());
    }
}`, '<p>The famous Short puzzle: <code>i - 1</code> is an <b>int</b>, so it is boxed to Integer, and an Integer never equals a Short. Nothing is removed. It compiles because <code>remove</code> takes an Object. In the last set, only the two nulls are equal.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('How does HashSet work internally? How does it detect duplicates?', `<p>It wraps a HashMap with the elements as keys and one shared dummy value. For <code>add</code>, the hash selects the bucket, and an existing element with the same hash for which <code>equals</code> is true means duplicate: the old one stays and <code>add</code> returns false.</p>`, ['What if hashCode is not overridden? (Equal objects are stored twice.)', 'What if it always returns 1? (Correct but slow.)'])}
${iq('HashSet vs LinkedHashSet vs TreeSet?', `<p>No order and O(1); insertion order and O(1) with extra links; sorted order and O(log n) with range methods. Default: HashSet. LinkedHashSet for stable output. TreeSet for sorting or neighbours.</p>`)}
${iq('Comparable vs Comparator?', `<p>Comparable is the natural order, written in the class as <code>compareTo</code>. A Comparator is a separate strategy object; you can have many, and use them for classes you do not own. For an Employee: natural order by id, comparators for name or salary.</p>`, ['Sort by salary descending, then name. (<code>comparingDouble(Emp::salary).reversed().thenComparing(Emp::name)</code>)'])}
${iq('What does “consistent with equals” mean?', `<p><code>compareTo</code> returns 0 exactly when <code>equals</code> is true. Sorted sets and maps use only the comparison, so otherwise they break the Set contract: they may drop elements that are not equal. BigDecimal is the standard example.</p>`)}
${iq('Can you add null to a TreeSet? Objects that are not Comparable?', `<p>null: no with natural order (NPE); yes with a comparator that handles it, such as <code>nullsFirst</code>. Objects that are not Comparable give a ClassCastException at the first <code>add</code>, unless you supply a Comparator.</p>`)}
${iq('What is a red-black tree? Why not an AVL tree?', `<p>A self-balancing binary search tree with coloured nodes. Rules: the root is black, a red node has no red child, and every path down has the same number of black nodes. So the height is at most about 2·log₂(n+1). AVL trees are more strictly balanced: slightly faster lookups, more rotations on updates. Red-black is the usual compromise for general libraries.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m15-p-seq', 'Longest consecutive sequence', `<p>For <code>[100, 4, 200, 1, 3, 2]</code> the answer is 4 (1, 2, 3, 4). O(n), so no sorting.</p>`, code`
import java.util.*;

public class Main {
    static int longest(int... a) {
        Set<Integer> s = new HashSet<>();
        for (int x : a) s.add(x);
        int best = 0;
        for (int x : s) {
            if (s.contains(x - 1)) continue;            // not the start of a run
            int end = x;
            while (s.contains(end + 1)) end++;
            best = Math.max(best, end - x + 1);
        }
        return best;
    }
    public static void main(String[] args) {
        System.out.println(longest(100, 4, 200, 1, 3, 2) + " " + longest(0, 0, 1, -1) + " " + longest());
    }
}`, { num: 'P1', sub: 'HashSet, LeetCode 128', level: 'medium', hint: '<p>Count only from numbers that <b>start</b> a run.</p>', explain: '<p>The inner loop looks like O(n²), but it runs only from the start of each run, so each number is visited at most twice. Without the <code>continue</code> it would be O(n²) for one long run.</p>' })}
${prob('m15-p-board', 'A leaderboard', `<p>Keep players sorted by score (high first), then name. Support: add or change a score, the top k, and a player’s rank. A player appears only once.</p>`, code`
import java.util.*;

class Leaderboard {
    private record Entry(String name, int score) { }
    private final Map<String, Entry> byName = new HashMap<>();
    private final TreeSet<Entry> sorted = new TreeSet<>(
        Comparator.comparingInt(Entry::score).reversed().thenComparing(Entry::name));
    void add(String name, int points) {
        Entry old = byName.get(name);
        if (old != null) sorted.remove(old);                    // remove BEFORE changing the key
        Entry now = new Entry(name, points + (old == null ? 0 : old.score()));
        byName.put(name, now);
        sorted.add(now);
    }
    List<String> top(int k) { return sorted.stream().limit(k).map(e -> e.name() + ":" + e.score()).toList(); }
    int rank(String name) {
        Entry e = byName.get(name);
        return e == null ? -1 : sorted.headSet(e).size() + 1;   // simple, but O(n)
    }
}
public class Main {
    public static void main(String[] args) {
        Leaderboard b = new Leaderboard();
        b.add("Rafi", 50); b.add("Mitu", 70); b.add("Abir", 50); b.add("Tania", 20);
        System.out.println(b.top(3) + " rank of Rafi " + b.rank("Rafi"));
        b.add("Rafi", 30);
        System.out.println(b.top(9) + " rank of Rafi " + b.rank("Rafi") + " " + b.rank("Nobody"));
    }
}`, { num: 'P2', sub: 'TreeSet + HashMap, safe key changes', level: 'medium', explain: '<p>Without the name as a second key, Rafi and Abir (both 50) would be “the same”, and one would vanish. An element of a TreeSet must not change while it is inside, so remove, build a new one, add. The size of a <code>headSet</code> view is counted by walking, so <code>rank</code> is O(n): say so before the interviewer does.</p>' })}
${prob('m15-p-version', 'Sort version numbers', `<p>Sort <code>"1.10", "1.2", "1.2.0", "1.0.1"</code> as versions: 1.10 is newer than 1.2, and 1.2 equals 1.2.0.</p>`, code`
import java.util.*;

public class Main {
    static final Comparator<String> VERSION = (a, b) -> {
        String[] x = a.split("\\."), y = b.split("\\.");
        for (int i = 0; i < Math.max(x.length, y.length); i++) {
            int p = i < x.length ? Integer.parseInt(x[i]) : 0, q = i < y.length ? Integer.parseInt(y[i]) : 0;
            if (p != q) return Integer.compare(p, q);
        }
        return 0;
    };
    public static void main(String[] args) {
        List<String> v = new ArrayList<>(List.of("1.10", "1.2", "2.0", "1.2.0", "1.0.1"));
        Collections.sort(v);
        System.out.println("as text     " + v);
        v.sort(VERSION);
        System.out.println("as versions " + v);
        System.out.println(VERSION.compare("1.2", "1.2.0") + " " + Collections.max(v, VERSION));
        Set<String> set = new TreeSet<>(VERSION);
        set.addAll(v);
        System.out.println(set);
    }
}`, { num: 'P3', sub: 'custom comparator, LeetCode 165', level: 'medium', explain: '<p>Text order compares characters, so “1.10” &lt; “1.2”. This comparator is not consistent with equals (“1.2” and “1.2.0”), which is why the TreeSet keeps only one of them. Here that is what we want.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Explain <code>HashSet.add</code> in terms of HashMap.</li>
<li>Choose between the three sets, and say what “duplicate” means to each.</li>
<li>Use floor, ceiling, headSet and subSet correctly.</li>
<li>Write a comparator with two keys, one descending, and null handling, without looking.</li>
<li>Explain the two traps: subtraction, and <code>reversed()</code> at the end of a chain.</li>
<li>Explain why a TreeSet can “lose” elements.</li></ul>
${J.doneButton('jm-15')}`
      }
    ]
  });
})();

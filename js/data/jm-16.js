// Java Mastery · Module 16: maps and HashMap internals.
(function () {
  const { code, page, T } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;
  const S = (l, n, ...o) => ({ l, n, o });

  Qz.jm16a = { q: '<p>Two different keys have the same hash code. What happens in a HashMap?</p>', opts: ['the second replaces the first', 'both are kept in the same bucket', 'an exception is thrown', 'the map resizes'], ans: 1, why: '<p>This is a collision. Both entries are stored in the same bucket as a linked list (or a tree if it gets long). <code>equals</code> tells them apart. Only an <b>equal</b> key replaces a value.</p>' };
  Qz.jm16b = { q: '<p>A default HashMap (capacity 16, load factor 0.75). Which <code>put</code> of a new key triggers the first resize?</p>', opts: ['the 12th', 'the 13th', 'the 16th', 'the 17th'], ans: 1, why: '<p>The threshold is 16 × 0.75 = 12. After an insertion the map checks <code>++size &gt; threshold</code>, so the 13th entry makes it double to 32.</p>' };
  Qz.jm16c = { q: '<p><code>map.get(k)</code> returned null. What do you know?</p>', opts: ['the key is not in the map', 'the value is null', 'either of the two', 'the map is empty'], ans: 2, why: '<p>A HashMap allows null values, so null is ambiguous. <code>containsKey</code> tells you. ConcurrentHashMap forbids null exactly because of this: between <code>get</code> and <code>containsKey</code> another thread could change the map.</p>' };

  const T16 = Array(16).fill('null');
  T('jm16-put', {
    code: code`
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
}`,
    expect: '3\nnull\n3',
    steps: [
      S('Map<String, Integer> m = new HashMap<>();', 'No table yet: it is created at the first <code>put</code>.', ['call', 'main()'], ['new', 'm', 'HashMap', { table: 'null', size: '0' }], ['v', 'm', '@m']),
      S('m.put("Aa", 1);', 'First put: a table with <b>16</b> buckets, resize threshold 12.', ['arr', 't', 'Node', T16], ['f', 'm', 'table', '@t']),
      S('m.put("Aa", 1);', '<code>"Aa".hashCode()</code> = 2112. Spread: h ^ (h &gt;&gt;&gt; 16) = 2112. Bucket = 2112 &amp; 15 = <b>0</b>. It is empty, so a new node goes there.', ['new', 'n1', 'Node', { hash: '2112', key: '"Aa"', value: '1', next: 'null' }], ['f', 't', 0, '@n1'], ['f', 'm', 'size', '1']),
      S('m.put("C", 2);', '<code>"C".hashCode()</code> = 67. 67 &amp; 15 = <b>3</b>. Another empty bucket.', ['new', 'n2', 'Node', { hash: '67', key: '"C"', value: '2', next: 'null' }], ['f', 't', 3, '@n2'], ['f', 'm', 'size', '2']),
      S('m.put("BB", 3);', '<code>"BB".hashCode()</code> is <b>also 2112</b>: a collision. Bucket 0 is taken. Compare with the node there: same hash, but <code>"BB".equals("Aa")</code> is false. So the new node is linked at the <b>end</b> of the list.', ['new', 'n3', 'Node', { hash: '2112', key: '"BB"', value: '3', next: 'null' }], ['f', 'n1', 'next', '@n3'], ['f', 'm', 'size', '3']),
      S('m.put("Aa", 9);', 'Bucket 0, first node: same hash and <code>equals</code> is true. The key exists, so only the <b>value</b> is replaced. The size does not change, and <code>put</code> returns the old value 1.', ['f', 'n1', 'value', '9']),
      S('System.out.println(m.get("BB"));', 'Bucket 0 → node “Aa”: hash equal, equals false → <code>next</code> → node “BB”: equal. Found.', ['p', '3']),
      S('System.out.println(m.get("Zz"));', 'hash 2912 → 2912 &amp; 15 = 0 → both nodes have a different stored hash, so <code>equals</code> is not even called. End of the list: null.', ['p', 'null']),
      S('System.out.println(m.size());', '', ['p', '3'])
    ]
  });

  page('jm-16', {
    title: 'Module 16 · Maps and HashMap internals',
    intro: `<p>“How does HashMap work internally?” is the most famous Java interview question. This module gives you the complete answer, from <code>hashCode</code> to treeification, and then the maps and methods you use every day.</p>
${note('By the end you can explain', `<ul><li>put and get, step by step</li><li>why the capacity is a power of two, and what hash spreading does</li><li>collisions, resizing and treeification</li><li>what makes a good key, and why keys must not change</li><li>the modern methods: <code>merge</code>, <code>computeIfAbsent</code>…</li><li>LinkedHashMap, TreeMap, ConcurrentHashMap and the special maps</li><li>an LRU cache, and your own HashMap</li></ul>`)}`,
    sections: [
      {
        id: 'inside', title: 'put and get, step by step',
        html: `<p>A HashMap is an <b>array of buckets</b>. Each bucket is empty, or holds a linked list of nodes, or a red-black tree of nodes. A node stores <code>hash, key, value, next</code>.</p>
<div data-trace="jm16-put"></div>
<p><b>put(key, value):</b></p>
<ol><li>Compute <code>h = key.hashCode()</code> and spread it: <code>hash = h ^ (h &gt;&gt;&gt; 16)</code>. A null key gets hash 0.</li>
<li>If there is no table, create one (16 buckets).</li>
<li>Bucket index: <code>(n - 1) &amp; hash</code>.</li>
<li>Bucket empty → put a new node there.</li>
<li>Otherwise walk the bucket. If a node has the same hash <b>and</b> (<code>==</code> or <code>equals</code>) → replace its value and return the old one.</li>
<li>No match → add a node at the end. If the bucket now holds more than 8 nodes, turn it into a tree (if the table has at least 64 buckets; otherwise double the table instead).</li>
<li>If <code>++size &gt; capacity × loadFactor</code> → double the table.</li></ol>
<p><b>get(key)</b> does steps 1, 3 and 5: average O(1); O(log n) in the worst case with a tree of comparable keys.</p>
<div data-widget="quiz" data-id="jm16a"></div>`
      },
      {
        id: 'why', title: 'The design decisions behind it',
        html: `${note('Why is the capacity always a power of two?', `<p>For n = 2<sup>k</sup>, <code>hash &amp; (n - 1)</code> equals <code>hash % n</code> for non-negative numbers, is much faster than a division, and is never negative. It also makes resizing cheap (below). <code>new HashMap&lt;&gt;(17)</code> therefore creates 32 buckets.</p>`)}
${note('Why spread the hash with h ^ (h >>> 16)?', `<p>With 16 buckets, only the last 4 bits decide the bucket. Keys whose hash codes differ only in the high bits would all collide. XOR mixes the upper half into the lower half: one cheap step against a common weakness.</p>`)}
${run('m16-index', code`
public class Main {
    static int spread(int h) { return h ^ (h >>> 16); }
    public static void main(String[] args) {
        int[] hashes = {0x10000, 0x20000, 0x30000, -7};
        for (int h : hashes)
            System.out.println(String.format("%08x", h) + "  without spreading: " + (h & 15) + "  with: " + (spread(h) & 15) + "  %: " + (h % 16));
        for (String k : new String[]{"Aa", "BB", "C", "Zz"})
            System.out.println(k + " hash " + k.hashCode() + " bucket " + (spread(k.hashCode()) & 15) + " of 16, " + (spread(k.hashCode()) & 31) + " of 32");
    }
}`, { note: '<p>The first three hashes differ only in high bits: without spreading they all land in bucket 0. The fourth row shows why plain <code>%</code> would not do: for a negative hash it gives a negative index.</p>' })}
<h3>Resizing</h3>
<div data-widget="quiz" data-id="jm16b"></div>
<ul><li>The <b>load factor</b> 0.75 balances space and time. Lower: fewer collisions, more empty buckets. Higher: the opposite.</li>
<li>Doubling adds one bit to the index. So each node either stays in bucket <code>j</code> or moves to <code>j + oldCapacity</code>, depending on that single bit. Hash codes are not computed again: they are stored in the nodes.</li>
<li>A resize is O(n). If you know the number of entries, use <code>HashMap.newHashMap(1000)</code> (Java 19+). Note that <code>new HashMap&lt;&gt;(1000)</code> gives <b>capacity</b> 1024 and resizes after 768 entries.</li></ul>
<h3>Treeification (since Java 8)</h3>
<p>When one bucket passes 8 nodes in a table of at least 64 buckets, its list becomes a red-black tree, so the worst case is O(log n) rather than O(n). When it shrinks to 6 or fewer during a resize, it becomes a list again. With good hash codes this practically never happens: the source code comment gives a probability of about 6 in 100 million for 8 nodes in one bucket. It mainly protects against bad <code>hashCode</code> methods and against attackers who send many colliding keys.</p>
${run('m16-collide', code`
import java.util.*;

public class Main {
    static int compares;
    static final class Bad implements Comparable<Bad> {
        final int id;
        Bad(int id) { this.id = id; }
        @Override public int hashCode() { return 7; }                   // every key in one bucket
        @Override public boolean equals(Object o) { compares++; return o instanceof Bad b && b.id == id; }
        @Override public int compareTo(Bad b) { compares++; return Integer.compare(id, b.id); }
    }
    public static void main(String[] args) {
        Map<Bad, Integer> m = new HashMap<>();
        for (int i = 0; i < 1000; i++) m.put(new Bad(i), i);
        compares = 0;
        System.out.println(m.get(new Bad(777)) + " found, few comparisons: " + (compares < 50));
        System.out.println("a list would need " + 778);
    }
}`, { note: '<p>1000 keys with the same hash still work, and the tree finds one with a handful of comparisons instead of hundreds. This helps only if the keys are <code>Comparable</code>. If they are not, the tree has nothing to order them by, and searches can be slow again.</p>' })}`
      },
      {
        id: 'keys', title: 'What makes a good key',
        html: `<ul><li>Immutable, or at least never changed while in the map. A changed key sits in the wrong bucket and cannot be found (step through the visualiser in <a href="#/learn/jm-09">Module 9</a>).</li>
<li>Correct <code>equals</code> and <code>hashCode</code> over the same fields.</li>
<li>A hash code that spreads well.</li></ul>
<p>String, Integer, enums and records of such types are ideal. Arrays are not: they use identity.</p>
${predict('m16-keys', code`
import java.util.*;

public class Main {
    record Point(int x, int y) { }
    public static void main(String[] args) {
        Map<Object, String> m = new HashMap<>();
        m.put(new Point(1, 2), "record");
        m.put(new int[]{1, 2}, "array");
        m.put(List.of(1, 2), "list");
        m.put(null, "null key");
        m.put(1, "Integer");
        m.put(1L, "Long");
        System.out.println(m.get(new Point(1, 2)) + ", " + m.get(new int[]{1, 2}) + ", " + m.get(Arrays.asList(1, 2)));
        System.out.println(m.get(null) + ", " + m.get(1) + ", " + m.get(1L) + ", " + m.get((short) 1));
        System.out.println(m.size());
    }
}`, '<p>Records and Lists compare by contents. The array key can never be found with another array. One null key is allowed (bucket 0). Integer 1, Long 1 and Short 1 are all different keys: a classic bug is <code>Map&lt;Long, …&gt;</code> with <code>map.get(5)</code>, which compiles because <code>get</code> takes an Object, and always returns null.</p>')}`
      },
      {
        id: 'api', title: 'Methods you should use every day',
        html: `<div data-widget="quiz" data-id="jm16c"></div>
${run('m16-api', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> count = new TreeMap<>();
        for (String w : "to be or not to be".split(" ")) count.merge(w, 1, Integer::sum);          // counting
        System.out.println(count);
        Map<Integer, List<String>> byLen = new TreeMap<>();
        for (String w : count.keySet()) byLen.computeIfAbsent(w.length(), k -> new ArrayList<>()).add(w);   // grouping
        System.out.println(byLen);
        System.out.println(count.getOrDefault("xyz", 0) + " " + count.putIfAbsent("to", 99) + " " + count.putIfAbsent("new", 5));
        count.computeIfPresent("be", (k, v) -> v > 1 ? v * 10 : null);
        count.computeIfPresent("or", (k, v) -> null);                 // returning null removes the entry
        count.replaceAll((k, v) -> v + 1);
        System.out.println(count);
        for (Map.Entry<String, Integer> e : count.entrySet()) if (e.getKey().equals("not")) e.setValue(0);
        count.values().removeIf(v -> v > 20);                         // the views write through
        System.out.println(count);
        System.out.println(Collections.max(count.entrySet(), Map.Entry.comparingByValue()).getKey());
    }
}`, { note: '<p>Loop over <code>entrySet()</code> when you need keys and values; <code>keySet()</code> plus <code>get(k)</code> looks every key up a second time.</p>' })}
${trap('getOrDefault and null', `<p><code>getOrDefault</code> returns the default only when the key is <b>missing</b>. If the key is there with a null value, you get null. <code>putIfAbsent</code> and <code>computeIfAbsent</code>, in contrast, treat a null value like a missing key. And <code>int n = map.get(k)</code> throws a NullPointerException for a missing key, because of unboxing.</p>`)}`
      },
      {
        id: 'others', title: 'LinkedHashMap, TreeMap, ConcurrentHashMap and friends',
        html: `<div class="table-wrap"><table><tr><th></th><th>Order</th><th>get / put</th><th>null key / value</th><th>Thread-safe</th></tr>
<tr><td><b>HashMap</b></td><td>none</td><td>O(1)</td><td>one / yes</td><td>no</td></tr>
<tr><td><b>LinkedHashMap</b></td><td>insertion, or last access</td><td>O(1)</td><td>one / yes</td><td>no</td></tr>
<tr><td><b>TreeMap</b></td><td>sorted by key</td><td>O(log n)</td><td>no (natural order) / yes</td><td>no</td></tr>
<tr><td><b>ConcurrentHashMap</b></td><td>none</td><td>O(1)</td><td><b>no / no</b></td><td>yes</td></tr>
<tr><td><b>Hashtable</b> (legacy)</td><td>none</td><td>O(1)</td><td>no / no</td><td>yes, one lock for everything</td></tr>
<tr><td><b>EnumMap</b></td><td>enum order</td><td>O(1), an array</td><td>no / yes</td><td>no</td></tr></table></div>
${run('m16-tree', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        NavigableMap<Integer, String> grade = new TreeMap<>(Map.of(80, "A", 70, "B", 60, "C", 0, "F"));
        for (int m : new int[]{95, 80, 65, 10}) System.out.print(grade.floorEntry(m).getValue() + " ");
        System.out.println(grade.firstKey() + " " + grade.headMap(70) + " " + grade.descendingMap());

        Map<String, Integer> lru = new LinkedHashMap<>(16, 0.75f, true) {      // true = access order
            @Override protected boolean removeEldestEntry(Map.Entry<String, Integer> e) { return size() > 2; }
        };
        lru.put("a", 1); lru.put("b", 2);
        lru.get("a");                      // a becomes the most recently used
        lru.put("c", 3);                   // b is the eldest now, so it goes
        System.out.println(lru);
        Map<String, Integer> id = new IdentityHashMap<>();
        id.put(new String("k"), 1); id.put(new String("k"), 2);
        System.out.println(id.size());     // compares keys with ==
    }
}`, { note: '<p><code>floorEntry</code> on a TreeMap is the clean way to map ranges to values: no chain of ifs. A LinkedHashMap in access order with <code>removeEldestEntry</code> is a complete LRU cache in three lines.</p>' })}
<p><b>WeakHashMap:</b> an entry disappears once its key is not referenced anywhere else. Useful for extra data attached to objects you do not own.</p>
${note('How ConcurrentHashMap works', `<ul><li>Same structure: table, lists, trees.</li>
<li><b>Reads take no lock.</b> The fields are volatile, so readers see completed writes.</li>
<li>Writing into an empty bucket uses one atomic <b>CAS</b> instruction. Writing into a used bucket locks only <b>that bucket’s</b> first node. (Java 7 used 16 lock “segments”; many old answers still describe that.)</li>
<li>Several threads can help with a resize at the same time.</li>
<li><code>size()</code> is an estimate while others write.</li>
<li>Single methods are atomic, sequences are not: use <code>merge</code> and <code>computeIfAbsent</code> rather than get-then-put.</li></ul>`)}
${run('m16-chm', code`
import java.util.*;
import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Map<String, Integer> hits = new ConcurrentHashMap<>();
        Thread[] ts = new Thread[4];
        for (int t = 0; t < 4; t++) {
            ts[t] = new Thread(() -> { for (int i = 0; i < 5000; i++) hits.merge("page", 1, Integer::sum); });
            ts[t].start();
        }
        for (Thread t : ts) t.join();
        System.out.println(hits);
        try { hits.put("x", null); } catch (NullPointerException e) { System.out.println("no null values"); }
    }
}`, { note: '<p>Always 20000. With <code>hits.put("page", hits.get("page") + 1)</code> updates would be lost even in a ConcurrentHashMap, because another thread can act between the two calls. With a plain HashMap, updates get lost and the structure itself can be damaged.</p>' })}`
      },
      {
        id: 'drills', title: '🎯 Drills: predict the output', html: `<p>Write the output on paper first. Then open the answer.</p>
${predict('m16-d1', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> m = new HashMap<>();
        System.out.println(m.put("a", 1) + " " + m.put("a", 2));
        System.out.println(m.merge("a", 5, (x, y) -> null) + " " + m.containsKey("a"));
        System.out.println(m.computeIfAbsent("b", k -> null) + " " + m.containsKey("b"));
        m.put("c", null);
        System.out.println(m.getOrDefault("c", 9) + " " + m.putIfAbsent("c", 3) + " " + m.get("c"));
    }
}`, '<p><code>put</code> returns the old value. A merge function that returns null <b>removes</b> the entry. <code>computeIfAbsent</code> stores nothing when the function returns null. For <code>getOrDefault</code> a key with a null value counts as present; for <code>putIfAbsent</code> it counts as absent.</p>')}
${predict('m16-d2', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> m = new HashMap<>(Map.of("a", 1, "b", 2));
        for (String k : m.keySet()) m.put(k, 0);
        System.out.println(m);
        try { for (String k : m.keySet()) m.put(k + "x", 0); }
        catch (ConcurrentModificationException e) { System.out.println("new keys: not allowed"); }
        m.clear(); m.put("a", 1); m.put("b", 2);
        m.keySet().remove("a");
        m.values().remove(2);
        System.out.println(m + " " + m.equals(new TreeMap<>()));
        try { m.keySet().add("z"); } catch (UnsupportedOperationException e) { System.out.println("no value for z"); }
    }
}`, '<p>Replacing the value of an existing key is not a structural change, so it is fine while iterating. Adding a key is not. <code>keySet()</code> and <code>values()</code> are views: removing works, adding cannot, because there would be no value.</p>')}
${predict('m16-d3', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<Character, Integer> m = new TreeMap<>();
        for (char ch : "hello".toCharArray()) m.merge(ch, 1, Integer::sum);
        System.out.println(m + " " + m.get('l') + " " + m.get("l".charAt(0)));
        Map<Object, String> o = new HashMap<>();
        o.put('a' + 1, "int"); o.put((char) ('a' + 1), "char");
        System.out.println(o.get('b') + " " + o.get(98) + " " + o.size());
        Map<Double, String> d = new HashMap<>();
        d.put(0.0, "plus"); d.put(-0.0, "minus"); d.put(Double.NaN, "nan");
        System.out.println(d.size() + " " + d.get(0.0 / 0) + " " + d.get(0.1 + 0.2) + " " + (0.0 == -0.0));
    }
}`, '<p><code>&#39;a&#39; + 1</code> is an int: a different key type. With Double keys, <code>equals</code> differs from <code>==</code>: 0.0 and −0.0 are different keys, and NaN equals itself. Computed doubles make bad keys anyway.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('How does HashMap work internally?', `<p>It is an array of buckets. <code>put</code> takes the key’s hashCode, mixes the high bits into the low bits, and uses <code>(n-1) &amp; hash</code> as the index. An empty bucket gets a new node. Otherwise it walks the bucket comparing hash and then equals: a match replaces the value, no match appends a node. More than 8 nodes in a bucket (with at least 64 buckets) become a red-black tree. When size exceeds capacity × 0.75, the table doubles. <code>get</code> follows the same path. Average O(1), worst case O(log n) with trees.</p>`, ['Why a power of two?', 'Why 0.75?', 'What changed in Java 8? (Trees; new nodes at the tail rather than the head; a simpler hash function.)', 'What is the initial capacity? When is the table allocated? (16, at the first put.)'])}
${iq('What happens if two keys have the same hash code?', `<p>They go to the same bucket and are stored side by side. <code>equals</code> separates them. Equal hash is a collision; equal hash <b>and</b> equals is the same key. Many collisions make access slower, never wrong.</p>`, ['Can two keys with different hash codes share a bucket? (Yes: only the low bits choose it.)'])}
${iq('What if you modify a key after inserting it into a HashMap?', `<p>If the change affects <code>hashCode</code>, the entry stays in its old bucket while lookups go to another. <code>get</code>, <code>containsKey</code> and <code>remove</code> fail; the entry is still counted and seen when iterating, so it leaks. Use immutable keys. To change one: remove, change, put again.</p>`)}
${iq('HashMap vs Hashtable vs ConcurrentHashMap?', `<p>HashMap: not synchronized, allows null. Hashtable: legacy, one lock for every operation, no null. ConcurrentHashMap: reads without locks, writes lock one bucket, no null, iterators never throw ConcurrentModificationException, and atomic methods such as <code>merge</code>.</p>`, ['What is wrong with Collections.synchronizedMap? (One lock for everything; manual locking to iterate.)', 'Why no null? (get() == null would be ambiguous, and you could not check safely.)'])}
${iq('HashMap vs TreeMap vs LinkedHashMap?', `<p>No order, O(1). Sorted keys, O(log n), with range methods. Insertion or access order, O(1), with a linked list through all entries.</p>`)}
${iq('What went wrong with HashMap and threads in old versions?', `<p>Before Java 8, two threads resizing at once could turn a bucket’s list into a cycle, and the next <code>get</code> ran forever at 100% CPU. Java 8 changed the insertion order and removed that case, but HashMap is still not thread-safe: updates can be lost.</p>`)}
${iq('How would you design a good hashCode?', `<p>Use the same fields as equals, combine with <code>31 * h + field</code> or <code>Objects.hash</code>, and prefer immutable fields. For most value classes, a record does it for you.</p>`)}
${iq('Design an LRU cache.', `<p>A HashMap from key to node plus a doubly linked list in order of use. <code>get</code>: find the node, move it to the front. <code>put</code>: add at the front; if over capacity, remove the last node and its key. All O(1). In Java, a LinkedHashMap with access order does the same. Offer both; you will be asked to write the first (P2).</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m16-p-sums', 'Two sum, and the number of subarrays with sum k', `<p>(a) Return the indexes of two numbers that add up to the target, in O(n). (b) Count the subarrays whose sum is k. Numbers may be negative.</p>`, code`
import java.util.*;

public class Main {
    static int[] twoSum(int[] a, int target) {
        Map<Integer, Integer> seen = new HashMap<>();             // value -> index
        for (int i = 0; i < a.length; i++) {
            Integer j = seen.get(target - a[i]);
            if (j != null) return new int[]{j, i};
            seen.put(a[i], i);                                    // after the check: never pair with itself
        }
        return new int[0];
    }
    static int subarrays(int[] a, int k) {
        Map<Integer, Integer> prefix = new HashMap<>(Map.of(0, 1));   // the empty prefix
        int sum = 0, count = 0;
        for (int x : a) {
            sum += x;
            count += prefix.getOrDefault(sum - k, 0);
            prefix.merge(sum, 1, Integer::sum);
        }
        return count;
    }
    public static void main(String[] args) {
        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)) + Arrays.toString(twoSum(new int[]{3, 3}, 6)) + Arrays.toString(twoSum(new int[]{3}, 6)));
        System.out.println(subarrays(new int[]{1, 1, 1}, 2) + " " + subarrays(new int[]{3, 4, 7, 2, -3, 1, 4, 2}, 7) + " " + subarrays(new int[]{0, 0}, 0));
    }
}`, { num: 'P1', sub: 'the two most common map patterns', level: 'medium', hint: '<p>(b) A subarray sum is the difference of two prefix sums. For the current prefix, how many earlier prefixes were exactly k smaller?</p>', explain: '<p>Both trade memory for time: remember what you have seen, and ask the map instead of looping again. A sliding window does not work for (b) when numbers may be negative.</p>' })}
${prob('m16-p-lru', 'LRU cache from scratch', `<p>Capacity n; <code>get</code> and <code>put</code> in O(1). Without LinkedHashMap.</p>`, code`
import java.util.*;

class LruCache<K, V> {
    private static class Node<K, V> {
        final K key; V value; Node<K, V> prev, next;
        Node(K k, V v) { key = k; value = v; }
    }
    private final int capacity;
    private final Map<K, Node<K, V>> map = new HashMap<>();
    private final Node<K, V> head = new Node<>(null, null), tail = new Node<>(null, null);
    LruCache(int capacity) {
        if (capacity < 1) throw new IllegalArgumentException("capacity " + capacity);
        this.capacity = capacity; head.next = tail; tail.prev = head;
    }
    V get(K k) {
        Node<K, V> n = map.get(k);
        if (n == null) return null;
        unlink(n); addFirst(n);
        return n.value;
    }
    void put(K k, V v) {
        Node<K, V> n = map.get(k);
        if (n != null) { n.value = v; unlink(n); addFirst(n); return; }
        if (map.size() == capacity) { Node<K, V> old = tail.prev; unlink(old); map.remove(old.key); }
        n = new Node<>(k, v);
        map.put(k, n); addFirst(n);
    }
    private void unlink(Node<K, V> n) { n.prev.next = n.next; n.next.prev = n.prev; }
    private void addFirst(Node<K, V> n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }
    @Override public String toString() {
        StringJoiner sj = new StringJoiner(", ", "[", "]");
        for (Node<K, V> n = head.next; n != tail; n = n.next) sj.add(n.key + "=" + n.value);
        return sj.toString();
    }
}
public class Main {
    public static void main(String[] args) {
        LruCache<String, Integer> c = new LruCache<>(2);
        c.put("a", 1); c.put("b", 2);
        c.get("a");
        c.put("c", 3);
        System.out.println(c + " " + c.get("b"));
        c.put("a", 10); c.put("d", 4);
        System.out.println(c + " " + c.get("c"));
    }
}`, { num: 'P2', sub: 'hash map + linked list, LeetCode 146', level: 'advanced', explain: '<p>The map finds a node in O(1), and the doubly linked list removes it in O(1) because the node knows both neighbours. The node must store its <b>key</b>, or you could not remove the evicted entry from the map. It is not thread-safe: even <code>get</code> changes the list.</p>' })}
${prob('m16-p-map', 'Write your own HashMap', `<p>Generic <code>MyMap&lt;K, V&gt;</code> with <code>put</code>, <code>get</code>, <code>remove</code>, chaining and resizing. Null keys allowed. (Trees not required.)</p>`, code`
import java.util.*;

class MyMap<K, V> {
    private static class Node<K, V> {
        final int hash; final K key; V value; Node<K, V> next;
        Node(int h, K k, V v, Node<K, V> n) { hash = h; key = k; value = v; next = n; }
    }
    @SuppressWarnings("unchecked") private Node<K, V>[] table = (Node<K, V>[]) new Node[4];
    private int size;
    private static int hash(Object k) { int h = k == null ? 0 : k.hashCode(); return h ^ (h >>> 16); }
    private Node<K, V> find(Object k) {
        int h = hash(k);
        for (Node<K, V> n = table[h & (table.length - 1)]; n != null; n = n.next)
            if (n.hash == h && Objects.equals(n.key, k)) return n;
        return null;
    }
    V get(Object k) { Node<K, V> n = find(k); return n == null ? null : n.value; }
    V put(K k, V v) {
        Node<K, V> n = find(k);
        if (n != null) { V old = n.value; n.value = v; return old; }
        if (size + 1 > table.length * 3 / 4) resize();
        int h = hash(k), i = h & (table.length - 1);          // after resize: the index may have changed
        table[i] = new Node<>(h, k, v, table[i]);
        size++;
        return null;
    }
    V remove(Object k) {
        int h = hash(k), i = h & (table.length - 1);
        for (Node<K, V> n = table[i], prev = null; n != null; prev = n, n = n.next)
            if (n.hash == h && Objects.equals(n.key, k)) {
                if (prev == null) table[i] = n.next; else prev.next = n.next;
                size--;
                return n.value;
            }
        return null;
    }
    @SuppressWarnings("unchecked") private void resize() {
        Node<K, V>[] old = table;
        table = (Node<K, V>[]) new Node[old.length * 2];
        for (Node<K, V> n : old)
            while (n != null) {
                Node<K, V> next = n.next;                     // save it before relinking
                int i = n.hash & (table.length - 1);
                n.next = table[i]; table[i] = n;
                n = next;
            }
    }
    int size() { return size; }
    int buckets() { return table.length; }
}
public class Main {
    public static void main(String[] args) {
        MyMap<String, Integer> m = new MyMap<>();
        m.put("Aa", 1); m.put("BB", 2); m.put(null, 3);
        System.out.println(m.put("Aa", 10) + " " + m.get("Aa") + " " + m.get("BB") + " " + m.get(null) + " " + m.get("?"));
        System.out.println(m.remove("BB") + " " + m.remove("BB") + " " + m.get("Aa") + " size " + m.size());
        Map<Integer, Integer> real = new HashMap<>();
        MyMap<Integer, Integer> mine = new MyMap<>();
        Random r = new Random(1);
        for (int i = 0; i < 100_000; i++) {                   // compare with the real one
            int k = r.nextInt(2000) - 1000, op = r.nextInt(3);
            Integer x = op == 0 ? real.put(k, i) : op == 1 ? real.get(k) : real.remove(k);
            Integer y = op == 0 ? mine.put(k, i) : op == 1 ? mine.get(k) : mine.remove(k);
            if (!Objects.equals(x, y)) throw new AssertionError("differs at step " + i);
        }
        System.out.println("100000 random operations agree, size " + (mine.size() == real.size()) + ", buckets " + mine.buckets());
    }
}`, { num: 'P3', sub: 'the interview answer in code', level: 'advanced', explain: '<p>Checking against the real HashMap with random operations is a very strong test for little work: use this trick for any data structure you write. Typical bugs it finds: an index computed before the resize, or losing nodes because <code>next</code> was overwritten.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Answer “How does HashMap work?” for two minutes without notes, including Java 8 changes.</li>
<li>Compute a bucket index by hand from a hash code.</li>
<li>Explain power-of-two sizes, spreading, load factor and treeification, each with its reason.</li>
<li>Explain collisions, and the changed-key problem.</li>
<li>Use merge, computeIfAbsent and entrySet by habit.</li>
<li>Compare the five main maps, including null rules.</li>
<li>Explain why ConcurrentHashMap is faster than Hashtable.</li>
<li>Write an LRU cache and a simple HashMap from an empty file.</li></ul>
<p>Three collection traps on the <a href="#/mastery">roadmap</a> are answered here. That completes the Collections phase.</p>
${J.doneButton('jm-16')}`
      }
    ]
  });
})();

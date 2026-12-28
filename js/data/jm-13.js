// Java Mastery · Module 13: collections fundamentals and iteration.
(function () {
  const { code, page, T } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;
  const S = (l, n, ...o) => ({ l, n, o });

  Qz.jm13a = { q: '<p>Which of these is <b>not</b> a subtype of <code>Collection</code>?</p>', opts: ['<code>Set</code>', '<code>Deque</code>', '<code>Map</code>', '<code>List</code>'], ans: 2, why: '<p>A Map holds key–value pairs, so methods like <code>add(E)</code> make no sense for it. It is part of the framework but has its own root. It gives you collections through <code>keySet()</code>, <code>values()</code> and <code>entrySet()</code>.</p>' };
  Qz.jm13b = { q: '<p>How do you safely remove all even numbers from an ArrayList?</p>', opts: ['<code>for (Integer x : list) if (x % 2 == 0) list.remove(x);</code>', '<code>list.removeIf(x -&gt; x % 2 == 0);</code>', '<code>for (int i = 0; i &lt; list.size(); i++) if (list.get(i) % 2 == 0) list.remove(i);</code>', 'any of them'], ans: 1, why: '<p>The first usually throws ConcurrentModificationException. The third skips the element after each removed one, because everything shifts left. <code>removeIf</code> is correct, short, and O(n). <code>Iterator.remove()</code> works too.</p>' };
  Qz.jm13c = { q: '<p><code>List&lt;Integer&gt; v = Collections.unmodifiableList(src);</code> and then <code>src.add(4);</code>. What does v show?</p>', opts: ['the old contents', 'the new contents, with 4', 'an exception when reading', 'compile error'], ans: 1, why: '<p>It is a <b>view</b>: a read-only window on the same list. For an independent snapshot use <code>List.copyOf(src)</code>.</p>' };

  T('jm13-cme', {
    code: code`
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
}`,
    expect: 'saw a\nsaw b\nCME\n[a, c, d]',
    steps: [
      S('List<String> list = new ArrayList<>', 'An ArrayList counts its structural changes in a field, <code>modCount</code>. (Its starting value here is a simplification.)', ['call', 'main()'], ['arr', 'd', 'String', ['"a"', '"b"', '"c"', '"d"']], ['new', 'l', 'ArrayList', { data: '@d', size: '4', modCount: '0' }], ['v', 'list', '@l']),
      S('for (String s : list) {', 'for-each secretly creates an <b>Iterator</b>. It remembers the modCount it started with, in <code>expectedModCount</code>.', ['new', 'it', 'Iterator', { cursor: '0', expectedModCount: '0' }], ['v', '(iterator)', '@it']),
      S('for (String s : list) {', '<code>next()</code> first checks modCount == expectedModCount: 0 == 0, fine.', ['f', 'it', 'cursor', '1'], ['v', 's', '"a"']),
      S('System.out.println("saw " + s);', '', ['p', 'saw a']),
      S('for (String s : list) {', 'Fine again.', ['f', 'it', 'cursor', '2'], ['v', 's', '"b"']),
      S('if (s.equals("b")) list.remove(s);', 'We remove through the <b>list</b>, not through the iterator. Elements shift left, the size drops, and modCount becomes 1. The iterator does not know.', ['f', 'd', 1, '"c"'], ['f', 'd', 2, '"d"'], ['f', 'd', 3, 'null'], ['f', 'l', 'size', '3'], ['f', 'l', 'modCount', '1']),
      S('System.out.println("saw " + s);', '', ['p', 'saw b']),
      S('for (String s : list) {', '<code>hasNext()</code>: cursor 2 ≠ size 3 → true. <code>next()</code>: modCount 1 ≠ expected 0 → <b>ConcurrentModificationException</b>. No second thread is needed.'),
      S('System.out.println("CME");', '', ['p', 'CME']),
      S('System.out.println(list);', 'The removal itself did happen.', ['p', '[a, c, d]'])
    ]
  });

  page('jm-13', {
    title: 'Module 13 · Collections fundamentals and iteration',
    intro: `<p>This module is the map of the Collections Framework: which interfaces exist, what each promises, how iteration works, and how to choose. The next three modules go inside the most important classes.</p>
${note('By the end you can explain', `<ul><li>the hierarchy, from Iterable to the concrete classes</li><li>Collection vs Collections, and the main methods of both</li><li>Iterator, ListIterator, and what for-each compiles to</li><li>ConcurrentModificationException, fail-fast and weakly consistent iterators</li><li>unmodifiable views, immutable copies, and their null rules</li><li>Queue and Deque with their two families of methods</li><li>which collection to pick for a task, with Big-O</li></ul>`)}`,
    sections: [
      {
        id: 'map', title: 'The hierarchy and how to choose',
        html: `<pre class="out diagram">Iterable
└── Collection
    ├── SequencedCollection (21)
    ├── List    ordered, index, duplicates     ArrayList, LinkedList, (Vector, Stack)
    ├── Set     no duplicates                  HashSet, LinkedHashSet, EnumSet
    │   └── SortedSet ── NavigableSet          TreeSet
    └── Queue   take from one end              PriorityQueue
        └── Deque  both ends                   ArrayDeque, LinkedList

Map (separate root)   key → value              HashMap, LinkedHashMap, EnumMap
└── SortedMap ── NavigableMap                  TreeMap
    ConcurrentMap                              ConcurrentHashMap</pre>
<div class="table-wrap"><table><tr><th>I need…</th><th>Use</th><th>Main costs</th></tr>
<tr><td>a list (default choice)</td><td><code>ArrayList</code></td><td>get O(1), add at end O(1)*, insert in the middle O(n), contains O(n)</td></tr>
<tr><td>unique elements, fast lookup</td><td><code>HashSet</code></td><td>add, contains, remove O(1) on average</td></tr>
<tr><td>unique, in insertion order</td><td><code>LinkedHashSet</code></td><td>same, a little more memory</td></tr>
<tr><td>unique and sorted, or range questions</td><td><code>TreeSet</code></td><td>O(log n)</td></tr>
<tr><td>look up by key</td><td><code>HashMap</code>; <code>LinkedHashMap</code>; <code>TreeMap</code></td><td>O(1); O(1); O(log n)</td></tr>
<tr><td>a stack or a queue</td><td><code>ArrayDeque</code></td><td>both ends O(1)*</td></tr>
<tr><td>always the smallest next</td><td><code>PriorityQueue</code></td><td>offer and poll O(log n), peek O(1)</td></tr>
<tr><td>enum elements or keys</td><td><code>EnumSet</code>, <code>EnumMap</code></td><td>very fast O(1)</td></tr></table></div>
<p class="muted">* amortised: an occasional resize costs O(n), but averaged over many calls it is constant.</p>
<div data-widget="quiz" data-id="jm13a"></div>
${tip('Program to the interface', `<p>Declare <code>List&lt;String&gt; names = new ArrayList&lt;&gt;();</code>. The rest of the code then depends only on what a List promises, and you can change the class in one place. Use the narrowest type that says what you need: a parameter that is only looped over can be <code>Iterable</code> or <code>Collection</code>.</p>`)}`
      },
      {
        id: 'methods', title: 'Collection methods, and the Collections class',
        html: `<p><code>Collection</code> is an <b>interface</b>. <code>Collections</code> is a <b>utility class</b> of static methods.</p>
${run('m13-methods', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> a = new ArrayList<>(List.of(5, 3, 8, 3, 1));
        System.out.println(a.contains(8) + " " + a.indexOf(3) + " " + a.lastIndexOf(3) + " " + a.containsAll(Set.of(1, 5)));
        System.out.println(a.remove(Integer.valueOf(3)) + " " + a);     // first match only
        a.addAll(1, List.of(9, 9));
        a.retainAll(Set.of(9, 8, 1));                                   // intersection
        System.out.println(a);
        Integer[] arr = a.toArray(new Integer[0]);
        System.out.println(arr.length + " " + a.subList(1, 3));
        a.subList(1, 3).clear();                                        // a view: clears part of a
        System.out.println(a);

        List<Integer> b = new ArrayList<>(List.of(4, 1, 3, 2));
        Collections.sort(b);
        System.out.println(b + " " + Collections.binarySearch(b, 3) + " " + Collections.binarySearch(b, 9));
        Collections.reverse(b); Collections.swap(b, 0, 3);
        System.out.println(b + " " + Collections.max(b) + " " + Collections.frequency(List.of(1, 2, 1), 1));
        Collections.shuffle(b, new Random(42));
        Collections.rotate(b, 1);
        System.out.println(b.size() + " " + Collections.nCopies(3, "x") + " " + Collections.disjoint(List.of(1), List.of(2)));
    }
}`, { note: '<p><code>binarySearch</code> needs a sorted list. If the value is missing it returns <code>-(insertion point) - 1</code>: here −5, meaning “would go at index 4”. <code>subList</code> is a view on the original, which makes <code>list.subList(a, b).clear()</code> the way to delete a range.</p>' })}`
      },
      {
        id: 'iterate', title: 'Iterator, ListIterator, for-each',
        html: `<p>An <b>Iterator</b> is an object that walks through a collection: <code>hasNext()</code>, <code>next()</code>, and optionally <code>remove()</code>. for-each is only a short form:</p>
${c(`for (String s : list) use(s);

// is compiled to
for (Iterator<String> it = list.iterator(); it.hasNext(); ) { String s = it.next(); use(s); }
// (for an array it becomes an ordinary index loop)`)}
${run('m13-iter', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> l = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6));
        for (Iterator<Integer> it = l.iterator(); it.hasNext(); )
            if (it.next() % 2 == 0) it.remove();           // removes the element just returned
        System.out.println(l);

        ListIterator<Integer> li = l.listIterator();       // lists only: both directions, set, add
        while (li.hasNext()) {
            int i = li.nextIndex(), v = li.next();
            if (v == 3) { li.set(30); li.add(35); }
            else li.set(v * 10 + i);
        }
        System.out.println(l);
        while (li.hasPrevious()) System.out.print(li.previous() + " ");
        System.out.println();
        Iterator<Integer> it = l.iterator();
        try { it.remove(); } catch (IllegalStateException e) { System.out.println("call next() first"); }
    }
}`)}
<div class="table-wrap"><table><tr><th></th><th>Iterator</th><th>ListIterator</th></tr><tr><td>Works on</td><td>any Collection</td><td>Lists</td></tr><tr><td>Direction</td><td>forward</td><td>both</td></tr><tr><td>Can change</td><td>remove</td><td>remove, set, add</td></tr><tr><td>Knows the index</td><td>no</td><td>yes</td></tr></table></div>`
      },
      {
        id: 'cme', title: 'ConcurrentModificationException and fail-fast',
        html: `<div data-trace="jm13-cme"></div>
<div data-widget="quiz" data-id="jm13b"></div>
${predict('m13-lucky', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> l = new ArrayList<>(List.of("a", "b", "c"));
        for (String s : l) {
            System.out.println("saw " + s);
            if (s.equals("b")) l.remove(s);
        }
        System.out.println(l);
        Map<String, Integer> m = new HashMap<>(Map.of("x", 1, "y", 2));
        for (String k : m.keySet()) m.put(k, 10);
        System.out.println(m);
    }
}`, '<p>A nasty case: removing the <b>second-to-last</b> element causes no exception. After the removal the size is 2 and the cursor is 2, so <code>hasNext()</code> says false and the loop ends quietly. “c” was never seen. That is why the documentation calls fail-fast behaviour “best effort”. Replacing the value of an <b>existing</b> key is not a structural change, so the map loop is fine.</p>')}
<div class="table-wrap"><table><tr><th></th><th>Fail-fast</th><th>“Fail-safe”</th></tr>
<tr><td>Examples</td><td>ArrayList, HashMap, HashSet, TreeMap…</td><td>CopyOnWriteArrayList (snapshot), ConcurrentHashMap (weakly consistent)</td></tr>
<tr><td>On change during iteration</td><td>usually throws ConcurrentModificationException</td><td>never throws</td></tr>
<tr><td>What the iterator sees</td><td>the live collection</td><td>a snapshot, or a mix that may or may not include new changes</td></tr>
<tr><td>Price</td><td>none</td><td>copying on each write, or weaker guarantees</td></tr></table></div>
${run('m13-safe', code`
import java.util.*;
import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> cow = new CopyOnWriteArrayList<>(List.of(1, 2, 3));
        for (int x : cow) if (x == 2) cow.add(99);       // the iterator keeps the old array
        System.out.println(cow);
        Map<Integer, String> chm = new ConcurrentHashMap<>(Map.of(1, "a", 2, "b", 3, "c"));
        for (Integer k : chm.keySet()) if (k == 1) chm.remove(k);
        System.out.println(chm);
        List<Integer> l = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6));
        l.removeIf(x -> x % 2 == 0);
        for (int i = l.size() - 1; i >= 0; i--) if (l.get(i) == 3) l.remove(i);   // backwards is safe too
        System.out.println(l);
    }
}`)}`
      },
      {
        id: 'immutable', title: 'Unmodifiable, immutable, and null rules',
        html: `<div class="table-wrap"><table><tr><th></th><th>add / remove</th><th>set</th><th>null</th><th>Linked to the source?</th></tr>
<tr><td><code>new ArrayList&lt;&gt;(src)</code></td><td>yes</td><td>yes</td><td>yes</td><td>no</td></tr>
<tr><td><code>Arrays.asList(arr)</code></td><td>no</td><td><b>yes</b></td><td>yes</td><td>yes, to the array</td></tr>
<tr><td><code>Collections.unmodifiableList(src)</code></td><td>no</td><td>no</td><td>yes</td><td><b>yes</b>, a view</td></tr>
<tr><td><code>List.of(…)</code>, <code>List.copyOf(src)</code></td><td>no</td><td>no</td><td><b>no: NPE</b></td><td>no</td></tr>
<tr><td><code>stream.toList()</code></td><td>no</td><td>no</td><td>yes</td><td>no</td></tr></table></div>
<div data-widget="quiz" data-id="jm13c"></div>
${predict('m13-of', code`
import java.util.*;

public class Main {
    static void test(String what, Runnable r) {
        try { r.run(); System.out.println(what + ": ok"); }
        catch (RuntimeException e) { System.out.println(what + ": " + e.getClass().getSimpleName()); }
    }
    public static void main(String[] args) {
        test("asList set", () -> Arrays.asList(1, 2).set(0, 9));
        test("asList add", () -> Arrays.asList(1, 2).add(3));
        test("of set", () -> List.of(1, 2).set(0, 9));
        test("of null", () -> List.of(1, null));
        test("of contains(null)", () -> List.of(1).contains(null));
        test("asList null", () -> Arrays.asList(1, null));
        test("Set.of duplicate", () -> Set.of(1, 1));
        test("TreeSet null", () -> new TreeSet<Integer>().add(null));
        test("HashSet null", () -> new HashSet<Integer>().add(null));
        test("ArrayDeque null", () -> new ArrayDeque<Integer>().add(null));
    }
}`, '<p>The modern factories refuse null everywhere, even in <code>contains</code>. <code>Set.of</code> and <code>Map.of</code> refuse duplicates. A TreeSet must compare elements, which fails for null. ArrayDeque uses null to mean “empty”. Also: the order of <code>Set.of</code> and <code>Map.of</code> changes between program runs on purpose, so never rely on it.</p>')}`
      },
      {
        id: 'queue', title: 'Queue, Deque, PriorityQueue',
        html: `<div class="table-wrap"><table><tr><th>Queue operation</th><th>Throws when it fails</th><th>Returns null or false</th></tr>
<tr><td>insert</td><td><code>add(e)</code></td><td><code>offer(e)</code></td></tr><tr><td>take</td><td><code>remove()</code></td><td><code>poll()</code></td></tr><tr><td>look</td><td><code>element()</code></td><td><code>peek()</code></td></tr></table></div>
<div class="table-wrap"><table><tr><th>ArrayDeque as a…</th><th>insert</th><th>take</th><th>look</th></tr>
<tr><td><b>stack</b> (LIFO)</td><td><code>push</code></td><td><code>pop</code></td><td><code>peek</code></td></tr>
<tr><td><b>queue</b> (FIFO)</td><td><code>offer</code> / <code>addLast</code></td><td><code>poll</code> / <code>pollFirst</code></td><td><code>peek</code></td></tr></table></div>
${run('m13-queue', code`
import java.util.*;

public class Main {
    record Task(String name, int priority) { }
    public static void main(String[] args) {
        Deque<Integer> stack = new ArrayDeque<>(), queue = new ArrayDeque<>();
        for (int i = 1; i <= 3; i++) { stack.push(i); queue.offer(i); }
        System.out.println(stack + " " + stack.pop() + "   " + queue + " " + queue.poll());
        System.out.println(new ArrayDeque<Integer>().poll());

        PriorityQueue<Task> pq = new PriorityQueue<>(
            Comparator.comparingInt(Task::priority).reversed().thenComparing(Task::name));
        pq.add(new Task("mail", 1)); pq.add(new Task("fire", 9)); pq.add(new Task("call", 5)); pq.add(new Task("bug", 5));
        while (!pq.isEmpty()) System.out.print(pq.poll().name() + " ");
        System.out.println();
        PriorityQueue<Integer> h = new PriorityQueue<>(List.of(5, 1, 4, 2, 3));
        System.out.println(h + " first " + h.peek());         // NOT sorted when printed or iterated
    }
}`, { note: '<p>A PriorityQueue is a <b>binary heap</b> in an array: the parent of index i is at (i−1)/2, and each parent is ≤ its children. Only the head is guaranteed to be the smallest. To get sorted order, <code>poll</code> repeatedly.</p>' })}
${note('Sequenced collections (Java 21)', `<p>Lists, deques, LinkedHashSet and TreeSet now share <code>getFirst()</code>, <code>getLast()</code>, <code>addFirst()</code>, <code>removeLast()</code> and <code>reversed()</code> (a reversed <b>view</b>). Before, the last element needed <code>list.get(list.size() - 1)</code>, and for a LinkedHashSet a full loop.</p>`)}`
      },
      {
        id: 'drills', title: '🎯 Predict-the-output drills',
        html: `${predict('m13-d1', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> l = new ArrayList<>(List.of(2, 2, 2, 3));
        for (int i = 0; i < l.size(); i++) if (l.get(i) == 2) l.remove(i);
        System.out.println(l);
        List<Integer> big = List.of(1000, 1000);
        System.out.println(big.get(0) == big.get(1));
        System.out.println(big.get(0).equals(big.get(1)));
        List<int[]> odd = Arrays.asList(new int[]{1, 2, 3});
        System.out.println(odd.size());
    }
}`, '<p>Removing at i shifts the next 2 into position i, and then i++ jumps over it: one 2 is left. <code>get</code> returns Integer objects, so <code>==</code> compares references: false above 127 (Module 2). An <code>int[]</code> given to <code>asList</code> is <b>one</b> element.</p>')}
${predict('m13-d2', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> a = new ArrayList<>(List.of(1, 2, 3, 4));
        List<Integer> sub = a.subList(1, 3);
        sub.set(0, 20);
        sub.add(25);
        System.out.println(a + " " + sub);
        a.add(5);
        try { System.out.println(sub.size()); }
        catch (ConcurrentModificationException e) { System.out.println("CME"); }
    }
}`, '<p>Changes through the subList reach the original. But after a structural change to the <b>original</b>, the view is invalid, and even <code>size()</code> throws.</p>')}
${predict('m13-d3', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        System.out.println(List.of(1, 2).equals(new LinkedList<>(List.of(1, 2))));
        System.out.println(new HashSet<>(List.of(1, 2)).equals(new TreeSet<>(List.of(2, 1))));
        System.out.println(List.of(1, 2).equals(List.of(2, 1)) + " " + List.of(1).equals(Set.of(1)));
        System.out.println(new ArrayDeque<>(List.of(1)).equals(new ArrayDeque<>(List.of(1))));
        Set<List<Integer>> s = new HashSet<>();
        List<Integer> k = new ArrayList<>(List.of(1));
        s.add(k);
        k.add(2);
        System.out.println(s + " " + s.contains(k));
    }
}`, '<p>Lists are equal with the same elements in the same order, whatever the class. Sets are equal with the same elements. A List never equals a Set. ArrayDeque does not define <code>equals</code>. The last line is the mutable-key trap from Module 9: the list’s hash changed after it was stored.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Collection vs Collections?', `<p><code>Collection</code> is the root interface of List, Set and Queue. <code>Collections</code> is a class with static helpers: <code>sort</code>, <code>reverse</code>, <code>unmodifiableList</code>, <code>synchronizedList</code>…</p>`)}
${iq('Why does Map not extend Collection?', `<p>Its elements are pairs, and <code>add(E)</code> or <code>contains(E)</code> would be unclear. Its three collection views give access to keys, values and entries.</p>`)}
${iq('What is fail-fast? How is it implemented?', `<p>The collection counts structural changes in <code>modCount</code>; the iterator remembers the value and checks it in <code>next()</code> and <code>remove()</code>. A difference means someone else changed the collection, so it throws ConcurrentModificationException. It is a best-effort bug detector, not a guarantee, and not a thread-safety tool.</p>`, ['Can it happen with one thread? (Yes, that is the usual case.)', 'Why does removing the second-to-last element not throw?', 'How do you remove during iteration? (Iterator.remove or removeIf.)'])}
${iq('Fail-fast vs fail-safe iterators?', `<p>Fail-fast ones work on the live collection and throw on a change. The others work on a snapshot (CopyOnWriteArrayList) or tolerate changes (ConcurrentHashMap is “weakly consistent”) and never throw. “Fail-safe” is an interview word; the documentation does not use it.</p>`)}
${iq('Iterator vs ListIterator vs for-each?', `<p>for-each is the simplest and uses an Iterator inside, but cannot remove. Iterator can remove. ListIterator moves both ways, knows indexes, and can set and add. For lists only.</p>`)}
${iq('Array vs collection?', `<p>Arrays: fixed size, can hold primitives, fast, runtime type checks. Collections: grow, only objects, rich methods, generic. Converting: <code>list.toArray(new String[0])</code>, <code>List.of(arr)</code>, <code>Arrays.asList(arr)</code>.</p>`)}
${iq('How do you make a collection read-only? Thread-safe?', `<p>Read-only: <code>List.copyOf</code> (independent) or <code>Collections.unmodifiableList</code> (a view). Thread-safe: <code>ConcurrentHashMap</code>, <code>CopyOnWriteArrayList</code>, or <code>Collections.synchronizedList</code>, where you must still lock by hand while iterating (Module 20).</p>`)}
${iq('Why ArrayDeque rather than Stack or LinkedList?', `<p><code>Stack</code> extends Vector: every method is synchronized, and you can insert in the middle. LinkedList allocates a node per element. ArrayDeque is a circular array: compact and fast. It does not allow null.</p>`)}
${iq('How does a PriorityQueue work?', `<p>A binary min-heap in an array. <code>offer</code> puts the element at the end and moves it up; <code>poll</code> takes the root, moves the last element there and moves it down: O(log n). <code>peek</code> is O(1); <code>contains</code> and <code>remove(Object)</code> are O(n). For a max-heap pass <code>Comparator.reverseOrder()</code>.</p>`, ['Find the k largest of n numbers. (A min-heap of size k: O(n log k).)'])}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m13-p-brackets', 'Balanced brackets', `<p>Is <code>{[()]}</code> balanced? <code>([)]</code> is not. Ignore other characters. Return the index of the first problem, or −1 if everything is fine.</p>`, code`
import java.util.*;

public class Main {
    static int firstProblem(String s) {
        Deque<Integer> open = new ArrayDeque<>();        // indexes of open brackets
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if ("([{".indexOf(ch) >= 0) open.push(i);
            else {
                int k = ")]}".indexOf(ch);
                if (k < 0) continue;
                if (open.isEmpty() || s.charAt(open.pop()) != "([{".charAt(k)) return i;
            }
        }
        return open.isEmpty() ? -1 : open.peekLast();    // the first one that was never closed
    }
    public static void main(String[] args) {
        for (String t : new String[]{"{[()]}", "([)]", "f(a[1])", "(()", ")", ""})
            System.out.println("\"" + t + "\" " + firstProblem(t));
    }
}`, { num: 'P1', sub: 'stack with ArrayDeque', level: 'basic', explain: '<p>The most recently opened bracket must close first: LIFO. Two cases are often forgotten: a closing bracket with an empty stack, and brackets left open at the end. Storing indexes instead of characters gives a useful error position for free.</p>' })}
${prob('m13-p-topk', 'The k most frequent words', `<p>Return the k most frequent words, most frequent first, ties in alphabetical order. Do better than sorting everything.</p>`, code`
import java.util.*;

public class Main {
    static List<String> topK(String text, int k) {
        Map<String, Integer> count = new HashMap<>();
        for (String w : text.toLowerCase().split("\\W+")) if (!w.isEmpty()) count.merge(w, 1, Integer::sum);
        // "worst first": rare words, and among equals the later in the alphabet
        Comparator<String> worst = Comparator.<String>comparingInt(count::get).thenComparing(Comparator.reverseOrder());
        PriorityQueue<String> heap = new PriorityQueue<>(worst);
        for (String w : count.keySet()) {
            heap.offer(w);
            if (heap.size() > k) heap.poll();            // drop the worst
        }
        LinkedList<String> out = new LinkedList<>();
        while (!heap.isEmpty()) out.addFirst(heap.poll());
        return out;
    }
    public static void main(String[] args) {
        String t = "the cat and the dog and the bird; a cat, a dog!";
        System.out.println(topK(t, 3) + " " + topK(t, 1) + " " + topK("", 2));
    }
}`, { num: 'P2', sub: 'heap of size k, LeetCode 692', level: 'medium', hint: '<p>Keep a heap of only k words, with the <b>worst</b> of them on top.</p>', explain: '<p>O(n log k) rather than O(n log n), and only k words in the heap. The order in the heap is the reverse of the order wanted, so the results come out worst first and are put in front of each other.</p>' })}
${prob('m13-p-window', 'Maximum of every window of size k', `<p>For <code>[1,3,-1,-3,5,3,6,7]</code> and k = 3, return <code>[3,3,5,5,6,7]</code> in O(n).</p>`, code`
import java.util.*;

public class Main {
    static int[] maxWindow(int[] a, int k) {
        if (k <= 0 || k > a.length) throw new IllegalArgumentException("bad k " + k);
        int[] out = new int[a.length - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();           // indexes; their values decrease from front to back
        for (int i = 0; i < a.length; i++) {
            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();          // left the window
            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.pollLast();       // can never be a maximum again
            dq.offerLast(i);
            if (i >= k - 1) out[i - k + 1] = a[dq.peekFirst()];
        }
        return out;
    }
    public static void main(String[] args) {
        System.out.println(Arrays.toString(maxWindow(new int[]{1, 3, -1, -3, 5, 3, 6, 7}, 3)));
        System.out.println(Arrays.toString(maxWindow(new int[]{9, 8, 7}, 1)) + " " + Arrays.toString(maxWindow(new int[]{4, 4}, 2)));
    }
}`, { num: 'P3', sub: 'monotonic deque, LeetCode 239', level: 'advanced', explain: '<p>An element that is older <b>and</b> smaller than a new one can never be the maximum again, so it is dropped. Each index enters and leaves the deque once, which gives O(n) in spite of the inner while loop.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Draw the hierarchy, and place Map correctly.</li>
<li>Pick a collection for a task and state its Big-O.</li>
<li>Write what for-each compiles to.</li>
<li>Explain modCount, and why one thread is enough for a CME.</li>
<li>Remove elements while iterating in three correct ways.</li>
<li>Tell an unmodifiable view from an immutable copy, and list who refuses null.</li>
<li>Use ArrayDeque as a stack and as a queue, and explain why a printed PriorityQueue is not sorted.</li></ul>
${J.doneButton('jm-13')}`
      }
    ]
  });
})();

// Java Mastery · Module 14: lists.
(function () {
  const { code, page, T } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;
  const S = (l, n, ...o) => ({ l, n, o });

  Qz.jm14a = { q: '<p>You need to insert 100,000 elements at the <b>front</b> of a list, one by one. Which is best?</p>', opts: ['<code>ArrayList.add(0, x)</code>', '<code>ArrayDeque.addFirst(x)</code>', '<code>Vector.add(0, x)</code>', 'they are all the same'], ans: 1, why: '<p>An ArrayList moves every element for each insertion: about n²/2 moves in total. ArrayDeque (and LinkedList) add at the front in O(1). If you need a real List, add at the end and call <code>Collections.reverse</code> once.</p>' };
  Qz.jm14b = { q: '<p><code>new ArrayList&lt;&gt;(100).size()</code> is…</p>', opts: ['100', '10', '0', 'it does not compile'], ans: 2, why: '<p>100 is the <b>capacity</b>: room prepared for elements. The size is the number of elements, which is 0. So <code>list.set(0, x)</code> or <code>list.get(0)</code> still throws IndexOutOfBoundsException.</p>' };
  Qz.jm14c = { q: '<p>What is the cost of <code>for (int i = 0; i &lt; list.size(); i++) sum += list.get(i);</code> on a <b>LinkedList</b> with n elements?</p>', opts: ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'], ans: 2, why: '<p>Each <code>get(i)</code> walks from the nearer end, up to n/2 steps. Total: about n²/4. A for-each loop uses the iterator, which remembers its position: O(n).</p>' };

  T('jm14-add', {
    code: code`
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
}`,
    expect: '[X, b, c, d] 4',
    steps: [
      S('List<String> l = new ArrayList<>(3);', 'An ArrayList is an object with an array and a counter. Capacity 3, size 0.', ['call', 'main()'], ['arr', 'd1', 'Object', ['null', 'null', 'null']], ['new', 'l', 'ArrayList', { elementData: '@d1', size: '0' }], ['v', 'l', '@l']),
      S('l.add("a");', 'Write at index <code>size</code>, then size++. O(1).', ['f', 'd1', 0, '"a"'], ['f', 'l', 'size', '1']),
      S('l.add("b");', '', ['f', 'd1', 1, '"b"'], ['f', 'l', 'size', '2']),
      S('l.add("c");', 'The array is now full.', ['f', 'd1', 2, '"c"'], ['f', 'l', 'size', '3']),
      S('l.add("d");', 'No room. A new array is created: 3 + 3/2 = <b>4</b> slots, and the elements are copied. O(n) this time.', ['arr', 'd2', 'Object', ['"a"', '"b"', '"c"', 'null']], ['f', 'l', 'elementData', '@d2']),
      S('l.add("d");', 'Then the add happens as usual. The old array is garbage.', ['f', 'd2', 3, '"d"'], ['f', 'l', 'size', '4']),
      S('l.add(1, "X");', 'Full again: grow to 4 + 4/2 = 6.', ['arr', 'd3', 'Object', ['"a"', '"b"', '"c"', '"d"', 'null', 'null']], ['f', 'l', 'elementData', '@d3']),
      S('l.add(1, "X");', 'Everything from index 1 moves one step right (<code>System.arraycopy</code>), then X is written.', ['f', 'd3', 4, '"d"'], ['f', 'd3', 3, '"c"'], ['f', 'd3', 2, '"b"'], ['f', 'd3', 1, '"X"'], ['f', 'l', 'size', '5']),
      S('l.remove(0);', 'Everything after index 0 moves one step left, and the last slot is set to null so the GC can free the object. The array does <b>not</b> shrink.', ['f', 'd3', 0, '"X"'], ['f', 'd3', 1, '"b"'], ['f', 'd3', 2, '"c"'], ['f', 'd3', 3, '"d"'], ['f', 'd3', 4, 'null'], ['f', 'l', 'size', '4']),
      S('System.out.println(l + " " + l.size());', '', ['p', '[X, b, c, d] 4'])
    ]
  });

  page('jm-14', {
    title: 'Module 14 · Lists: ArrayList, LinkedList, Vector, Stack',
    intro: `<p>“ArrayList or LinkedList?” is probably the most asked collections question. The textbook answer is about Big-O. The good answer also mentions memory and CPU caches, and why ArrayList wins almost every time.</p>
${note('By the end you can explain', `<ul><li>how ArrayList stores elements and grows, and why <code>add</code> is O(1) amortised</li><li>size vs capacity</li><li>how LinkedList works, and when it is really better (rarely)</li><li>why Vector and Stack are legacy</li><li>why ArrayList is not thread-safe, and what to use instead</li><li>sorting lists and the remove(int) / remove(Object) trap</li></ul>`)}`,
    sections: [
      {
        id: 'arraylist', title: 'ArrayList from the inside',
        html: `<div data-trace="jm14-add"></div>
<ul><li><code>new ArrayList&lt;&gt;()</code> starts with an <b>empty</b> array. The first <code>add</code> creates one with 10 slots.</li>
<li>When full, it grows by half: <code>newCapacity = old + (old &gt;&gt; 1)</code>. So 10, 15, 22, 33, 49, 73…</li>
<li><b>Amortised O(1):</b> resizes get rarer as the list grows. For n adds, the total number of copied elements stays below about 3n, so the average per add is constant. If it grew by a fixed amount (say +10), n adds would cost O(n²).</li>
<li>If you know the size, say so: <code>new ArrayList&lt;&gt;(1_000_000)</code> avoids all copies.</li>
<li>It never shrinks by itself; <code>trimToSize()</code> does it.</li>
<li>It implements <code>RandomAccess</code>, a marker telling algorithms that <code>get(i)</code> is fast.</li></ul>
<div data-widget="quiz" data-id="jm14b"></div>
${run('m14-growth', code`
public class Main {
    public static void main(String[] args) {
        int n = 1_000_000;
        long copies = 0; int cap = 10, resizes = 0;
        for (int size = 0; size < n; size++)
            if (size == cap) { copies += size; cap += cap >> 1; resizes++; }       // grow by half
        System.out.println("grow by half: " + resizes + " resizes, " + copies + " copies, " + copies / n + " per add");
        copies = 0; cap = 10; resizes = 0;
        for (int size = 0; size < n; size++)
            if (size == cap) { copies += size; cap += 10; resizes++; }             // grow by a fixed 10
        System.out.println("grow by 10:   " + resizes + " resizes, " + copies + " copies, " + copies / n + " per add");
    }
}`, { note: '<p>This simulates the two strategies and counts the copied elements. Multiplying the capacity is what makes the average constant.</p>' })}`
      },
      {
        id: 'linkedlist', title: 'LinkedList, and the honest comparison',
        html: `<pre class="out diagram">LinkedList  first ─┐                                      ┌─ last
                   ▼                                      ▼
             ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
      null ◄─┤ prev        │◄───┤ prev        │◄───┤ prev        │
             │ item ► "a"  │    │ item ► "b"  │    │ item ► "c"  │
             │        next ├───►│        next ├───►│        next ├─► null
             └─────────────┘    └─────────────┘    └─────────────┘
             three objects anywhere on the heap, one per element</pre>
<div class="table-wrap"><table><tr><th>Operation</th><th>ArrayList</th><th>LinkedList</th></tr>
<tr><td><code>get(i)</code>, <code>set(i, x)</code></td><td><b>O(1)</b></td><td>O(n): walks from the nearer end</td></tr>
<tr><td><code>add(x)</code> at the end</td><td>O(1) amortised</td><td>O(1)</td></tr>
<tr><td>add or remove at the front</td><td>O(n)</td><td><b>O(1)</b></td></tr>
<tr><td><code>add(i, x)</code> in the middle</td><td>O(n): shifting, but very fast</td><td>O(n): <b>finding</b> the place, then O(1)</td></tr>
<tr><td>remove through an iterator</td><td>O(n)</td><td><b>O(1)</b></td></tr>
<tr><td><code>contains(x)</code></td><td>O(n)</td><td>O(n)</td></tr>
<tr><td>Memory per element</td><td>4 bytes (one reference), plus spare slots</td><td>24 bytes (header + 3 references)</td></tr></table></div>
<p class="muted">Sizes are for a 64-bit JVM with compressed references, the normal case for heaps under 32 GB. The element objects themselves are not counted.</p>
${note('Why ArrayList wins in practice', `<p>“Insertion in the middle is O(1) for LinkedList” is only true if you are <b>already there</b>. <code>add(i, x)</code> must walk to i first. And walking is slow: each step is a jump to an unpredictable address, often a cache miss. ArrayList’s shifting is one block copy of adjacent memory, which processors do extremely well. So even for middle insertions, ArrayList is usually faster up to large sizes. For queues and stacks, ArrayDeque beats LinkedList too. The remaining case for LinkedList is many removals or insertions <b>through a ListIterator</b> while walking.</p>`)}
<div data-widget="quiz" data-id="jm14a"></div>
<div data-widget="quiz" data-id="jm14c"></div>
${run('m14-steps', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        int n = 10_000;
        long indexLoop = 0;
        for (int i = 0; i < n; i++) indexLoop += Math.min(i, n - 1 - i);   // steps LinkedList.get(i) walks
        System.out.println("index loop over a LinkedList: " + indexLoop + " steps, for-each: " + n);

        LinkedList<String> l = new LinkedList<>(List.of("b", "c"));
        l.addFirst("a"); l.addLast("d");                   // it is also a Deque
        System.out.println(l + " " + l.getFirst() + l.peekLast() + " " + l.pop() + " " + l);
        ListIterator<String> it = l.listIterator();
        while (it.hasNext()) if (it.next().equals("c")) { it.remove(); it.add("C"); it.add("C2"); }
        System.out.println(l);
        System.out.println((l instanceof RandomAccess) + " " + (new ArrayList<>() instanceof RandomAccess));
    }
}`)}`
      },
      {
        id: 'legacy', title: 'Vector, Stack, and thread safety',
        html: `<div class="table-wrap"><table><tr><th></th><th>ArrayList</th><th>Vector</th></tr><tr><td>Synchronized</td><td>no</td><td>every method</td></tr><tr><td>Growth</td><td>× 1.5</td><td>× 2 (or a fixed step you give)</td></tr><tr><td>Since</td><td>1.2</td><td>1.0, legacy</td></tr></table></div>
<p><b>Why not use Vector for thread safety?</b> Locking single methods does not protect a sequence: <code>if (!v.isEmpty()) v.remove(0);</code> can still fail, because another thread may act between the two calls. And you pay for the lock even with one thread.</p>
<p><b>Stack</b> extends Vector, so you can call <code>stack.add(0, x)</code> on it, and iterating goes from bottom to top. Use <code>ArrayDeque</code>.</p>
${note('Why is ArrayList not thread-safe?', `<p><code>add</code> is several steps: check the capacity, write <code>elementData[size] = e</code>, then <code>size++</code>. Two threads can read the same size and overwrite each other’s element (a lost update). One can grow the array while another writes into the old one. A thread may also not see changes at all, because nothing makes them visible to it (Module 20). Results: lost elements, unexpected nulls, or ArrayIndexOutOfBoundsException.</p>
<p>Alternatives: <code>Collections.synchronizedList(list)</code> (lock by hand while iterating), <code>CopyOnWriteArrayList</code> (many reads, few writes), or a concurrent queue or map. Best of all: do not share it.</p>`)}
${run('m14-sync', code`
import java.util.*;
import java.util.concurrent.*;

public class Main {
    static int fill(List<Integer> list) throws InterruptedException {
        Thread[] ts = new Thread[4];
        for (int t = 0; t < 4; t++) { ts[t] = new Thread(() -> { for (int i = 0; i < 1000; i++) list.add(i); }); ts[t].start(); }
        for (Thread t : ts) t.join();
        return list.size();
    }
    public static void main(String[] args) throws InterruptedException {
        System.out.println("synchronizedList " + fill(Collections.synchronizedList(new ArrayList<>())));
        System.out.println("CopyOnWrite      " + fill(new CopyOnWriteArrayList<>()));
        System.out.println("Vector           " + fill(new Vector<>()));
    }
}`, { note: '<p>All three keep every element. Pass a plain <code>new ArrayList&lt;&gt;()</code> yourself and run it several times: expect fewer than 4000, or an exception in one of the threads. That result changes from run to run, so it is not shown here.</p>' })}`
      },
      {
        id: 'use', title: 'Sorting, and the methods that trip people up',
        html: `${run('m14-sort', code`
import java.util.*;

public class Main {
    record Student(String name, double gpa) { }
    public static void main(String[] args) {
        List<Student> s = new ArrayList<>(List.of(new Student("Mitu", 3.5), new Student("Rafi", 3.9), new Student("Abir", 3.5)));
        s.sort(Comparator.comparingDouble(Student::gpa).reversed().thenComparing(Student::name));
        for (Student x : s) System.out.print(x.name() + " ");
        System.out.println();
        List<String> w = new ArrayList<>(Arrays.asList("b", null, "a"));
        w.sort(Comparator.nullsLast(Comparator.naturalOrder()));
        System.out.println(w);
        w.replaceAll(x -> x == null ? "?" : x.toUpperCase());
        System.out.println(w);
        List<Integer> nums = new ArrayList<>(List.of(3, 1, 2));
        nums.sort(null);                                    // null means natural order
        System.out.println(nums + " " + nums.reversed() + " " + nums.getLast());
    }
}`, { note: '<p>Sorting is stable (TimSort), so you can sort by a second key first and a main key afterwards, or chain with <code>thenComparing</code>. <code>reversed()</code> and <code>getLast()</code> on lists are new in Java 21.</p>' })}
${predict('m14-remove', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> l = new ArrayList<>(List.of(10, 20, 30, 1));
        l.remove(1);
        System.out.println(l);
        l.remove((Integer) 1);
        System.out.println(l);
        List<Character> c = new ArrayList<>(List.of('a', 'b'));
        try { c.remove('a'); }
        catch (IndexOutOfBoundsException e) { System.out.println(e.getMessage()); }
        System.out.println(l.remove(Integer.valueOf(99)) + " " + l.remove(0));
    }
}`, '<p>With an int, <code>remove(int index)</code> is chosen, because no boxing is needed. A <code>char</code> widens to int as well: index 97. <code>remove(Object)</code> returns a boolean; <code>remove(int)</code> returns the removed element.</p>')}`
      },
      {
        id: 'drills', title: '🎯 Drills: predict the output', html: `<p>Write the output on paper first. Then open the answer.</p>
${predict('m14-d1', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> l = new ArrayList<>(List.of(1, 2, 3, 4, 5));
        List<Integer> part = l.subList(1, 4);
        part.set(0, 20);
        part.remove(1);
        System.out.println(l + " " + part);
        part.clear();
        System.out.println(l);
        l.add(6);
        try { System.out.println(part.size()); }
        catch (ConcurrentModificationException e) { System.out.println("view is broken"); }
    }
}`, '<p><code>subList</code> is a <b>view</b>: changes go to the original. <code>l.subList(a, b).clear()</code> is the shortest way to delete a range. But after a structural change to the original itself, the view must not be used any more.</p>')}
${predict('m14-d2', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> l = new ArrayList<>(List.of(2, 4, 5, 6, 8));
        for (int i = 0; i < l.size(); i++) if (l.get(i) % 2 == 0) l.remove(i);
        System.out.println(l);
        List<Integer> m = new ArrayList<>(List.of(2, 4, 5, 6, 8));
        for (int i = m.size() - 1; i >= 0; i--) if (m.get(i) % 2 == 0) m.remove(i);
        System.out.println(m);
        List<Integer> n = new ArrayList<>(List.of(2, 4, 5, 6, 8));
        System.out.println(n.removeIf(x -> x % 2 == 0) + " " + n);
    }
}`, '<p>After a removal the next element moves to index i, and then i++ skips it. Going backwards avoids that. <code>removeIf</code> is clearest, and also O(n) instead of O(n²).</p>')}
${predict('m14-d3', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2};
        Integer[] b = {1, 2};
        System.out.println(Arrays.asList(a).size() + " " + Arrays.asList(b).size());
        List<Integer> l = Arrays.asList(b);
        l.set(0, 9);
        System.out.println(b[0] + " " + l.equals(new LinkedList<>(List.of(9, 2))));
        try { l.add(3); } catch (UnsupportedOperationException e) { System.out.println("fixed size"); }
        List<String> r = Collections.nCopies(3, "x");
        System.out.println(r + " " + r.indexOf("x") + r.lastIndexOf("x"));
    }
}`, '<p>An <code>int[]</code> is <b>one</b> object, so the list has one element. <code>Arrays.asList</code> writes through to the array and cannot grow. Lists of different classes are equal if they have the same elements in the same order.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('ArrayList vs LinkedList? When would you use LinkedList?', `<p>ArrayList: an array that grows; O(1) access, fast iteration, little memory. LinkedList: doubly linked nodes; O(1) at both ends, O(n) access, more memory, poor cache behaviour. I default to ArrayList. For a queue or stack I use ArrayDeque. LinkedList only makes sense for many changes through a ListIterator while walking.</p>`, ['Is inserting in the middle of a LinkedList O(1)? (Only once you are at the position.)', 'What about memory? (About 24 bytes per node against 4 per slot.)'])}
${iq('How does ArrayList grow?', `<p>The default constructor starts empty, the first add allocates 10 slots, and when it is full a new array 1.5 times larger is made and the elements are copied with <code>Arrays.copyOf</code>. add is O(1) amortised.</p>`, ['Why multiply rather than add? (Otherwise n adds cost O(n²).)', 'What is the difference between size and capacity?', 'What does ensureCapacity do?'])}
${iq('Why is ArrayList not thread-safe?', `<p>Its operations consist of several unsynchronised steps on shared fields (<code>elementData</code>, <code>size</code>), so threads can overwrite each other, or see an old array. It was a design choice: most lists are used by one thread, and Vector’s locking was wasted cost.</p>`, ['Is Collections.synchronizedList enough? (For single calls. Iteration and check-then-act need an outer lock.)', 'When is CopyOnWriteArrayList good? (Many reads, rare writes, such as listeners.)'])}
${iq('ArrayList vs Vector?', `<p>Same idea. Vector is synchronized on every method, doubles in size, and is legacy. Use ArrayList, or a concurrent collection when you share data.</p>`)}
${iq('Why does ArrayList use Object[] rather than E[]?', `<p>Because of erasure, <code>new E[n]</code> is not possible. The array is private, and <code>get</code> casts single elements to E.</p>`)}
${iq('How would you remove duplicates from a list, keeping the order?', `<p><code>new ArrayList&lt;&gt;(new LinkedHashSet&lt;&gt;(list))</code>, or <code>list.stream().distinct().toList()</code>. Both O(n), and both need correct equals and hashCode.</p>`)}
${iq('Find the middle of a linked list in one pass. Detect a cycle.', `<p>Two pointers: slow moves one step, fast moves two. When fast reaches the end, slow is in the middle. If fast ever meets slow, there is a cycle (Floyd). Both O(n) time, O(1) space. See P1.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m14-p-nodes', 'Linked list interview set', `<p>With a simple <code>Node</code> class, write: middle node, reverse, cycle detection with the start of the cycle, and merging two sorted lists.</p>`, code`
public class Main {
    static class Node {
        int v; Node next;
        Node(int v, Node next) { this.v = v; this.next = next; }
    }
    static Node of(int... vs) {
        Node h = null;
        for (int i = vs.length - 1; i >= 0; i--) h = new Node(vs[i], h);
        return h;
    }
    static String show(Node n) {
        StringBuilder sb = new StringBuilder();
        for (; n != null; n = n.next) sb.append(n.v).append(' ');
        return sb.toString().strip();
    }
    static Node middle(Node h) {
        Node slow = h, fast = h;
        while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }
        return slow;
    }
    static Node reverse(Node h) {
        Node prev = null;
        while (h != null) { Node next = h.next; h.next = prev; prev = h; h = next; }
        return prev;
    }
    static Node cycleStart(Node h) {
        Node slow = h, fast = h;
        while (fast != null && fast.next != null) {
            slow = slow.next; fast = fast.next.next;
            if (slow == fast) {
                for (slow = h; slow != fast; slow = slow.next) fast = fast.next;
                return slow;
            }
        }
        return null;
    }
    static Node merge(Node a, Node b) {
        Node dummy = new Node(0, null), tail = dummy;
        while (a != null && b != null) {
            if (a.v <= b.v) { tail.next = a; a = a.next; } else { tail.next = b; b = b.next; }
            tail = tail.next;
        }
        tail.next = a != null ? a : b;
        return dummy.next;
    }
    public static void main(String[] args) {
        System.out.println(middle(of(1, 2, 3, 4, 5)).v + " " + middle(of(1, 2, 3, 4)).v);
        System.out.println(show(reverse(of(1, 2, 3))) + " | " + show(merge(of(1, 4, 6), of(2, 4, 9, 10))));
        Node h = of(1, 2, 3, 4, 5), start = h.next.next, last = start.next.next;
        System.out.println(cycleStart(h));
        last.next = start;
        System.out.println(cycleStart(h).v);
    }
}`, { num: 'P1', sub: 'slow/fast pointers, dummy node', level: 'medium', hint: '<p>For merging, a dummy first node removes the special case “which list gives the first node?”.</p>', explain: '<p>Compare nodes with <code>==</code>, not values: a list may contain equal numbers. The start of the cycle: let a be the distance from the head to the start. When the pointers meet, the distance from the meeting point to the start, going forward, equals a (plus full rounds). So one pointer from the head and one from the meeting point arrive at the start together.</p>' })}
${prob('m14-p-lru', 'Doubly linked list with O(1) removal', `<p>Write a small doubly linked list with <code>addFirst(node)</code>, <code>remove(node)</code> and <code>removeLast()</code>, all O(1), using two sentinel nodes. This is half of an LRU cache (the other half comes in Module 16).</p>`, code`
class DList {
    static class Node {
        final String key; Node prev, next;
        Node(String key) { this.key = key; }
    }
    private final Node head = new Node(null), tail = new Node(null);   // sentinels, never removed
    DList() { head.next = tail; tail.prev = head; }
    void addFirst(Node n) { n.prev = head; n.next = head.next; head.next.prev = n; head.next = n; }
    void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; n.prev = n.next = null; }
    void moveToFront(Node n) { remove(n); addFirst(n); }
    Node removeLast() {
        if (tail.prev == head) return null;
        Node n = tail.prev;
        remove(n);
        return n;
    }
    @Override public String toString() {
        StringBuilder sb = new StringBuilder();
        for (Node n = head.next; n != tail; n = n.next) sb.append(n.key).append(' ');
        return "[" + sb.toString().strip() + "]";
    }
}
public class Main {
    public static void main(String[] args) {
        DList l = new DList();
        DList.Node a = new DList.Node("a"), b = new DList.Node("b"), c = new DList.Node("c");
        l.addFirst(a); l.addFirst(b); l.addFirst(c);
        System.out.println(l);
        l.moveToFront(a);
        System.out.println(l + " evict " + l.removeLast().key + " " + l);
        l.remove(a); l.remove(c);
        System.out.println(l + " " + l.removeLast());
    }
}`, { num: 'P2', sub: 'sentinels, O(1) unlink', level: 'medium', explain: '<p>With a sentinel at each end, every real node always has a neighbour on both sides, so there are no null checks and no special cases for the first or last node. <code>java.util.LinkedList</code> cannot do this O(1) removal for you, because it does not give you its nodes.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Trace the array inside an ArrayList through adds, an insertion and a removal.</li>
<li>Give the growth sequence and explain “amortised O(1)” in two sentences.</li>
<li>Argue for ArrayList with Big-O, memory <b>and</b> caches.</li>
<li>Explain what can go wrong when two threads add to one ArrayList.</li>
<li>Avoid the <code>remove(int)</code> trap for Integer and char.</li>
<li>Write reverse, middle, cycle detection and merge on nodes without help.</li></ul>
${J.doneButton('jm-14')}`
      }
    ]
  });
})();

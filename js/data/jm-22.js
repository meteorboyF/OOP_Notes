// Java Mastery · Module 22: memory management and garbage collection.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm22a = { q: '<p>Objects A and B refer to each other. Nothing else refers to them. Can the garbage collector free them?</p>', opts: ['no, each still has one reference', 'yes, they cannot be reached from any GC root', 'only after calling System.gc()', 'only if they have no finalize method'], ans: 1, why: '<p>Java’s collectors do not count references. They start from the <b>roots</b> and mark what can be reached. An “island” like this is not reached, so it is garbage.</p>' };
  Qz.jm22b = { q: '<p>What does <code>System.gc()</code> guarantee?</p>', opts: ['an immediate full collection', 'that all garbage is freed', 'nothing: it is only a request', 'that finalizers run'], ans: 2, why: '<p>The JVM may ignore it (<code>-XX:+DisableExplicitGC</code> does exactly that). Do not use it in applications.</p>' };
  Qz.jm22c = { q: '<p>Which program has a memory leak in the Java sense?</p>', opts: ['one that creates many short-lived objects', 'one with a static Map that only ever grows', 'one that never calls System.gc()', 'one that forgets to set local variables to null'], ans: 1, why: '<p>A leak in Java means objects that are still <b>reachable</b> but never needed again. The GC must keep them. Short-lived objects are cheap, and locals disappear with their method.</p>' };

  page('jm-22', {
    title: 'Module 22 · Memory management and garbage collection',
    intro: `<p>You never call <code>free()</code> in Java. You still need to know when memory is given back, why it sometimes is not, and what to do when a program slows down or dies with an OutOfMemoryError.</p>
${note('By the end you can explain', `<ul><li>reachability and GC roots</li><li>the generational idea: Eden, survivors, old</li><li>the collectors: Serial, Parallel, G1, ZGC, Shenandoah</li><li>strong, soft, weak and phantom references</li><li>how Java programs leak memory</li><li>OutOfMemoryError vs StackOverflowError, and how to investigate</li></ul>`)}`,
    sections: [
      {
        id: 'reach', title: 'What is garbage?',
        html: `<p>An object is alive if it can be <b>reached</b> from a <b>GC root</b>: local variables of running methods, live threads, static fields of loaded classes, and references held by native code. Everything else is garbage.</p>
<div data-widget="quiz" data-id="jm22a"></div>
${run('m22-reach', code`
import java.lang.ref.*;

public class Main {
    static class Node { Node other; }
    static boolean collected(WeakReference<?> w) throws InterruptedException {
        for (int i = 0; i < 100 && w.get() != null; i++) { System.gc(); Thread.sleep(5); }    // a request, repeated
        return w.get() == null;
    }
    static Node kept;
    public static void main(String[] args) throws InterruptedException {
        Node a = new Node(), b = new Node();
        a.other = b; b.other = a;                             // a cycle
        WeakReference<Node> watch = new WeakReference<>(a);   // lets us look without keeping it alive
        kept = b;
        a = null; b = null;
        System.gc();
        System.out.println("static field -> b -> a, still alive: " + (watch.get() != null));
        kept = null;
        System.out.println("nothing leads there, collected: " + collected(watch));
    }
}`, { note: '<p>Python counts references and needs an extra step for cycles. Java marks from the roots, so cycles are no problem.</p>' })}
<div data-widget="quiz" data-id="jm22b"></div>`
      },
      {
        id: 'gen', title: 'How collection works',
        html: `<p><b>Mark</b> what is reachable, then either <b>sweep</b> (free the rest), <b>compact</b> (push the living together, no gaps), or <b>copy</b> the living to an empty area and reuse the old one completely.</p>
<p><b>The generational hypothesis:</b> most objects die young. So the heap is divided:</p>
<pre class="out diagram">┌───────────── young generation ─────────────┬──── old generation ────┐
│  Eden              │ survivor 0 │ survivor 1│  long-lived objects    │
└────────────────────┴────────────┴───────────┴────────────────────────┘
  new objects ──────►  survive a few rounds ──►  promoted</pre>
<ol><li>New objects go to <b>Eden</b>. Allocation is just moving a pointer in a buffer that belongs to the thread (TLAB): extremely cheap.</li>
<li>Eden full → <b>minor GC</b>: the few living objects are copied to a survivor space. All of Eden is free again. The cost depends on the <b>living</b>, not on the garbage.</li>
<li>Objects that survive enough rounds (at most 15) are <b>promoted</b> to the old generation.</li>
<li>The old generation is collected less often, and that is more work. A <b>full GC</b> covers everything.</li></ol>
<p><b>Stop-the-world:</b> all application threads pause. Every collector has such pauses; modern ones make them very short by doing most work <b>while</b> the program runs.</p>
<div class="table-wrap"><table><tr><th>Collector</th><th>Idea</th><th>Good for</th><th>Switch</th></tr>
<tr><td><b>Serial</b></td><td>one thread, everything paused</td><td>small heaps, containers with one core</td><td><code>-XX:+UseSerialGC</code></td></tr>
<tr><td><b>Parallel</b></td><td>many threads, everything paused</td><td>throughput: batch jobs</td><td><code>-XX:+UseParallelGC</code></td></tr>
<tr><td><b>G1</b> (default since Java 9)</td><td>heap in many regions; collects those with the most garbage first; pause goal 200 ms</td><td>most servers</td><td><code>-XX:+UseG1GC</code></td></tr>
<tr><td><b>ZGC</b></td><td>almost everything concurrent; pauses under a millisecond, also for terabytes</td><td>low latency</td><td><code>-XX:+UseZGC</code></td></tr>
<tr><td><b>Shenandoah</b></td><td>similar aims, moves objects concurrently (not in every JDK build)</td><td>low latency</td><td><code>-XX:+UseShenandoahGC</code></td></tr></table></div>
<p class="muted">The JVM picks Serial instead of G1 on very small machines. CMS, which many old articles describe, was removed in Java 14.</p>
${note('Throughput, latency, footprint', `<p>You can optimise two of these at the cost of the third. Throughput: share of time spent on real work. Latency: length of the pauses. Footprint: memory used. ZGC gives tiny pauses, and pays with some CPU and memory.</p>`)}`
      },
      {
        id: 'refs', title: 'Strong, soft, weak, phantom',
        html: `<div class="table-wrap"><table><tr><th>Reference</th><th>Collected</th><th>Use</th></tr>
<tr><td><b>Strong</b> (normal)</td><td>never while reachable</td><td>everything</td></tr>
<tr><td><b>SoftReference</b></td><td>when memory gets short, always before an OutOfMemoryError</td><td>simple caches (a bounded cache is better)</td></tr>
<tr><td><b>WeakReference</b></td><td>at the next GC that notices</td><td>WeakHashMap, listeners</td></tr>
<tr><td><b>PhantomReference</b></td><td><code>get()</code> is always null; tells you <b>after</b> the object is gone</td><td>cleaning up native resources</td></tr></table></div>
${run('m22-refs', code`
import java.lang.ref.*;
import java.util.*;

public class Main {
    static void gcUntil(java.util.function.BooleanSupplier done) throws InterruptedException {
        for (int i = 0; i < 100 && !done.getAsBoolean(); i++) { System.gc(); Thread.sleep(5); }
    }
    public static void main(String[] args) throws InterruptedException {
        SoftReference<byte[]> soft = new SoftReference<>(new byte[1000]);
        WeakReference<byte[]> weak = new WeakReference<>(new byte[1000]);
        gcUntil(() -> weak.get() == null);
        System.out.println("weak gone: " + (weak.get() == null) + ", soft still there: " + (soft.get() != null));

        Map<Object, String> info = new WeakHashMap<>();
        Object key = new Object();
        info.put(key, "extra data");
        info.put(new Object(), "for a key nobody holds");
        gcUntil(() -> info.size() == 1);
        System.out.println("WeakHashMap entries: " + info.size() + " " + info.get(key));

        ReferenceQueue<Object> queue = new ReferenceQueue<>();
        PhantomReference<Object> ph = new PhantomReference<>(new Object(), queue);
        gcUntil(() -> ph.refersTo(null));
        System.out.println("phantom get(): " + ph.get() + ", queued: " + (queue.remove(5000) == ph));
    }
}`)}
<p><b>finalize()</b> is deprecated for removal: it runs late or never, on an unknown thread, and slows the GC. Use <b>try-with-resources</b>, and <code>java.lang.ref.Cleaner</code> only as a safety net.</p>`
      },
      {
        id: 'leaks', title: 'Trap: can Java have memory leaks?',
        html: `<p><b>Yes.</b> The GC frees what is <b>unreachable</b>. It cannot know that a reachable object is useless. A leak is an object that you no longer need but still refer to.</p>
<div data-widget="quiz" data-id="jm22c"></div>
<div class="table-wrap"><table><tr><th>Typical leak</th><th>Fix</th></tr>
<tr><td>Static collection or cache that only grows</td><td>limit it (LRU, expiry), or weak keys</td></tr>
<tr><td>Listeners never removed</td><td>unsubscribe, or hold them weakly</td></tr>
<tr><td>ThreadLocal in a thread pool</td><td><code>remove()</code> in finally</td></tr>
<tr><td>Map keys that are changed, or have no equals/hashCode</td><td>immutable keys, records</td></tr>
<tr><td>Non-static inner class or lambda keeping a big outer object</td><td>static nested class; capture only what you need</td></tr>
<tr><td>Streams, connections, threads never closed</td><td>try-with-resources, <code>shutdown()</code></td></tr>
<tr><td>Your own array-based collection keeping removed elements</td><td>set the slot to null</td></tr></table></div>
${run('m22-leak', code`
import java.util.*;

public class Main {
    static class Key { final int id; Key(int id) { this.id = id; } }          // no equals, no hashCode
    record GoodKey(int id) { }
    static final Map<Object, byte[]> CACHE = new HashMap<>();
    public static void main(String[] args) {
        for (int i = 0; i < 1000; i++) CACHE.put(new Key(1), new byte[10]);     // “the same” key each time
        System.out.println("bad key:  " + CACHE.size() + " entries, lookup: " + CACHE.get(new Key(1)));
        CACHE.clear();
        for (int i = 0; i < 1000; i++) CACHE.put(new GoodKey(1), new byte[10]);
        System.out.println("good key: " + CACHE.size() + " entry");
    }
}`)}`
      },
      {
        id: 'errors', title: 'When memory runs out, and how to investigate',
        html: `${run('m22-oom', code`
public class Main {
    static int f(int n) { return n == 0 ? 0 : 1 + f(n - 1); }
    public static void main(String[] args) {
        try { f(100_000_000); }
        catch (StackOverflowError e) { System.out.println("stack: " + e.getClass().getSimpleName()); }
        try { long[] a = new long[Integer.MAX_VALUE]; System.out.println(a.length); }
        catch (OutOfMemoryError e) { System.out.println("heap:  " + e.getMessage()); }
        System.out.println("both are Errors: " + (new StackOverflowError() instanceof Error) + ", still running");
    }
}`)}
<div class="table-wrap"><table><tr><th>Message</th><th>Meaning</th></tr><tr><td><code>Java heap space</code></td><td>heap full: a leak, or simply too small</td></tr><tr><td><code>GC overhead limit exceeded</code></td><td>nearly all time goes into GC, and almost nothing is freed</td></tr><tr><td><code>Metaspace</code></td><td>too many classes, often a class-loader leak</td></tr><tr><td><code>unable to create native thread</code></td><td>too many threads, or a system limit</td></tr></table></div>
<h3>What to do, step by step</h3>
<ol><li>Run with <code>-XX:+HeapDumpOnOutOfMemoryError</code>, so that a crash leaves evidence.</li>
<li>Look at the memory <b>after</b> each full GC (<code>-Xlog:gc</code>). If that line keeps rising, it is a leak. If it is flat, the heap may just be too small.</li>
<li>Take a heap dump: <code>jcmd &lt;pid&gt; GC.heap_dump file.hprof</code>. For a quick look: <code>jcmd &lt;pid&gt; GC.class_histogram</code>.</li>
<li>Open it in Eclipse MAT or VisualVM. Find the largest <b>retained size</b>, and follow the <b>path to the GC root</b>. That names the reference to cut.</li></ol>
<div class="table-wrap"><table><tr><th>Switch</th><th>Effect</th></tr><tr><td><code>-Xms</code>, <code>-Xmx</code></td><td>first and maximum heap size</td></tr><tr><td><code>-Xss</code></td><td>stack per thread</td></tr><tr><td><code>-XX:MaxRAMPercentage=75</code></td><td>heap as a share of the container’s memory</td></tr><tr><td><code>-XX:MaxGCPauseMillis</code></td><td>pause goal for G1</td></tr></table></div>
${tip('Shallow vs retained size', `<p><b>Shallow</b>: the object alone. <b>Retained</b>: everything that would be freed if this object went away. A HashMap is about 48 bytes shallow, and perhaps 2 GB retained.</p>`)}`
      },
      {
        id: 'drills', title: '🎯 Drills: predict the output', html: `<p>Write the output on paper first. Then open the answer.</p>
${predict('m22-d1', code`
import java.lang.ref.*;
import java.util.*;

public class Main {
    static class Box { Box next; }
    static final List<WeakReference<Box>> ALL = new ArrayList<>();
    static Box make() { Box b = new Box(); ALL.add(new WeakReference<>(b)); return b; }
    static Box kept;
    public static void main(String[] args) throws InterruptedException {
        Box a = make(), b = make(), c3 = make();
        make();
        a.next = b; b.next = c3; c3.next = a;
        kept = b;
        a = null; b = null; c3 = null;
        for (int i = 0; i < 20; i++) { System.gc(); Thread.sleep(5); }
        System.out.println(ALL.stream().filter(w -> w.get() == null).count() + " of 4 collected");
        kept = null;
        for (int i = 0; i < 20; i++) { System.gc(); Thread.sleep(5); }
        System.out.println(ALL.stream().filter(w -> w.get() == null).count() + " of 4 collected");
    }
}`, '<p>The typical exam question “how many objects can be collected?”. Only the unnamed fourth one at first: from <code>kept</code> you can still reach b, then c3, then a. Afterwards the ring of three is unreachable, and all go.</p>')}
${predict('m22-d2', code`
import java.lang.ref.*;

public class Main {
    static class Screen {
        final byte[] big = new byte[100_000];
        Runnable usesField() { return () -> System.out.print(big.length > 0 ? "" : "?"); }
        Runnable usesCopy() { int n = big.length; return () -> System.out.print(n > 0 ? "" : "?"); }
    }
    static boolean gone(WeakReference<?> w) throws InterruptedException {
        for (int i = 0; i < 20 && w.get() != null; i++) { System.gc(); Thread.sleep(5); }
        return w.get() == null;
    }
    public static void main(String[] args) throws InterruptedException {
        Screen s1 = new Screen(), s2 = new Screen();
        Runnable r1 = s1.usesField(), r2 = s2.usesCopy();
        WeakReference<Screen> w1 = new WeakReference<>(s1), w2 = new WeakReference<>(s2);
        s1 = null; s2 = null;
        System.out.println(gone(w1) + " " + gone(w2));
        r1.run(); r2.run();
    }
}`, '<p>A lambda that uses a field captures <code>this</code>, and with it the whole object. Copy the one value you need into a local variable, and the big object is free. This is how small callbacks keep large screens alive.</p>')}
${predict('m22-d3', code`
import java.util.*;

public class Main {
    static int depth = 0;
    static int endless(int n) { depth++; return endless(n + 1) + 1; }
    public static void main(String[] args) {
        List<String> trail = new ArrayList<>();
        try { endless(0); trail.add("returned"); }
        catch (Exception e) { trail.add("Exception"); }
        catch (StackOverflowError e) { trail.add("Error"); }
        finally { trail.add("finally"); }
        System.out.println(trail + " " + (depth > 500));
        String s = "a";
        for (int i = 0; i < 3; i++) s += s;
        System.out.println(s.length());
    }
}`, '<p><code>catch (Exception e)</code> does not catch an Error. A stack overflow leaves the heap untouched, so the program can go on. The string doubles every round: 2, 4, 8. Thirty rounds would need a gigabyte.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('How does garbage collection work in Java?', `<p>The collector marks everything reachable from the GC roots and reclaims the rest. Because most objects die young, the heap has a young and an old generation: frequent cheap minor collections copy survivors, and long-lived objects are promoted. G1, the default, splits the heap into regions and cleans those with the most garbage first.</p>`, ['What are GC roots?', 'What is stop-the-world?', 'Why copy instead of sweep in the young generation? (Few survivors, no fragmentation.)'])}
${iq('Can Java have memory leaks? Give an example.', `<p>Yes: objects that are reachable but no longer needed. A static map without a limit, listeners never removed, a ThreadLocal in a pool. The GC cannot help. Find them by comparing heap dumps.</p>`)}
${iq('Can you force garbage collection?', `<p>No. <code>System.gc()</code> is a hint.</p>`)}
${iq('Strong vs soft vs weak vs phantom?', `<p>Strong: never collected while reachable. Soft: when memory is short. Weak: at the next GC. Phantom: for notification after collection.</p>`)}
${iq('OutOfMemoryError vs StackOverflowError?', `<p>OOM: no room for a new object on the heap (or in metaspace). StackOverflowError: one thread’s stack is full, nearly always endless recursion. More heap does not help against the second.</p>`)}
${iq('G1 vs ZGC?', `<p>G1 balances throughput and pauses, with a goal of 200 ms. ZGC does nearly everything concurrently, so pauses stay under a millisecond whatever the heap size, at the price of some throughput and memory. Choose ZGC when response time matters most.</p>`)}
${iq('The application gets slower every day until it restarts. What do you do?', `<p>That pattern suggests a leak. Look at the heap after full GCs in the GC log. If it rises, take two heap dumps some hours apart, compare which classes grow, and follow the path to the root. Fix the holder, not the heap size. Enable a dump on OOM in the meantime.</p>`)}
${iq('final, finally, finalize?', `<p><code>final</code>: cannot be changed, overridden or extended. <code>finally</code>: block that runs after try. <code>finalize()</code>: deprecated method the GC might call before freeing an object. They share only the first letters.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m22-p-stack', 'Find the leak in this stack', `<p>An array-based stack whose <code>pop</code> is just <code>return items[--size];</code>. What leaks? Fix it, and prove with a WeakReference that the popped object can be collected.</p>`, code`
import java.lang.ref.WeakReference;

public class Main {
    static class Stack {
        private final Object[] items = new Object[10];
        private int size;
        private final boolean fixed;
        Stack(boolean fixed) { this.fixed = fixed; }
        void push(Object o) { items[size++] = o; }
        Object pop() {
            Object o = items[--size];
            if (fixed) items[size] = null;               // the fix
            return o;
        }
    }
    static boolean freed(Stack s) throws InterruptedException {
        s.push(new byte[1000]);
        WeakReference<Object> w = new WeakReference<>(s.pop());
        for (int i = 0; i < 20 && w.get() != null; i++) { System.gc(); Thread.sleep(5); }
        boolean result = w.get() == null;
        s.push("still in use");                          // the stack itself stays alive until here
        return result;
    }
    public static void main(String[] args) throws InterruptedException {
        System.out.println("without the fix, freed: " + freed(new Stack(false)));
        System.out.println("with the fix, freed:    " + freed(new Stack(true)));
    }
}`, { num: 'P1', sub: 'obsolete references', level: 'medium', hint: '<p>After the pop, who still refers to the object?</p>', explain: '<p>The array does. The stack thinks the slot is empty, but the GC sees a normal reference. ArrayList and ArrayDeque set removed slots to null for this reason. This is the rare case where writing <code>= null</code> is right: when <b>you</b> manage the memory.</p>' })}
${prob('m22-p-mark', 'Mark and sweep, and why counting is not enough', `<p>Simulate a heap: objects with references, and roots. Write a reference-counting collector and a mark-and-sweep collector. Show a case where they differ.</p>`, code`
import java.util.*;

class Heap {
    final Map<String, List<String>> objects = new TreeMap<>();
    final Set<String> roots = new LinkedHashSet<>();
    void add(String id, String... refs) { objects.put(id, new ArrayList<>(List.of(refs))); }

    Set<String> freedByCounting() {
        Map<String, Integer> count = new HashMap<>();
        for (String r : roots) count.merge(r, 1, Integer::sum);
        for (List<String> refs : objects.values()) for (String r : refs) count.merge(r, 1, Integer::sum);
        Set<String> freed = new TreeSet<>();
        Deque<String> zero = new ArrayDeque<>();
        for (String o : objects.keySet()) if (!count.containsKey(o)) zero.add(o);
        while (!zero.isEmpty()) {
            String o = zero.remove();
            freed.add(o);
            for (String r : objects.get(o)) if (count.merge(r, -1, Integer::sum) == 0) zero.add(r);   // chain reaction
        }
        return freed;
    }
    Set<String> freedByMarking() {
        Set<String> marked = new HashSet<>();
        Deque<String> todo = new ArrayDeque<>(roots);         // own stack: no recursion, no overflow
        while (!todo.isEmpty()) {
            String o = todo.pop();
            if (marked.add(o)) todo.addAll(objects.get(o));
        }
        Set<String> freed = new TreeSet<>(objects.keySet());
        freed.removeAll(marked);
        return freed;
    }
}
public class Main {
    public static void main(String[] args) {
        Heap h = new Heap();
        h.roots.add("main");
        h.add("main", "list"); h.add("list", "a", "b"); h.add("a"); h.add("b", "a");
        h.add("old", "oldChild"); h.add("oldChild");           // simple garbage
        h.add("x", "y"); h.add("y", "x", "z"); h.add("z");      // a cycle with a tail
        System.out.println("counting frees " + h.freedByCounting());
        System.out.println("marking frees  " + h.freedByMarking());
    }
}`, { num: 'P2', sub: 'write a garbage collector', level: 'advanced', explain: '<p>x and y keep each other’s count at 1, so counting never frees them, nor z behind them. Marking starts from the roots and never gets there. The <code>marked.add</code> check also stops endless loops in cycles.</p>' })}
${prob('m22-p-bus', 'An event bus that does not leak', `<p>Screens subscribe to an event bus that lives as long as the program. Give <code>subscribe</code> a return value that makes unsubscribing easy with try-with-resources.</p>`, code`
import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;

class EventBus {
    interface Subscription extends AutoCloseable { @Override void close(); }      // no checked exception
    private final List<Consumer<String>> listeners = new CopyOnWriteArrayList<>();
    Subscription subscribe(Consumer<String> l) {
        listeners.add(l);
        return () -> listeners.remove(l);
    }
    void publish(String e) { for (Consumer<String> l : listeners) l.accept(e); }
    int size() { return listeners.size(); }
}
public class Main {
    public static void main(String[] args) {
        EventBus bus = new EventBus();
        try (EventBus.Subscription s = bus.subscribe(e -> System.out.println("screen got " + e))) {
            bus.publish("login");
        }
        bus.publish("nobody listens");
        System.out.println("listeners left: " + bus.size());
        for (int i = 0; i < 3; i++) { int n = i; bus.subscribe(e -> System.out.println(n + e)); }   // forgotten
        System.out.println("leaked: " + bus.size());
    }
}`, { num: 'P3', sub: 'listener leak', level: 'medium', explain: '<p>Returning the “undo” object is safer than <code>unsubscribe(listener)</code>: with a lambda, the caller often has no reference left to pass. A CopyOnWriteArrayList lets a listener unsubscribe during <code>publish</code>.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Name four kinds of GC roots.</li>
<li>Explain why cycles are no problem for Java.</li>
<li>Follow an object from Eden to the old generation.</li>
<li>Compare G1 and ZGC in two sentences.</li>
<li>List five typical leaks with their fixes.</li>
<li>Describe how you would investigate an OutOfMemoryError.</li>
<li>Explain the four reference strengths.</li></ul>
<p>The trap “Can Java have memory leaks?” on the <a href="#/mastery">roadmap</a> is answered here.</p>
${J.doneButton('jm-22')}`
      }
    ]
  });
})();

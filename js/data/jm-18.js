// Java Mastery · Module 18: modern Java (9 to 21+).
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm18a = { q: '<p>What does the compiler generate for <code>record Point(int x, int y) {}</code>?</p>', opts: ['only the fields', 'fields, getters <code>getX()</code> and setters', 'private final fields, a constructor, accessors <code>x()</code> and <code>y()</code>, equals, hashCode, toString', 'a class with public fields'], ans: 2, why: '<p>A record is a transparent, shallowly immutable data carrier. The accessors have <b>no</b> “get” prefix and there are no setters.</p>' };
  Qz.jm18b = { q: '<p>What is the main benefit of a <code>sealed</code> interface with a pattern switch?</p>', opts: ['it runs faster', 'the compiler checks that every subtype is handled, so no default is needed', 'subclasses can be added from anywhere', 'it saves memory'], ans: 1, why: '<p>The list of subtypes is closed and known. When you add a new one, every switch without a default stops compiling until you handle it. A <code>default</code> would hide that.</p>' };
  Qz.jm18c = { q: '<p>What are virtual threads good for?</p>', opts: ['making calculations faster', 'very many tasks that mostly <b>wait</b> (network, database)', 'replacing all locks', 'running without a JVM'], ans: 1, why: '<p>A virtual thread that waits gives its carrier thread back, so a million waiting tasks need only a few OS threads. For pure calculation you still have only as many cores as before.</p>' };

  page('jm-18', {
    title: 'Module 18 · Modern Java (9–21+)',
    intro: `<p>Many courses stop at Java 8. Companies now run 17 or 21, and interviewers notice when you use records and pattern matching naturally. Everything here is part of Java 21, a long-term-support release.</p>
${note('By the end you can explain', `<ul><li>which version brought what</li><li><code>var</code>, and where it does not work</li><li>records, compact constructors, and their limits</li><li>sealed types and exhaustive switches</li><li>pattern matching: instanceof, switch, guards, record patterns</li><li>modules in brief, and virtual threads</li></ul>`)}`,
    sections: [
      {
        id: 'timeline', title: 'What came when',
        html: `<div class="table-wrap"><table><tr><th>Version</th><th>Worth knowing</th></tr>
<tr><td><b>8</b> (2014, LTS)</td><td>lambdas, streams, Optional, default methods, java.time</td></tr>
<tr><td>9</td><td>modules, <code>List.of</code>, private interface methods, JShell, compact strings, G1 as default GC</td></tr>
<tr><td>10</td><td><code>var</code></td></tr>
<tr><td><b>11</b> (LTS)</td><td>new String methods, HTTP client, <code>java File.java</code> without javac</td></tr>
<tr><td>14</td><td>switch expressions, helpful NullPointerException messages</td></tr>
<tr><td>15, 16</td><td>text blocks; records, pattern matching for instanceof, <code>stream.toList()</code></td></tr>
<tr><td><b>17</b> (LTS)</td><td>sealed classes</td></tr>
<tr><td><b>21</b> (LTS)</td><td>pattern matching for switch, record patterns, virtual threads, sequenced collections</td></tr>
<tr><td>22–24</td><td>unnamed variables <code>_</code>, stream gatherers, class-file API, virtual threads no longer pinned by synchronized</td></tr>
<tr><td><b>25</b> (LTS)</td><td>statements before <code>super()</code>, compact source files with a simple <code>void main()</code>, scoped values</td></tr></table></div>
<p>A new version comes every six months, and an LTS (“long-term support”) version every two years. <b>Preview</b> features must be switched on with <code>--enable-preview</code> and may still change.</p>`
      },
      {
        id: 'var', title: 'var: local variable type inference',
        html: `<p><code>var</code> lets the compiler write the type for you. Java stays <b>statically typed</b>: the type is fixed at compile time.</p>
${run('m18-var', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        var map = new HashMap<String, List<Integer>>();       // no need to repeat the type
        map.put("a", List.of(1, 2));
        for (var e : map.entrySet()) System.out.println(e.getKey() + e.getValue());
        var list = new ArrayList<>();                         // careful: ArrayList<Object>
        list.add("x"); list.add(1);
        System.out.println(list);
        var n = 10;                                           // int, not long or Integer
        var d = n / 4;
        System.out.println(d);
        var var = "var is not a keyword";                     // legal, but please do not
        System.out.println(var);
        var anon = new Object() { int hits = 0; void hit() { hits++; } };
        anon.hit();                                           // the anonymous type is kept
        System.out.println(anon.hits);
    }
}`)}
${predict('m18-varbad', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        var a = null;
        var b;
        var c = {1, 2};
        var f = () -> 5;
        var s = "text";
        s = 5;
    }
}`, '<p>Five errors, one per bad line. null has no type; there must be an initialiser; an array initialiser needs <code>new int[]{…}</code>; a lambda needs a target type; and s is a String for good. <code>var</code> also cannot be used for fields, parameters or return types. Use it when the right side makes the type obvious, not for <code>var x = process();</code>.</p>', { ce: true })}`
      },
      {
        id: 'records', title: 'Records',
        html: `<div data-widget="quiz" data-id="jm18a"></div>
${run('m18-record', code`
import java.util.*;

record Range(int lo, int hi) implements Comparable<Range> {
    static final Range EMPTY = new Range(0, 0);                 // static members are fine
    Range {                                                     // compact constructor: check or adjust
        if (lo > hi) throw new IllegalArgumentException(lo + " > " + hi);
    }                                                           // the fields are assigned automatically here
    Range(int hi) { this(0, hi); }                              // other constructors must call the main one
    int length() { return hi - lo; }
    Range withHi(int h) { return new Range(lo, h); }
    @Override public int compareTo(Range o) { return Integer.compare(length(), o.length()); }
}
record Team(String name, List<String> members) {
    Team { members = List.copyOf(members); }                    // defensive copy: assign the PARAMETER
}
public class Main {
    public static void main(String[] args) {
        Range r = new Range(2, 7);
        System.out.println(r + " " + r.lo() + " " + r.length() + " " + r.withHi(9) + " " + new Range(5));
        System.out.println(r.equals(new Range(2, 7)) + " " + (r.hashCode() == new Range(2, 7).hashCode()));
        try { new Range(3, 1); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
        List<String> m = new ArrayList<>(List.of("Rafi"));
        Team t = new Team("A", m);
        m.add("Mitu");
        System.out.println(t);
        record Pair(String word, int len) { }                   // local record: great inside a method
        System.out.println(new Pair("hi", 2));
    }
}`, { note: '<p>Records are <code>final</code>, extend <code>java.lang.Record</code>, can implement interfaces, and cannot have extra <b>instance</b> fields. They are immutable only on the surface: without the copy in <code>Team</code>, the list could still be changed from outside. An array component also breaks <code>equals</code>, because arrays compare by identity.</p>' })}
<p><b>Use them</b> for DTOs, keys of maps, several return values, and values in streams. <b>Not</b> for JPA entities (these need a no-argument constructor and changeable fields), or for objects that hide their state.</p>`
      },
      {
        id: 'sealed', title: 'Sealed types and pattern matching',
        html: `<p>A <b>sealed</b> type lists who may extend it. Each listed subtype must be <code>final</code>, <code>sealed</code>, or <code>non-sealed</code> (open again). Records are final already.</p>
<div data-widget="quiz" data-id="jm18b"></div>
${run('m18-sealed', code`
sealed interface Shape permits Circle, Rect, Group { }
record Circle(double r) implements Shape { }
record Rect(double w, double h) implements Shape { }
record Group(Shape a, Shape b) implements Shape { }

public class Main {
    static double area(Shape s) {
        return switch (s) {                                   // no default: the compiler knows all cases
            case Circle c -> Math.PI * c.r() * c.r();
            case Rect(double w, double h) -> w * h;           // record pattern takes it apart
            case Group(Shape a, Shape b) -> area(a) + area(b);
        };
    }
    static String describe(Object o) {
        return switch (o) {
            case null -> "nothing";                           // without this, null throws an NPE
            case Integer i when i > 100 -> "big number";      // guard
            case Integer i -> "number " + i;
            case String s when s.isBlank() -> "blank text";
            case String s -> "text of " + s.length();
            case int[] a -> "array of " + a.length;
            case Rect(var w, var h) when w == h -> "square " + w;
            case Shape s -> "shape";
            default -> o.getClass().getSimpleName();
        };
    }
    public static void main(String[] args) {
        System.out.println(area(new Group(new Rect(2, 3), new Group(new Rect(1, 1), new Rect(4, 1)))));
        for (Object o : new Object[]{null, 500, 7, " ", "hey", new int[3], new Rect(2, 2), new Circle(1), 2.5}) System.out.println(describe(o));
    }
}`, { note: '<p>Cases are tested from top to bottom. A general case before a more specific one is a compile error (“this case label is dominated by a preceding case label”).</p>' })}
${predict('m18-exhaust', code`
sealed interface Pay permits Card, Cash { }
record Card(String no) implements Pay { }
record Cash() implements Pay { }
public class Main {
    static String f(Pay p) {
        return switch (p) {
            case Card c -> "card";
        };
    }
    public static void main(String[] args) { System.out.println(f(new Cash())); }
}`, '<p>“the switch expression does not cover all possible input values”. This error is the whole point: when someone adds a third way to pay, the compiler finds every place that must be updated.</p>', { ce: true })}
${note('Is this against OOP?', `<p>Two ways to organise code. <b>Polymorphism</b> (a method in each class): easy to add new <i>types</i>, hard to add new operations. <b>Sealed types + switch</b>: easy to add new <i>operations</i>, and new types produce compile errors where work is needed. Use polymorphism for open hierarchies and behaviour that belongs to the object; use sealed data for closed sets such as commands, events, results or syntax trees.</p>`)}
${predict('m18-scope', code`
public class Main {
    static String f(Object o) {
        if (!(o instanceof String s)) return "not text";
        return s.toUpperCase();
    }
    static boolean g(Object o) { return o instanceof String s && s.length() > 2; }
    public static void main(String[] args) {
        System.out.println(f("abc") + " " + f(5) + " " + g("abc") + " " + g(null));
    }
}`, '<p>A pattern variable is in scope wherever the compiler can prove that the pattern matched. In f that is <b>after</b> the if, because the other path returned. <code>o instanceof String s || s.length() &gt; 2</code> would not compile.</p>')}`
      },
      {
        id: 'vt', title: 'Virtual threads and modules, in brief',
        html: `<div data-widget="quiz" data-id="jm18c"></div>
${run('m18-vt', code`
import java.time.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

public class Main {
    public static void main(String[] args) throws Exception {
        AtomicInteger done = new AtomicInteger();
        Instant t0 = Instant.now();
        try (ExecutorService ex = Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 0; i < 10_000; i++) ex.submit(() -> { Thread.sleep(200); return done.incrementAndGet(); });
        }                                                       // close() waits for all tasks
        long ms = Duration.between(t0, Instant.now()).toMillis();
        System.out.println(done + " tasks that each wait 200 ms");
        System.out.println("finished in under 5 seconds: " + (ms < 5000));
        Thread v = Thread.ofVirtual().name("v1").start(() -> System.out.println(Thread.currentThread().isVirtual()));
        v.join();
    }
}`, { note: '<p>One after another this would take over half an hour. Rules: do not pool virtual threads (create one per task), limit access to scarce resources with a Semaphore, and in Java 21–23 avoid long waits inside <code>synchronized</code>, because they hold the carrier thread (“pinning”); Java 24 removed that limit. More in Module 20.</p>' })}
<h3>Modules (Java 9)</h3>
${c(`// module-info.java
module com.example.shop {
    requires java.sql;               // what I need
    exports com.example.shop.api;    // the only package others may use, even if other classes are public
}`)}
<p>Modules add a level above packages. The JDK itself is split into modules, which is why reflection into JDK internals is now blocked by default. Many applications do not define their own modules. Know what <code>requires</code> and <code>exports</code> do.</p>`
      },
      {
        id: 'drills', title: '🎯 Drills: predict the output', html: `<p>Write the output on paper first. Then open the answer.</p>
${predict('m18-d1', code`
public class Main {
    static int days(int m) {
        return switch (m) {
            case 2 -> 28;
            case 4, 6, 9, 11 -> 30;
            default -> {
                if (m < 1 || m > 12) throw new IllegalArgumentException("month " + m);
                yield 31;
            }
        };
    }
    public static void main(String[] args) {
        System.out.println(days(2) + " " + days(9) + " " + days(12));
        try { days(13); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
        int n = 1;
        switch (n) { case 1: System.out.print("one "); case 2: System.out.print("two "); default: System.out.println("rest"); }
    }
}`, '<p>With <code>-&gt;</code> exactly one branch runs, and <code>yield</code> gives the value of a block. The old form with a colon falls through to the next case unless you write <code>break</code>.</p>')}
${predict('m18-d2', code`
public class Main {
    public static void main(String[] args) {
        String t = """
            Hello
              "World"
            one \
            line
            """;
        System.out.print(t);
        System.out.println(t.lines().count() + " " + t.endsWith("\n") + " " + t.startsWith(" "));
        String u = """
            x""";
        System.out.println(u.length());
    }
}`, '<p>The indentation that all lines share is removed; the closing <code>"""</code> counts too. A backslash at the end joins two lines. If the closing quotes stand on their own line, the text ends with a line break; in u it does not.</p>')}
${predict('m18-d3', code`
import java.util.*;

public class Main {
    record Data(int[] a, List<String> l) { }
    record Celsius(double v) { Celsius { v = Math.round(v * 10) / 10.0; } }
    public static void main(String[] args) {
        int[] arr = {1};
        Data x = new Data(arr, List.of("k")), y = new Data(new int[]{1}, List.of("k")), z = new Data(arr, List.of("k"));
        System.out.println(x.equals(y) + " " + x.equals(z));
        arr[0] = 5;
        System.out.println(x.a()[0]);
        System.out.println(new Celsius(36.66) + " " + new Celsius(36.7).equals(new Celsius(36.66)));
        try { List.of(1, 2).contains(null); } catch (NullPointerException e) { System.out.println("List.of hates null"); }
    }
}`, '<p>Records compare arrays with <code>==</code>, and the array can still be changed from outside. A compact constructor may adjust the <b>parameters</b>; the fields are assigned from them afterwards.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Record vs normal class? When not to use a record?', `<p>A record generates a constructor, accessors, equals, hashCode and toString from its components. It is final and shallowly immutable, and cannot extend a class or have extra instance fields. Do not use it for JPA entities, objects with changing state, or when you want to hide the data.</p>`, ['Can a record implement an interface? (Yes.)', 'Is it deeply immutable? (No.)', 'What is a compact constructor?', 'Record vs Lombok @Value? (Language feature vs build-time tool.)'])}
${iq('What are sealed classes for?', `<p>To control who can extend a type. The domain is modelled as a closed set, and switches over it can be checked for completeness. <code>final</code> allows nobody, sealed allows a list, a normal class allows everybody.</p>`)}
${iq('Is var dynamic typing?', `<p>No. The type is inferred at compile time and never changes. It works only for local variables with an initialiser, for-loop variables, try resources, and lambda parameters.</p>`)}
${iq('What new features have you used since Java 8?', `<p>Pick three and say <b>why</b>: records for DTOs and map keys, pattern matching to remove casts, text blocks for SQL and JSON, switch expressions, <code>List.of</code>, virtual threads for services that mostly wait. A concrete example from a project beats a list.</p>`)}
${iq('Platform threads vs virtual threads?', `<p>A platform thread is an OS thread: about 1 MB of stack reserved, expensive, thousands at most. A virtual thread is managed by the JVM, its stack lives on the heap and grows as needed, and millions are possible. While it waits, its carrier thread serves others. They improve <b>throughput</b> for waiting work, not the speed of one task.</p>`)}
${iq('How do switch expressions differ from switch statements?', `<p>They return a value, must cover all cases, and with <code>-&gt;</code> there is no fall-through. <code>yield</code> returns a value from a block.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m18-p-expr', 'An expression evaluator with sealed records', `<p>Model <code>Num</code>, <code>Var</code>, <code>Add</code> and <code>Mul</code>. Write <code>eval(expr, variables)</code>, <code>show(expr)</code>, and <code>simplify(expr)</code> with the rules x·0 = 0, x·1 = x, x+0 = x.</p>`, code`
import java.util.*;

sealed interface Expr { }
record Num(int v) implements Expr { }
record Var(String name) implements Expr { }
record Add(Expr l, Expr r) implements Expr { }
record Mul(Expr l, Expr r) implements Expr { }

public class Main {
    static int eval(Expr e, Map<String, Integer> env) {
        return switch (e) {
            case Num n -> n.v();
            case Var(String name) -> {
                Integer v = env.get(name);
                if (v == null) throw new NoSuchElementException("unknown variable " + name);
                yield v;
            }
            case Add(Expr l, Expr r) -> eval(l, env) + eval(r, env);
            case Mul(Expr l, Expr r) -> eval(l, env) * eval(r, env);
        };
    }
    static String show(Expr e) {
        return switch (e) {
            case Num n -> "" + n.v();
            case Var v -> v.name();
            case Add(Expr l, Expr r) -> "(" + show(l) + " + " + show(r) + ")";
            case Mul(Expr l, Expr r) -> show(l) + "*" + show(r);
        };
    }
    static Expr simplify(Expr e) {
        return switch (e) {
            case Add(Expr l, Expr r) -> switch (new Add(simplify(l), simplify(r))) {
                case Add(Num(int v), Expr x) when v == 0 -> x;
                case Add(Expr x, Num(int v)) when v == 0 -> x;
                case Add(Num(int a), Num(int b)) -> new Num(a + b);
                case Add a -> a;
            };
            case Mul(Expr l, Expr r) -> switch (new Mul(simplify(l), simplify(r))) {
                case Mul(Num(int v), Expr x) when v == 0 -> new Num(0);
                case Mul(Expr x, Num(int v)) when v == 0 -> new Num(0);
                case Mul(Num(int v), Expr x) when v == 1 -> x;
                case Mul(Expr x, Num(int v)) when v == 1 -> x;
                case Mul m -> m;
            };
            default -> e;
        };
    }
    public static void main(String[] args) {
        Expr e = new Add(new Mul(new Var("x"), new Num(1)), new Mul(new Num(0), new Var("y")));
        System.out.println(show(e) + " = " + eval(e, Map.of("x", 7, "y", 9)));
        System.out.println(simplify(e) + " " + simplify(new Add(new Num(2), new Num(3))));
        try { eval(e, Map.of("x", 1)); } catch (NoSuchElementException x) { System.out.println(x.getMessage()); }
    }
}`, { num: 'P1', sub: 'sealed + records + nested patterns', level: 'advanced', explain: '<p>Three operations were added without touching the data types. Nested patterns such as <code>Add(Num(int a), Num(int b))</code> read almost like the mathematical rule. This style is common in compilers and rule engines.</p>' })}
${prob('m18-p-result', 'A Result type instead of exceptions', `<p>Write a sealed <code>Result&lt;T&gt;</code> with <code>Ok</code> and <code>Err</code>, plus <code>map</code> and <code>flatMap</code>. Parse and validate an age without throwing.</p>`, code`
import java.util.function.*;

sealed interface Result<T> {
    record Ok<T>(T value) implements Result<T> { }
    record Err<T>(String error) implements Result<T> { }
    default <R> Result<R> flatMap(Function<? super T, Result<R>> f) {
        return switch (this) {
            case Ok<T> ok -> f.apply(ok.value());
            case Err<T> err -> new Err<>(err.error());
        };
    }
    default <R> Result<R> map(Function<? super T, ? extends R> f) { return flatMap(v -> new Ok<>(f.apply(v))); }
}
public class Main {
    static Result<Integer> parse(String s) {
        try { return new Result.Ok<>(Integer.parseInt(s.strip())); }
        catch (NumberFormatException e) { return new Result.Err<>("not a number: " + s); }
    }
    static Result<Integer> validAge(int n) {
        return n >= 0 && n <= 150 ? new Result.Ok<>(n) : new Result.Err<>("out of range: " + n);
    }
    public static void main(String[] args) {
        for (String s : new String[]{"20", "abc", "999"}) {
            String msg = switch (parse(s).flatMap(Main::validAge).map(a -> a + 1)) {
                case Result.Ok<Integer>(Integer v) -> "next year " + v;
                case Result.Err<Integer>(String e) -> "error, " + e;
            };
            System.out.println(msg);
        }
    }
}`, { num: 'P2', sub: 'errors as values', level: 'medium', explain: '<p>The caller cannot forget the error case, because the switch must handle it. Good for expected failures such as input validation. Exceptions remain right for bugs and for failures that should travel far up.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Name one or two features for each of Java 8, 11, 17 and 21.</li>
<li>Say where <code>var</code> is not allowed.</li>
<li>Write a record with validation and a defensive copy.</li>
<li>Model a closed set of types as sealed records and switch over it without a default.</li>
<li>Explain when polymorphism is better than a pattern switch.</li>
<li>Explain virtual threads in three sentences.</li></ul>
${J.doneButton('jm-18')}`
      }
    ]
  });
})();

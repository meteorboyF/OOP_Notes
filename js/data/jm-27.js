// Java Mastery · Module 27: tooling. The Maven project shown here lives in verify/tooling and is run by verify/tooling.js.
(function () {
  const { code, page, esc } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;
  const TOOL = OOP.JM_TOOL || { files: {}, good: '', bad: '' };
  const file = f => '<p class="jm-cap"><b>' + f + '</b></p>' + c((TOOL.files[f] || '(missing)').trimEnd());
  const text = s => '<pre class="out">' + esc(s) + '</pre>';

  Qz.jm27a = { q: '<p>A class sends e-mails through a <code>MailServer</code>. In its <b>unit test</b> you should…</p>', opts: ['use the real mail server', 'pass a mock or fake MailServer', 'skip the test', 'mock the class under test itself'], ans: 1, why: '<p>A unit test must be fast, repeatable, and must not send real mail. Replace what is slow or outside your program. Never mock the class you are testing: you would only test the mock.</p>' };
  Qz.jm27b = { q: '<p>Which Maven scope fits the JUnit dependency?</p>', opts: ['<code>compile</code>', '<code>runtime</code>', '<code>test</code>', '<code>provided</code>'], ans: 2, why: '<p>It is needed only to compile and run tests, and should not be part of the finished program. <code>runtime</code> suits a database driver, <code>provided</code> a servlet API that the server brings along.</p>' };
  Qz.jm27c = { q: '<p>What does a <code>PreparedStatement</code> protect you from?</p>', opts: ['deadlocks', 'SQL injection', 'connection leaks', 'NullPointerException'], ans: 1, why: '<p>The SQL is fixed first, and the values are sent separately. A value can never become a command. The database can also reuse the prepared plan.</p>' };

  page('jm-27', {
    title: 'Module 27 · Tooling: JUnit 5, Mockito, Maven, JDBC, logging, debugging',
    intro: `<p>“Which tools have you used?” is where many students lose points. This module walks through one small but complete project: a shop with a cart, an order service and a database.</p>
${note('Everything here was really run', `<p>The project was built with Maven, JUnit 5.12, Mockito 5.17 and the H2 database, and all 12 tests pass. The files on this page are the files of that project. The only exceptions are marked “not run”.</p>`)}
${note('By the end you can explain', `<ul><li>Maven: coordinates, scopes, lifecycle, version conflicts</li><li>JUnit 5: structure, parameterised tests, what makes a good test</li><li>Mockito: when, verify, and when <b>not</b> to mock</li><li>JDBC: prepared statements, transactions, injection</li><li>logging, and debugging with a method</li></ul>`)}`,
    sections: [
      {
        id: 'maven', title: 'Maven and Gradle',
        html: `<p>A build tool downloads libraries, compiles, tests and packages: the same way on every computer. Maven expects a fixed folder layout:</p>
<pre class="out">shop/
├── pom.xml
└── src/
    ├── main/java/shop/Cart.java
    └── test/java/shop/CartTest.java</pre>
${'<p class="jm-cap"><b>pom.xml</b></p>' + text((TOOL.files['pom.xml'] || '').trimEnd())}
<p><b>Lifecycle:</b> <code>validate → compile → test → package → verify → install → deploy</code>. Calling one runs all before it: <code>mvn package</code> also compiles and tests.</p>
<div class="table-wrap"><table><tr><th>Command</th><th>Does</th></tr><tr><td><code>mvn test</code></td><td>compile, run the tests</td></tr><tr><td><code>mvn clean package</code></td><td>delete <code>target/</code>, build the JAR</td></tr><tr><td><code>mvn dependency:tree</code></td><td>which library brings which</td></tr><tr><td><code>mvn test -Dtest=CartTest</code></td><td>only one test class</td></tr><tr><td><code>./mvnw …</code></td><td>the wrapper: uses the Maven version the project wants</td></tr></table></div>
<div data-widget="quiz" data-id="jm27b"></div>
${trap('Version conflicts', `<p>Library A needs X 1.0, library B needs X 2.0. Only one can be on the class path. Maven takes the one <b>nearest</b> to your project in the tree, not the newest. The result may be a <code>NoSuchMethodError</code> at run time. Look with <code>dependency:tree</code> and fix the version in <code>dependencyManagement</code>, as this project does for byte-buddy.</p>`)}
<p><b>Gradle</b> does the same job with a script instead of XML. It is faster on big projects, because it rebuilds only what changed. The same dependencies (not run):</p>
${c(`// build.gradle.kts
plugins { java }
repositories { mavenCentral() }
dependencies {
    runtimeOnly("com.h2database:h2:2.3.232")
    testImplementation("org.junit.jupiter:junit-jupiter:5.12.2")
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}
tasks.test { useJUnitPlatform() }`)}`
      },
      {
        id: 'junit', title: 'JUnit 5',
        html: `${file('src/main/java/shop/Cart.java')}
${file('src/test/java/shop/CartTest.java')}
<p>Result of <code>mvn test</code> for the whole project:</p>
${text(TOOL.good)}
<p>Now a small mistake is planted: <code>sum &gt; 10_000</code> instead of <code>&gt;=</code>. Real output:</p>
${text(TOOL.bad)}
<p>Only the test <b>exactly on the limit</b> notices. Mistakes live at borders, so test just below, on, and just above.</p>
<div class="table-wrap"><table><tr><th>Annotation</th><th>Meaning</th></tr><tr><td><code>@Test</code></td><td>a test method</td></tr><tr><td><code>@BeforeEach</code>, <code>@AfterEach</code></td><td>around every test</td></tr><tr><td><code>@BeforeAll</code>, <code>@AfterAll</code></td><td>once per class, static</td></tr><tr><td><code>@ParameterizedTest</code></td><td>the same test with many inputs</td></tr><tr><td><code>@Nested</code>, <code>@DisplayName</code></td><td>grouping, readable names</td></tr><tr><td><code>@Disabled("reason")</code></td><td>switched off</td></tr></table></div>
<p>JUnit creates a <b>new object of the test class for every test</b>, so fields are not shared. The order of the tests is not something to rely on.</p>
${tip('What makes a good test', `<ul><li><b>Arrange, act, assert</b>, with one reason to fail.</li><li>The name says what should happen: <code>refusedPaymentSavesNothing</code>.</li><li>Independent of other tests, of the clock, the network and random numbers.</li><li>It tests <b>behaviour</b>, not private methods.</li><li>You have seen it <b>fail</b> once. A test that cannot fail is worth nothing.</li></ul>`)}`
      },
      {
        id: 'mockito', title: 'Mockito',
        html: `<p>How do you test the order service without real payments? Give it stand-ins. This works only because the class <b>receives</b> its dependencies in the constructor.</p>
${file('src/main/java/shop/OrderService.java')}
${file('src/test/java/shop/OrderServiceTest.java')}
<div class="table-wrap"><table><tr><th>Word</th><th>Meaning</th></tr><tr><td><b>Stub</b></td><td>returns prepared answers: <code>when(…).thenReturn(…)</code></td></tr><tr><td><b>Mock</b></td><td>also checks how it was called: <code>verify(…)</code></td></tr><tr><td><b>Fake</b></td><td>a simple working version, such as an in-memory repository</td></tr><tr><td><b>Spy</b></td><td>a real object with some methods replaced</td></tr></table></div>
<p>A mock returns 0, false, null or an empty collection for calls you did not prepare.</p>
<div data-widget="quiz" data-id="jm27a"></div>
${trap('Common Mockito mistakes', `<ul><li><b>Mixing matchers and values:</b> <code>charge(anyString(), 500)</code> fails. Use matchers for all: <code>charge(anyString(), eq(500))</code>.</li><li><b>Mocking everything:</b> the test then repeats the code line by line and breaks at every change. Do not mock simple values such as Cart; use real ones.</li><li><b>Verifying too much:</b> check the effects that matter, not each call.</li></ul>`)}`
      },
      {
        id: 'jdbc', title: 'JDBC',
        html: `<p>JDBC is the standard interface to SQL databases. Steps: <b>Connection</b> → <b>PreparedStatement</b> → execute → <b>ResultSet</b> → close everything (try-with-resources).</p>
${file('src/main/java/shop/AccountDao.java')}
${file('src/test/java/shop/AccountDaoTest.java')}
<div data-widget="quiz" data-id="jm27c"></div>
<ul><li><b>Transaction:</b> all or nothing. By default, every statement is its own transaction (auto-commit), so a transfer needs <code>setAutoCommit(false)</code>.</li>
<li><b>ACID:</b> atomic, consistent, isolated, durable.</li>
<li><b>executeQuery</b> returns rows, <b>executeUpdate</b> the number of changed rows.</li>
<li>Opening a connection is slow. Applications use a <b>pool</b> such as HikariCP, where <code>close()</code> gives the connection back.</li>
<li><b>Many inserts:</b> <code>addBatch()</code> and <code>executeBatch()</code>.</li>
<li>JPA/Hibernate map objects to tables on top of JDBC. Know the <b>N+1 problem</b>: one query for a list, then one more for each element.</li></ul>`
      },
      {
        id: 'logging', title: 'Logging',
        html: `<p><code>System.out.println</code> has no level, no time, and cannot be switched off. Use a logger. The usual choice is <b>SLF4J</b> (the interface) with <b>Logback</b> (the implementation). Typical code (not run here):</p>
${c(`private static final Logger log = LoggerFactory.getLogger(OrderService.class);

log.info("order {} saved for {}", id, customer);       // {} is filled in only if the level is on
log.error("order {} failed", id, exception);           // the exception goes last, without {}`)}
<p>The JDK has its own simple logger. The ideas are the same:</p>
${run('m27-log', code`
import java.util.logging.*;

public class Main {
    static String expensive() { System.out.println("   (expensive text built)"); return "details"; }
    public static void main(String[] args) {
        Logger log = Logger.getLogger("shop.orders");
        log.setUseParentHandlers(false);
        log.addHandler(new Handler() {
            private final Formatter f = new SimpleFormatter();
            @Override public void publish(LogRecord r) { System.out.println(r.getLevel() + " [" + r.getLoggerName() + "] " + f.formatMessage(r)); }
            @Override public void flush() { }
            @Override public void close() { }
        });
        log.setLevel(Level.INFO);
        log.info("shop started");
        log.log(Level.WARNING, "order {0} failed for {1}", new Object[]{17, "Rafi"});
        log.fine("never shown: " + expensive());          // the text is built anyway
        log.fine(() -> "never shown: " + expensive());    // the lambda is not even called
        log.setLevel(Level.FINE);
        log.fine(() -> "now shown");
    }
}`)}
<p><b>Levels:</b> ERROR (someone must act), WARN (strange, but we go on), INFO (important events), DEBUG (for developers), TRACE (everything). <b>Never log</b> passwords, card numbers or tokens. Log an exception <b>once</b>, where it is handled: “log and rethrow” prints it five times.</p>`
      },
      {
        id: 'debug', title: 'Debugging with a method',
        html: `${predict('m27-trace', code`
public class Main {
    static int parse(String s) { return Integer.parseInt(s.trim()); }
    static void load(String s) {
        try { parse(s); }
        catch (NumberFormatException e) { throw new IllegalStateException("cannot load settings", e); }
    }
    public static void main(String[] args) {
        try { load(" 12x "); }
        catch (IllegalStateException e) {
            Throwable root = e;
            while (root.getCause() != null) root = root.getCause();
            System.out.println("top:  " + e.getMessage());
            System.out.println("root: " + root.getMessage());
            for (StackTraceElement f : root.getStackTrace())
                if (f.getClassName().equals("Main")) { System.out.println("first line of ours: " + f); break; }
        }
    }
}`, '<p>How to read a stack trace: go to the <b>last</b> “Caused by”. Read its message. Then find the first line that belongs to <b>your</b> code. That is usually the place to look, and it takes ten seconds.</p>')}
<ol><li><b>Reproduce</b> it, with the smallest input that fails. Best as a failing test.</li>
<li><b>Read</b> the message and the trace, really.</li>
<li><b>Guess</b> one cause, and check it. Change one thing at a time.</li>
<li><b>Halve</b> the search area: is the data still right in the middle? <code>git bisect</code> does this with commits.</li>
<li><b>Fix</b> the cause, not the symptom, and keep the test.</li></ol>
<p><b>In IntelliJ:</b></p>
<div class="table-wrap"><table><tr><th>Feature</th><th>For</th></tr><tr><td>Step Over / Into / Out</td><td>next line / into the method / back to the caller</td></tr><tr><td>Conditional breakpoint (right-click it)</td><td>stop only when <code>i == 999</code></td></tr><tr><td>Exception breakpoint</td><td>stop where an exception is <b>thrown</b></td></tr><tr><td>Evaluate Expression</td><td>run code while paused</td></tr><tr><td>Drop Frame (Reset Frame)</td><td>go back to the start of the method</td></tr></table></div>`
      },
      {
        id: 'drills', title: '🎯 Drills: predict the output', html: `<p>Write the output on paper first. Then open the answer.</p>
${predict('m27-d1', code`
public class Main {
    static int discount(int price) { assert price >= 0 : "negative"; return price / 10; }
    public static void main(String[] args) {
        System.out.println(discount(-50));
        System.out.println(0.1 + 0.2 == 0.3);
        System.out.println(Math.abs(0.1 + 0.2 - 0.3) < 1e-9);
        System.out.println(new int[]{1}.equals(new int[]{1}) + " " + java.util.Arrays.equals(new int[]{1}, new int[]{1}));
    }
}`, '<p><code>assert</code> is <b>off</b> unless you start Java with <code>-ea</code> (Maven switches it on for tests). So never use it to check input. In JUnit, compare doubles with a tolerance, <code>assertEquals(0.3, x, 1e-9)</code>, and arrays with <code>assertArrayEquals</code>.</p>')}
${predict('m27-d2', code`
public class Main {
    static void save() { throw new IllegalArgumentException("bad row 17"); }
    static void bad() { try { save(); } catch (RuntimeException e) { throw new IllegalStateException("save failed"); } }
    static void good() { try { save(); } catch (RuntimeException e) { throw new IllegalStateException("save failed", e); } }
    public static void main(String[] args) {
        for (Runnable r : new Runnable[]{Main::bad, Main::good}) {
            try { r.run(); }
            catch (IllegalStateException e) { System.out.println(e.getMessage() + ", cause: " + e.getCause()); }
        }
    }
}`, '<p>One missing argument, and the information “row 17” is gone for ever. Always pass the cause on when you wrap an exception.</p>')}
${predict('m27-d3', code`
public class Main {
    static String unsafe(String user) { return "select * from users where name = '" + user + "'"; }
    public static void main(String[] args) {
        System.out.println(unsafe("Rafi"));
        System.out.println(unsafe("' or '1'='1"));
        System.out.println(unsafe("O'Brien"));
    }
}`, '<p>The second query returns every user. The third is not even an attack: a normal name with an apostrophe breaks the SQL. A PreparedStatement solves both.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Unit test vs integration test?', `<p>A unit test checks one class alone: milliseconds, no database or network. An integration test checks parts together, such as a DAO with a real database. Have many unit tests, fewer integration tests, and a few for the whole system (the test pyramid).</p>`)}
${iq('Mock vs stub vs spy?', `<p>A stub gives prepared answers. A mock also records calls, so you can verify them. A spy wraps a real object.</p>`)}
${iq('How do you make code testable?', `<p>Pass dependencies in through the constructor, avoid static state and <code>new</code> of services inside methods, separate calculation from input and output, and inject a Clock.</p>`)}
${iq('Is 100% coverage the goal?', `<p>No. Coverage shows which lines ran, not whether anything was checked. Low coverage is a warning; high coverage is no proof. Test the risky logic and the borders.</p>`)}
${iq('What happens in mvn package? What are scopes?', `<p>All phases up to package: compile, test, build the JAR. Scopes decide where a dependency is available: compile (everywhere), provided (not packaged), runtime (not for compiling), test.</p>`, ['SNAPSHOT vs release version? (A snapshot can change, a release never does.)', 'How do you solve a version conflict?'])}
${iq('Statement vs PreparedStatement?', `<p>PreparedStatement separates SQL and values: safe against injection, and often faster when repeated. Table or column names cannot be parameters; check those against a list of allowed names.</p>`)}
${iq('What is a transaction? Name the isolation problems.', `<p>A group of changes that succeeds or fails as a whole. Problems between parallel transactions: <b>dirty read</b> (uncommitted data), <b>non-repeatable read</b> (a row changes), <b>phantom read</b> (new rows appear). Higher isolation prevents more and costs speed.</p>`)}
${iq('How do you debug a problem that happens only in production?', `<p>Collect evidence: logs with a request id, metrics, thread or heap dumps. Compare what differs: data, load, versions, settings. Build a failing test from it. Add a targeted log line if evidence is missing.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m27-p-bugs', 'Write the tests that find the bugs', `<p>This <code>median</code> has three bugs: <code>Arrays.sort(a); return a[a.length / 2];</code> with <code>int[] a</code>. Write test cases that find each, then fix it.</p>`, code`
import java.util.*;
import java.util.function.*;

public class Main {
    static double buggy(int[] a) { Arrays.sort(a); return a[a.length / 2]; }
    static double fixed(int[] a) {
        if (a.length == 0) throw new IllegalArgumentException("no values");
        int[] b = a.clone();                                      // do not change the caller's array
        Arrays.sort(b);
        int m = b.length / 2;
        return b.length % 2 == 1 ? b[m] : ((double) b[m - 1] + b[m]) / 2;     // double: no overflow
    }
    static void check(String name, BooleanSupplier test) {
        boolean ok;
        try { ok = test.getAsBoolean(); } catch (RuntimeException e) { ok = false; name += " (" + e.getClass().getSimpleName() + ")"; }
        System.out.println((ok ? "  ok    " : "  FAIL  ") + name);
    }
    static void suite(ToDoubleFunction<int[]> median) {
        check("odd count", () -> median.applyAsDouble(new int[]{3, 1, 2}) == 2);
        check("even count takes the middle of two", () -> median.applyAsDouble(new int[]{1, 2, 3, 4}) == 2.5);
        check("input stays unchanged", () -> { int[] a = {3, 1, 2}; median.applyAsDouble(a); return a[0] == 3; });
        check("huge values", () -> median.applyAsDouble(new int[]{Integer.MAX_VALUE, Integer.MAX_VALUE}) == Integer.MAX_VALUE);
        check("empty input is refused clearly", () -> {
            try { median.applyAsDouble(new int[0]); return false; } catch (IllegalArgumentException e) { return true; }
        });
    }
    public static void main(String[] args) {
        System.out.println("buggy:"); suite(Main::buggy);
        System.out.println("fixed:"); suite(Main::fixed);
    }
}`, { num: 'P1', sub: 'think like a tester', level: 'medium', hint: '<p>Odd and even count, empty input, very large values, and side effects.</p>', explain: '<p>The “huge values” test passes for the buggy version by luck. It is there for the <b>fix</b>: <code>(b[m-1] + b[m]) / 2.0</code> would overflow. Good test lists come from asking “which inputs are special?”.</p>' })}
${prob('m27-p-clock', 'Test code that depends on time', `<p>Write a <code>LoginGuard</code>: after 3 wrong passwords the account is locked for 10 minutes. Test the lock without waiting 10 minutes.</p>`, code`
import java.time.*;
import java.util.*;

public class Main {
    static class LoginGuard {
        private static final int LIMIT = 3;
        private static final Duration LOCK = Duration.ofMinutes(10);
        private final Clock clock;
        private final Map<String, Integer> failures = new HashMap<>();
        private final Map<String, Instant> lockedUntil = new HashMap<>();
        LoginGuard(Clock clock) { this.clock = clock; }                 // the real program passes Clock.systemUTC()
        boolean isLocked(String user) {
            Instant until = lockedUntil.get(user);
            if (until == null) return false;
            if (clock.instant().isBefore(until)) return true;
            lockedUntil.remove(user);
            return false;
        }
        void failed(String user) {
            if (failures.merge(user, 1, Integer::sum) >= LIMIT) {
                lockedUntil.put(user, clock.instant().plus(LOCK));
                failures.remove(user);
            }
        }
        void succeeded(String user) { failures.remove(user); }
    }
    static class FakeClock extends Clock {
        private Instant now = Instant.parse("2024-01-01T00:00:00Z");
        void advance(Duration d) { now = now.plus(d); }
        @Override public Instant instant() { return now; }
        @Override public ZoneId getZone() { return ZoneOffset.UTC; }
        @Override public Clock withZone(ZoneId z) { return this; }
    }
    public static void main(String[] args) {
        FakeClock clock = new FakeClock();
        LoginGuard g = new LoginGuard(clock);
        g.failed("rafi"); g.failed("rafi");
        System.out.println("after 2: " + g.isLocked("rafi"));
        g.failed("rafi");
        System.out.println("after 3: " + g.isLocked("rafi") + ", other user: " + g.isLocked("mitu"));
        clock.advance(Duration.ofMinutes(10).minusSeconds(1));
        System.out.println("9:59 later: " + g.isLocked("rafi"));
        clock.advance(Duration.ofSeconds(1));
        System.out.println("10:00 later: " + g.isLocked("rafi"));
        g.failed("mitu"); g.failed("mitu"); g.succeeded("mitu"); g.failed("mitu");
        System.out.println("a success resets the count: " + g.isLocked("mitu"));
    }
}`, { num: 'P2', sub: 'fake clock', level: 'medium', explain: '<p>Ten minutes pass in microseconds, and the test gives the same result every day. This is the practical benefit of dependency injection.</p>' })}
${prob('m27-p-build', 'Build order (what Maven does with modules)', `<p>Given modules and what each depends on, print a valid build order. Report a cycle with its path.</p>`, code`
import java.util.*;

public class Main {
    static List<String> order(Map<String, List<String>> deps) {
        List<String> out = new ArrayList<>();
        Map<String, Integer> state = new HashMap<>();              // 1 = in progress, 2 = done
        for (String m : new TreeSet<>(deps.keySet())) visit(m, deps, state, new ArrayDeque<>(), out);
        return out;
    }
    private static void visit(String m, Map<String, List<String>> deps, Map<String, Integer> state, Deque<String> path, List<String> out) {
        int s = state.getOrDefault(m, 0);
        if (s == 2) return;
        path.addLast(m);
        if (s == 1) {
            List<String> p = new ArrayList<>(path);
            throw new IllegalStateException("cycle: " + String.join(" -> ", p.subList(p.indexOf(m), p.size())));
        }
        state.put(m, 1);
        for (String d : deps.getOrDefault(m, List.of())) visit(d, deps, state, path, out);
        state.put(m, 2);
        path.removeLast();
        out.add(m);                                                // after everything it needs
    }
    public static void main(String[] args) {
        System.out.println(order(Map.of("app", List.of("web", "core"), "web", List.of("core", "util"), "core", List.of("util"), "util", List.of())));
        try { order(Map.of("a", List.of("b"), "b", List.of("c"), "c", List.of("b"))); }
        catch (IllegalStateException e) { System.out.println(e.getMessage()); }
    }
}`, { num: 'P3', sub: 'topological sort, LeetCode 210', level: 'advanced', explain: '<p>Depth-first search: a module is added after all its dependencies. Meeting a module that is still “in progress” means a cycle. The same algorithm orders courses with prerequisites, and cells in a spreadsheet.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Create a Maven project with JUnit and run its tests from the command line.</li>
<li>Explain the lifecycle and the four main scopes.</li>
<li>Write a parameterised test that covers a border.</li>
<li>Test a service with two mocks, including “was never called”.</li>
<li>Say when not to mock.</li>
<li>Write a DAO with prepared statements and a transaction with rollback.</li>
<li>Demonstrate SQL injection and prevent it.</li>
<li>Find the right line in a long stack trace within seconds.</li></ul>
${J.doneButton('jm-27')}`
      }
    ]
  });
})();

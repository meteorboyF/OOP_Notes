// Java Mastery · Module 25: date and time, reflection, networking.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm25a = { q: '<p>You store the moment when an order was placed, for users in many countries. Which type?</p>', opts: ['<code>LocalDateTime</code>', '<code>Instant</code>', '<code>LocalDate</code>', '<code>java.util.Date</code>'], ans: 1, why: '<p>An Instant is one point on the world’s time line. A LocalDateTime has no zone, so “10:00” could be 24 different moments. Convert to the user’s zone only for display.</p>' };
  Qz.jm25b = { q: '<p>Which protocol do video calls usually use for the picture, and why?</p>', opts: ['TCP, because nothing may be lost', 'UDP, because a late frame is useless anyway', 'HTTP, because it is simple', 'FTP'], ans: 1, why: '<p>TCP would stop and resend lost data, and everything after it has to wait. With UDP, one frame is missing and the call goes on.</p>' };

  page('jm-25', {
    title: 'Module 25 · Date and time, reflection, networking',
    intro: `<p>Three smaller topics that every working Java developer meets: correct dates, the mechanism behind Spring and JUnit, and programs that talk to each other.</p>
${note('By the end you can explain', `<ul><li>which <code>java.time</code> class to use when</li><li>time zones, daylight saving, and the formatting traps</li><li>what reflection can do, what it costs, and who uses it</li><li>annotations at run time, and dynamic proxies</li><li>TCP vs UDP, sockets, and the HTTP client</li></ul>`)}`,
    sections: [
      {
        id: 'time', title: 'java.time',
        html: `<div class="table-wrap"><table><tr><th>Class</th><th>Meaning</th><th>Example</th></tr>
<tr><td><code>LocalDate</code></td><td>a date</td><td>birthday</td></tr>
<tr><td><code>LocalTime</code></td><td>a time of day</td><td>shop opens 09:00</td></tr>
<tr><td><code>LocalDateTime</code></td><td>both, <b>without</b> a zone</td><td>text on a wedding card</td></tr>
<tr><td><code>Instant</code></td><td>a moment, in UTC</td><td>log entry, order time</td></tr>
<tr><td><code>ZonedDateTime</code></td><td>date, time and zone rules</td><td>meeting at 10:00 in New York</td></tr>
<tr><td><code>Duration</code></td><td>exact time: seconds, nanoseconds</td><td>timeout</td></tr>
<tr><td><code>Period</code></td><td>calendar time: years, months, days</td><td>“one month”</td></tr></table></div>
<p>All are <b>immutable</b> and thread-safe. The old <code>Date</code> and <code>Calendar</code> are changeable, count months from 0, and years from 1900.</p>
<div data-widget="quiz" data-id="jm25a"></div>
${run('m25-time', code`
import java.time.*;
import java.time.format.*;
import java.time.temporal.*;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        LocalDate d = LocalDate.of(2024, 1, 31);
        d.plusDays(1);                                               // result thrown away: d does not change
        System.out.println(d + " " + d.plusMonths(1) + " " + d.getDayOfWeek() + " leap " + d.isLeapYear());
        LocalDate birth = LocalDate.of(2003, 5, 20), today = LocalDate.of(2024, 5, 19);
        System.out.println(Period.between(birth, today) + " " + ChronoUnit.YEARS.between(birth, today) + " years, " + ChronoUnit.DAYS.between(birth, today) + " days");
        System.out.println(d.with(TemporalAdjusters.firstDayOfNextMonth()) + " " + d.with(TemporalAdjusters.next(DayOfWeek.FRIDAY)));

        Instant t = Instant.parse("2024-06-01T12:00:00Z");
        ZonedDateTime dhaka = t.atZone(ZoneId.of("Asia/Dhaka")), ny = t.atZone(ZoneId.of("America/New_York"));
        System.out.println(dhaka.toLocalTime() + " " + ny.toLocalTime() + " same moment: " + dhaka.isEqual(ny) + ", equals: " + dhaka.equals(ny));
        ZonedDateTime before = ZonedDateTime.of(2024, 3, 9, 12, 0, 0, 0, ZoneId.of("America/New_York"));   // clocks change that night
        System.out.println(before.plusDays(1).toLocalTime() + " vs " + before.plusHours(24).toLocalTime());
        DateTimeFormatter f = DateTimeFormatter.ofPattern("EEE, dd MMM uuuu HH:mm", Locale.ENGLISH);
        System.out.println(dhaka.format(f) + " | " + Duration.ofMinutes(135) + " | " + LocalDate.parse("05/02/2024", DateTimeFormatter.ofPattern("dd/MM/uuuu")));
        try { LocalDate.of(2023, 2, 29); } catch (DateTimeException e) { System.out.println(e.getMessage()); }
    }
}`, { note: '<p>31 January plus one month is 29 February: the last valid day. “Plus one day” keeps the time on the clock; “plus 24 hours” does not when daylight saving starts. For storage use ISO text or an Instant, and always name the zone.</p>' })}
${predict('m25-pattern', code`
import java.time.*;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        LocalDateTime t = LocalDateTime.of(2024, 12, 30, 15, 7);
        for (String p : new String[]{"yyyy-MM-dd", "YYYY-MM-dd", "yyyy-mm-dd", "hh:mm", "HH:mm"})
            System.out.println(p + "  " + t.format(DateTimeFormatter.ofPattern(p, Locale.US)));
    }
}`, '<p><code>YYYY</code> is the year of the <b>week</b>: in the last days of December it may already be the next year. This bug has hit well-known companies, and tests in June never find it. <code>mm</code> is minutes, <code>MM</code> months. <code>hh</code> is 1 to 12, <code>HH</code> 0 to 23.</p>')}
${tip('Testable time', `<p>Do not call <code>LocalDate.now()</code> deep inside your logic. Pass a <code>Clock</code>, and use <code>Clock.fixed(…)</code> in tests. For measuring how long something takes, use <code>System.nanoTime()</code>: the wall clock can jump.</p>`)}
<p><code>SimpleDateFormat</code> is <b>not</b> thread-safe; sharing one in a static field gives wrong dates under load. <code>DateTimeFormatter</code> is safe.</p>`
      },
      {
        id: 'reflect', title: 'Reflection',
        html: `<p>Reflection lets a program look at classes, and use them, <b>by name at run time</b>. It is how frameworks work with classes they have never seen: Spring (injection), JUnit (finding tests), Jackson (JSON), Hibernate.</p>
${run('m25-reflect', code`
import java.lang.reflect.*;
import java.util.*;

public class Main {
    static class Account {
        private int balance = 100;
        public Account() { }
        private Account(int b) { balance = b; }
        public int deposit(int x) { if (x < 0) throw new IllegalArgumentException("negative"); return balance += x; }
        private String secret(String s) { return "secret " + s; }
    }
    public static void main(String[] args) throws Exception {
        Class<?> k = Class.forName("Main$Account");
        System.out.println(k.getSimpleName() + " extends " + k.getSuperclass().getSimpleName() + ", " + Modifier.toString(k.getModifiers()));
        Object o = k.getDeclaredConstructor().newInstance();
        Method dep = k.getMethod("deposit", int.class);
        System.out.println(dep.invoke(o, 50));
        Field f = k.getDeclaredField("balance");
        f.setAccessible(true);                                     // private is no protection here
        f.setInt(o, 9999);
        System.out.println(f.get(o));
        Method m = k.getDeclaredMethod("secret", String.class);
        m.setAccessible(true);
        System.out.println(m.invoke(o, "x"));
        try { dep.invoke(o, -1); }
        catch (InvocationTargetException e) { System.out.println("wrapped: " + e.getCause()); }
        try { k.getMethod("secret", String.class); } catch (NoSuchMethodException e) { System.out.println("getMethod finds only public ones"); }
        try { String.class.getDeclaredField("value").setAccessible(true); }
        catch (InaccessibleObjectException e) { System.out.println("the module system protects the JDK"); }
    }
}`, { note: '<p><code>getMethods()</code>: all public ones, inherited too. <code>getDeclaredMethods()</code>: all of this class, private too, but none inherited.</p>' })}
<p><b>The price:</b> no compile-time checks (a renamed method fails only at run time), slower than a direct call, breaks encapsulation, and hard for tools to follow. Use it in frameworks and tests, not in ordinary code.</p>
${run('m25-junit', code`
import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

public class Main {
    @Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD)        // without RUNTIME it would be invisible here
    @interface Test { Class<? extends Throwable> expected() default None.class; }
    static class None extends Throwable { }

    static class CalcTest {
        @Test void adds() { check(1 + 1 == 2); }
        @Test void broken() { check(1 + 1 == 3); }
        @Test(expected = ArithmeticException.class) void divides() { int x = 1 / 0; }
        @Test(expected = ArithmeticException.class) void dividesDouble() { double x = 1.0 / 0; }     // gives Infinity
        void helper() { throw new RuntimeException("must not run"); }
        static void check(boolean b) { if (!b) throw new AssertionError("check failed"); }
    }
    static void runTests(Class<?> k) throws Exception {
        Method[] ms = k.getDeclaredMethods();
        Arrays.sort(ms, Comparator.comparing(Method::getName));             // the order is not defined
        for (Method m : ms) {
            Test t = m.getAnnotation(Test.class);
            if (t == null) continue;
            var ctor = k.getDeclaredConstructor(); ctor.setAccessible(true); m.setAccessible(true);
            Throwable thrown = null;
            try { m.invoke(ctor.newInstance()); }                           // a new object for every test
            catch (InvocationTargetException e) { thrown = e.getCause(); }
            boolean ok = thrown == null ? t.expected() == None.class : t.expected().isInstance(thrown);
            System.out.println((ok ? "PASS " : "FAIL ") + m.getName() + (ok ? "" : ": " + (thrown == null ? "nothing was thrown" : thrown.getMessage())));
        }
    }
    public static void main(String[] args) throws Exception { runTests(CalcTest.class); }
}`, { title: 'A tiny JUnit' })}
${run('m25-proxy', code`
import java.lang.reflect.*;
import java.util.*;

public class Main {
    interface Repo { String find(int id); void save(String s); }
    static class RealRepo implements Repo {
        public String find(int id) { return "user" + id; }
        public void save(String s) { throw new IllegalStateException("disk full"); }
    }
    @SuppressWarnings("unchecked")
    static <T> T logged(Class<T> type, T target) {
        InvocationHandler h = (proxy, method, args) -> {
            System.out.println("-> " + method.getName() + Arrays.toString(args));
            try { return method.invoke(target, args); }
            catch (InvocationTargetException e) { throw e.getCause(); }       // unwrap, or callers see the wrong exception
        };
        return (T) Proxy.newProxyInstance(type.getClassLoader(), new Class<?>[]{type}, h);
    }
    public static void main(String[] args) {
        Repo r = logged(Repo.class, new RealRepo());
        System.out.println(r.find(7));
        try { r.save("x"); } catch (IllegalStateException e) { System.out.println("caught " + e.getMessage()); }
        System.out.println(Proxy.isProxyClass(r.getClass()) + " " + (r instanceof RealRepo));
    }
}`, { note: '<p>A <b>dynamic proxy</b> implements an interface at run time and sends every call to one handler. Spring’s <code>@Transactional</code> works on this idea. It also explains a famous trap: a method that calls another method of <b>the same object</b> does not pass through the proxy, so the annotation has no effect.</p>' })}`
      },
      {
        id: 'net', title: 'Networking',
        html: `<div class="table-wrap"><table><tr><th></th><th>TCP</th><th>UDP</th></tr><tr><td>Connection</td><td>yes, set up first (three-way handshake)</td><td>no</td></tr><tr><td>Delivery</td><td>complete and in order</td><td>may be lost, doubled, or out of order</td></tr><tr><td>Unit</td><td>a <b>stream</b> of bytes, no message borders</td><td>separate packets</td></tr><tr><td>Used for</td><td>web, mail, files, databases</td><td>DNS, games, calls, and QUIC (HTTP/3)</td></tr><tr><td>Java</td><td><code>Socket</code>, <code>ServerSocket</code></td><td><code>DatagramSocket</code></td></tr></table></div>
<div data-widget="quiz" data-id="jm25b"></div>
${run('m25-tcp', code`
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;

public class Main {
    static void serve(Socket s) {
        try (s; BufferedReader in = new BufferedReader(new InputStreamReader(s.getInputStream(), StandardCharsets.UTF_8));
             PrintWriter out = new PrintWriter(s.getOutputStream(), true, StandardCharsets.UTF_8)) {
            for (String line; (line = in.readLine()) != null && !line.equals("bye"); ) out.println("echo " + line);
        } catch (IOException e) { System.out.println("client lost"); }
    }
    static String talk(int port, String msg) throws IOException {
        try (Socket s = new Socket(InetAddress.getLoopbackAddress(), port)) {
            s.setSoTimeout(5000);                                    // never wait forever
            PrintWriter out = new PrintWriter(s.getOutputStream(), true, StandardCharsets.UTF_8);
            BufferedReader in = new BufferedReader(new InputStreamReader(s.getInputStream(), StandardCharsets.UTF_8));
            out.println(msg);
            String answer = in.readLine();
            out.println("bye");
            return answer;
        }
    }
    public static void main(String[] args) throws Exception {
        try (ServerSocket server = new ServerSocket(0, 50, InetAddress.getLoopbackAddress())) {   // 0 = any free port
            Thread acceptor = Thread.startVirtualThread(() -> {
                try { while (true) { Socket s = server.accept(); Thread.startVirtualThread(() -> serve(s)); } }
                catch (IOException e) { System.out.println("server closed"); }
            });
            System.out.println(talk(server.getLocalPort(), "hello"));
            System.out.println(talk(server.getLocalPort(), "again"));
            server.close();                                          // this ends accept()
            acceptor.join();
        }
    }
}`, { note: '<p>One thread per client: with virtual threads this simple design works for thousands of clients. TCP has no messages, so you need a <b>protocol</b>: here, one line is one message.</p>' })}
${run('m25-http', code`
import com.sun.net.httpserver.HttpServer;
import java.net.*;
import java.net.http.*;
import java.nio.charset.StandardCharsets;
import java.time.Duration;

public class Main {
    public static void main(String[] args) throws Exception {
        URI u = URI.create("https://shop.example:8443/items/7?sort=price&x=a%20b#top");
        System.out.println(u.getHost() + " " + u.getPort() + " " + u.getPath() + " " + u.getQuery() + " " + u.getFragment());
        System.out.println(URLEncoder.encode("a b&c=\u00e9", StandardCharsets.UTF_8));

        HttpServer server = HttpServer.create(new InetSocketAddress(InetAddress.getLoopbackAddress(), 0), 0);
        server.createContext("/hi", ex -> {
            byte[] body = (ex.getRequestMethod() + " " + new String(ex.getRequestBody().readAllBytes())).getBytes();
            ex.getResponseHeaders().add("Content-Type", "text/plain");
            ex.sendResponseHeaders(200, body.length);
            try (var out = ex.getResponseBody()) { out.write(body); }
        });
        server.start();
        URI base = URI.create("http://127.0.0.1:" + server.getAddress().getPort());
        HttpClient client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build();     // create once, use often
        HttpRequest post = HttpRequest.newBuilder(base.resolve("/hi")).timeout(Duration.ofSeconds(5))
            .header("Content-Type", "text/plain").POST(HttpRequest.BodyPublishers.ofString("data")).build();
        HttpResponse<String> r = client.send(post, HttpResponse.BodyHandlers.ofString());
        System.out.println(r.statusCode() + " " + r.body());
        HttpRequest get = HttpRequest.newBuilder(base.resolve("/none")).build();
        System.out.println(client.sendAsync(get, HttpResponse.BodyHandlers.discarding()).thenApply(HttpResponse::statusCode).join());
        server.stop(0);
    }
}`, { note: '<p>A 404 is a normal response, <b>not</b> an exception: always check <code>statusCode()</code>. Without timeouts, one slow server can hang your whole application.</p>' })}`
      },
      {
        id: 'drills', title: '🎯 Drills: predict the output', html: `<p>Write the output on paper first. Then open the answer.</p>
${predict('m25-d1', code`
import java.time.*;
import java.time.temporal.*;

public class Main {
    public static void main(String[] args) {
        LocalDate d = LocalDate.of(2023, 1, 31);
        System.out.println(d.plusMonths(1).plusMonths(1) + " " + d.plusMonths(2));
        System.out.println(Period.ofDays(45).getMonths() + " " + Period.ofMonths(14) + " " + Period.ofMonths(14).normalized());
        try { Duration.between(d, d.plusDays(1)); }
        catch (UnsupportedTemporalTypeException e) { System.out.println("a date has no seconds"); }
        LocalTime t = LocalTime.of(23, 30);
        System.out.println(t.plusHours(1) + " " + Duration.between(t, t.plusHours(1)).toHours());
    }
}`, '<p>In the first case, the day was cut to 28 and stays 28. A Period does not turn 45 days into months, because months differ in length. A LocalTime goes round at midnight, so the difference is <b>−23</b> hours: use LocalDateTime for work across midnight.</p>')}
${predict('m25-d2', code`
import java.lang.reflect.*;
import java.util.*;

public class Main {
    static class A { public void a() { } private void p() { } }
    static class B extends A { public void b() { } static int twice(int x) { return x * 2; } }
    static List<String> names(Method[] ms) { return Arrays.stream(ms).filter(m -> m.getDeclaringClass() != Object.class).map(Method::getName).sorted().toList(); }
    public static void main(String[] args) throws Exception {
        System.out.println(names(B.class.getMethods()) + " " + names(B.class.getDeclaredMethods()));
        System.out.println(B.class.getDeclaredMethod("twice", int.class).invoke(null, 21));
        try { B.class.getDeclaredMethod("twice", Integer.class); } catch (NoSuchMethodException e) { System.out.println("int is not Integer"); }
        System.out.println(A.class.isAssignableFrom(B.class) + " " + A.class.isInstance(new B()) + " " + B.class.isInstance(new A()));
    }
}`, '<p><code>getMethods</code>: public, with inherited ones. <code>getDeclaredMethods</code>: everything written in this class, nothing inherited. For static methods the object is null. The parameter types must match exactly. <code>A.isAssignableFrom(B)</code> reads “can an A variable hold a B?”.</p>')}
${predict('m25-d3', code`
import java.net.*;
import java.nio.charset.StandardCharsets;

public class Main {
    public static void main(String[] args) {
        URI base = URI.create("http://x.com/a/b/c");
        System.out.println(base.resolve("d") + "  " + base.resolve("/d") + "  " + base.resolve("../d") + "  " + base.resolve("?q=1"));
        System.out.println(URI.create("http://x.com").getPort() + " [" + URI.create("http://x.com").getPath() + "]");
        System.out.println(URLDecoder.decode("a+b%2Bc", StandardCharsets.UTF_8));
        try { URI.create("http://x.com/a b"); } catch (IllegalArgumentException e) { System.out.println("spaces must be encoded"); }
    }
}`, '<p>Relative links replace the last part of the path. For <code>?q=1</code>, Java also drops the <code>c</code>; browsers follow a newer standard and keep it (<code>/a/b/c?q=1</code>), so be careful there. A missing port is −1, not 80. In form encoding, <code>+</code> means a space, and a real plus sign is <code>%2B</code>: forgetting that turns phone numbers like +880… into “ 880…”.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Why was java.time introduced?', `<p>Date and Calendar were changeable, not thread-safe, and confusing (months from 0). java.time is immutable, has separate types for separate ideas, and handles zones properly.</p>`)}
${iq('Instant vs LocalDateTime vs ZonedDateTime?', `<p>Instant: a moment. LocalDateTime: what a calendar and a clock show, no zone. ZonedDateTime: that plus zone rules. Store moments as Instant. For <b>future</b> meetings store local time plus zone, because governments change the rules.</p>`)}
${iq('Period vs Duration?', `<p>Period counts years, months and days on the calendar. Duration counts exact seconds. One day as a Period may last 23 or 25 hours.</p>`)}
${iq('What is reflection? Pros and cons?', `<p>Inspecting and using classes at run time. Pro: makes general frameworks possible. Con: slower, no compile-time safety, breaks encapsulation, limited by modules.</p>`, ['How does Spring use it?', 'Can you call a private method? (Yes, with setAccessible(true), if the module is open.)', 'How do you protect a singleton from it? (Use an enum.)'])}
${iq('What is a dynamic proxy?', `<p>An object created at run time that implements given interfaces and sends all calls to an InvocationHandler. Used for logging, transactions, security, remote calls. For classes without an interface, libraries generate a subclass (ByteBuddy, CGLIB).</p>`)}
${iq('TCP vs UDP?', `<p>TCP: connection, reliable, ordered, slower to start. UDP: no connection, no guarantee, little overhead.</p>`)}
${iq('How would you write a server for many clients?', `<p>An accept loop, with one virtual thread per client, or a limited pool, or a non-blocking event loop (Netty). Add timeouts, limits and a clean shutdown.</p>`)}
${iq('What happens when you type a URL into a browser?', `<p>DNS gives the IP address → TCP connection → TLS handshake → HTTP request → the server (often through a load balancer) answers → the browser builds the page and loads further resources, with caches at every step.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m25-p-days', 'Working days and next birthday', `<p>(a) Count working days between two dates, where the weekend is Friday and Saturday and there is a set of holidays. (b) Days until the next birthday, including people born on 29 February.</p>`, code`
import java.time.*;
import java.time.temporal.ChronoUnit;
import java.util.*;

public class Main {
    static long workingDays(LocalDate from, LocalDate toExclusive, Set<LocalDate> holidays) {
        Set<DayOfWeek> weekend = EnumSet.of(DayOfWeek.FRIDAY, DayOfWeek.SATURDAY);
        return from.datesUntil(toExclusive).filter(d -> !weekend.contains(d.getDayOfWeek()) && !holidays.contains(d)).count();
    }
    static long untilBirthday(LocalDate birth, LocalDate today) {
        int age = today.getYear() - birth.getYear();
        LocalDate next = birth.plusYears(age);                       // 29 Feb becomes 28 Feb in normal years
        if (next.isBefore(today)) next = birth.plusYears(age + 1);
        return ChronoUnit.DAYS.between(today, next);
    }
    public static void main(String[] args) {
        System.out.println(workingDays(LocalDate.of(2024, 12, 15), LocalDate.of(2024, 12, 29), Set.of(LocalDate.of(2024, 12, 16), LocalDate.of(2024, 12, 25))));
        LocalDate leap = LocalDate.of(2004, 2, 29);
        System.out.println(untilBirthday(leap, LocalDate.of(2023, 2, 1)) + " " + untilBirthday(leap, LocalDate.of(2024, 2, 1)) + " " + untilBirthday(leap, LocalDate.of(2024, 3, 1)));
        System.out.println(untilBirthday(LocalDate.of(2000, 5, 5), LocalDate.of(2024, 5, 5)));
    }
}`, { num: 'P1', sub: 'dates without mistakes', level: 'medium', explain: '<p>Always add to the <b>original</b> birth date. If you added one year at a time, 29 February would become the 28th and stay there for ever.</p>' })}
${prob('m25-p-json', 'A small JSON writer with reflection', `<p>Write <code>toJson(Object)</code> for null, numbers, booleans, strings (with escaping), lists, maps, records and plain objects. Skip transient and static fields.</p>`, code`
import java.lang.reflect.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    static String quote(String s) {
        StringBuilder sb = new StringBuilder("\"");
        for (char ch : s.toCharArray())
            switch (ch) {
                case '"' -> sb.append("\\\"");
                case '\\' -> sb.append("\\\\");
                case '\n' -> sb.append("\\n");
                case '\t' -> sb.append("\\t");
                default -> { if (ch < 0x20) sb.append(String.format("\\u%04x", (int) ch)); else sb.append(ch); }
            }
        return sb.append('"').toString();
    }
    static String toJson(Object o) {
        if (o == null || o instanceof Number || o instanceof Boolean) return String.valueOf(o);
        if (o instanceof CharSequence || o instanceof Character || o instanceof Enum<?>) return quote(o.toString());
        if (o instanceof Collection<?> l) return l.stream().map(Main::toJson).collect(Collectors.joining(",", "[", "]"));
        if (o instanceof Map<?, ?> m) return m.entrySet().stream().map(e -> quote("" + e.getKey()) + ":" + toJson(e.getValue())).collect(Collectors.joining(",", "{", "}"));
        List<String> parts = new ArrayList<>();
        for (Class<?> k = o.getClass(); k != Object.class && k != Record.class; k = k.getSuperclass())     // inherited fields too
            for (Field f : k.getDeclaredFields()) {
                if (Modifier.isStatic(f.getModifiers()) || Modifier.isTransient(f.getModifiers()) || f.isSynthetic()) continue;
                try { f.setAccessible(true); parts.add(quote(f.getName()) + ":" + toJson(f.get(o))); }
                catch (IllegalAccessException e) { throw new IllegalStateException(e); }
            }
        return "{" + String.join(",", parts) + "}";
    }
    record Course(String code, double credit) { }
    static class Person { private final String name; Person(String n) { name = n; } }
    static class Student extends Person {
        static int count = 1; transient String password = "x";
        boolean active = true; Integer room = null; List<Course> courses = List.of(new Course("CSE 1115", 3));
        Student(String n) { super(n); }
    }
    public static void main(String[] args) {
        System.out.println(toJson(new Student("Ra\"fi\n")));
        System.out.println(toJson(Map.of("k", List.of(1, "two"))));
    }
}`, { num: 'P2', sub: 'how JSON libraries work', level: 'advanced', explain: '<p>Real libraries also handle cycles (this one would overflow the stack), dates, NaN, generics when reading, and they cache the reflection data per class. The JVM does not promise an order for <code>getDeclaredFields</code>, although it is the source order in practice.</p>' })}
${prob('m25-p-chat', 'A chat room server', `<p>Clients connect with TCP. The first line is the name; every later line is sent to all others. When a client leaves, tell the others.</p>`, code`
import java.io.*;
import java.net.*;
import java.util.*;
import java.util.concurrent.*;

public class Main {
    static class Room {
        private final Map<String, PrintWriter> members = new ConcurrentHashMap<>();
        void handle(Socket s) {
            String name = null;
            try (s) {
                BufferedReader in = new BufferedReader(new InputStreamReader(s.getInputStream()));
                PrintWriter out = new PrintWriter(s.getOutputStream(), true);
                name = in.readLine();
                if (name == null || members.putIfAbsent(name, out) != null) { out.println("name refused"); name = null; return; }
                send(name, name + " joined");                 // first announce, then welcome (see the explanation)
                out.println("welcome " + name);
                for (String line; (line = in.readLine()) != null; ) send(name, name + ": " + line);
            } catch (IOException e) { /* connection lost: same as leaving */ }
            finally { if (name != null) { members.remove(name); send(name, name + " left"); } }
        }
        void send(String from, String msg) { members.forEach((n, w) -> { if (!n.equals(from)) w.println(msg); }); }
    }
    static class Client implements AutoCloseable {
        final Socket s; final BufferedReader in; final PrintWriter out;
        Client(int port, String name) throws IOException {
            s = new Socket(InetAddress.getLoopbackAddress(), port); s.setSoTimeout(5000);
            in = new BufferedReader(new InputStreamReader(s.getInputStream())); out = new PrintWriter(s.getOutputStream(), true);
            out.println(name);
        }
        String read() throws IOException { return in.readLine(); }
        @Override public void close() throws IOException { s.close(); }
    }
    public static void main(String[] args) throws Exception {
        Room room = new Room();
        try (ServerSocket server = new ServerSocket(0, 50, InetAddress.getLoopbackAddress())) {
            Thread.startVirtualThread(() -> { try { while (true) { Socket s = server.accept(); Thread.startVirtualThread(() -> room.handle(s)); } } catch (IOException e) { } });
            int port = server.getLocalPort();
            try (Client a = new Client(port, "Rafi")) {
                System.out.println("Rafi sees: " + a.read());
                try (Client b = new Client(port, "Mitu")) {
                    System.out.println("Mitu sees: " + b.read());
                    System.out.println("Rafi sees: " + a.read());
                    a.out.println("hi");
                    System.out.println("Mitu sees: " + b.read());
                    try (Client c = new Client(port, "Mitu")) { System.out.println("second Mitu: " + c.read()); }
                }
                System.out.println("Rafi sees: " + a.read());
            }
        }
    }
}`, { num: 'P3', sub: 'sockets + concurrency', level: 'advanced', explain: '<p><code>putIfAbsent</code> checks and adds the name in one atomic step. The first version of this program sent the welcome <b>before</b> the announcement. Then Mitu could connect in between, and sometimes saw “Rafi joined” although Rafi was there first. That is a race condition across the network: look for it whenever two messages come from different threads. The <code>finally</code> block handles both a normal goodbye and a broken connection. Weak point to mention: one very slow client can hold up <code>send</code> for everyone; a queue per client solves that.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Pick the right time class for a birthday, a log entry and a meeting.</li>
<li>Explain the <code>YYYY</code> trap and the daylight-saving trap.</li>
<li>Call a private method by reflection, and say why you should not.</li>
<li>Explain how JUnit finds your tests.</li>
<li>Explain why <code>@Transactional</code> fails on calls inside the same class.</li>
<li>Compare TCP and UDP.</li>
<li>Write an echo server, and an HTTP request with timeouts.</li></ul>
${J.doneButton('jm-25')}`
      }
    ]
  });
})();

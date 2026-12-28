// Java Mastery · Module 26: design patterns.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm26a = { q: '<p>Which singleton is safe against threads, reflection <b>and</b> serialization without extra code?</p>', opts: ['double-checked locking', 'the holder class', 'a one-element enum', 'a synchronized getInstance()'], ans: 2, why: '<p>The JVM creates enum constants exactly once, refuses to create more by reflection, and handles enums specially in serialization.</p>' };
  Qz.jm26b = { q: '<p>A payment screen has <code>if (type.equals("card")) … else if (type.equals("bkash")) …</code> and grows with every new method. Which pattern fits?</p>', opts: ['Singleton', 'Strategy', 'Adapter', 'Observer'], ans: 1, why: '<p>Each payment method becomes a class (or a lambda) with the same interface. A new method is a new class, and the old code stays untouched: the open/closed principle.</p>' };
  Qz.jm26c = { q: '<p><code>new BufferedReader(new InputStreamReader(in))</code>: which two patterns?</p>', opts: ['Decorator and Adapter', 'Factory and Builder', 'Proxy and Observer', 'Strategy and Singleton'], ans: 0, why: '<p>BufferedReader wraps a Reader and stays a Reader, with an extra ability: Decorator. InputStreamReader turns an InputStream into a Reader, a different interface: Adapter.</p>' };

  page('jm-26', {
    title: 'Module 26 · Design patterns in Java',
    intro: `<p>A design pattern is a named solution to a problem that keeps coming back. Interviewers do not want definitions. They want to hear <b>which problem</b> it solves, <b>where Java uses it</b>, and <b>when you would not</b>.</p>
${note('By the end you can explain', `<ul><li>every way to write a singleton, and how to break them</li><li>Factory, Builder</li><li>Strategy, Observer, Command, State, Template Method</li><li>Adapter, Decorator, Proxy, and how to tell them apart</li><li>examples from the JDK for each</li></ul>`)}`,
    sections: [
      {
        id: 'map', title: 'The map',
        html: `<div class="table-wrap"><table><tr><th>Pattern</th><th>Problem in one line</th><th>In the JDK</th></tr>
<tr><td colspan="3"><b>Creational:</b> how objects are made</td></tr>
<tr><td>Singleton</td><td>exactly one object</td><td><code>Runtime.getRuntime()</code></td></tr>
<tr><td>Factory</td><td>the caller should not know the exact class</td><td><code>List.of</code>, <code>NumberFormat.getInstance</code></td></tr>
<tr><td>Builder</td><td>many optional parameters</td><td><code>HttpRequest.newBuilder()</code></td></tr>
<tr><td colspan="3"><b>Structural:</b> how objects are combined</td></tr>
<tr><td>Adapter</td><td>the interface does not fit</td><td><code>InputStreamReader</code>, <code>Arrays.asList</code></td></tr>
<tr><td>Decorator</td><td>add abilities at run time</td><td><code>BufferedReader</code>, <code>Collections.unmodifiableList</code></td></tr>
<tr><td>Proxy</td><td>control access to an object</td><td><code>java.lang.reflect.Proxy</code></td></tr>
<tr><td colspan="3"><b>Behavioural:</b> how objects cooperate</td></tr>
<tr><td>Strategy</td><td>interchangeable algorithms</td><td><code>Comparator</code></td></tr>
<tr><td>Observer</td><td>tell many when something changes</td><td>Swing listeners, <code>Flow</code></td></tr>
<tr><td>Template Method</td><td>fixed frame, variable steps</td><td><code>AbstractList</code></td></tr>
<tr><td>Command</td><td>an action as an object</td><td><code>Runnable</code></td></tr>
<tr><td>Iterator</td><td>walk through without knowing the structure</td><td><code>Iterator</code></td></tr>
<tr><td>State</td><td>behaviour depends on the state</td><td>(your own code)</td></tr></table></div>`
      },
      {
        id: 'singleton', title: 'Singleton: every variant',
        html: `<div class="table-wrap"><table><tr><th>Variant</th><th>Lazy</th><th>Thread-safe</th><th>Remark</th></tr>
<tr><td>Eager static field</td><td>at class initialisation</td><td>yes</td><td>simple, often good enough</td></tr>
<tr><td>Lazy without a lock</td><td>yes</td><td><b>no</b></td><td>two threads can create two</td></tr>
<tr><td><code>synchronized getInstance()</code></td><td>yes</td><td>yes</td><td>a lock at every call</td></tr>
<tr><td>Double-checked locking</td><td>yes</td><td>only with <b>volatile</b></td><td>easy to get wrong</td></tr>
<tr><td><b>Holder class</b></td><td>yes</td><td>yes</td><td>best lazy version</td></tr>
<tr><td><b>Enum</b></td><td>at class initialisation</td><td>yes</td><td>also safe against reflection and serialization</td></tr></table></div>
${run('m26-single', code`
public class Main {
    static class Dcl {
        private static volatile Dcl instance;                  // volatile is essential
        private Dcl() { }
        static Dcl get() {
            Dcl r = instance;
            if (r == null) {                                   // 1st check: no lock in the normal case
                synchronized (Dcl.class) {
                    r = instance;
                    if (r == null) instance = r = new Dcl();   // 2nd check: another thread may have been faster
                }
            }
            return r;
        }
    }
    static class Holder {
        private Holder() { System.out.println("  created"); }
        private static class H { static final Holder INSTANCE = new Holder(); }   // initialised at first use, by the JVM's lock
        static void other() { System.out.println("other method, nothing created yet"); }
        static Holder get() { return H.INSTANCE; }
    }
    enum Config {
        INSTANCE;
        private int port = 8080;
        int port() { return port; }
    }
    public static void main(String[] args) throws Exception {
        System.out.println(Dcl.get() == Dcl.get());
        Holder.other();
        System.out.println(Holder.get() == Holder.get());
        System.out.println(Config.INSTANCE.port());

        var ctor = Dcl.class.getDeclaredConstructor();
        ctor.setAccessible(true);
        System.out.println("reflection made a second one: " + (ctor.newInstance() != Dcl.get()));
        var e = Config.class.getDeclaredConstructors()[0];
        e.setAccessible(true);
        try { e.newInstance("X", 1); } catch (IllegalArgumentException x) { System.out.println("enum: " + x.getMessage()); }
    }
}`, { note: '<p>Without <code>volatile</code>, another thread may see the reference before the fields of the object (Module 20).</p>' })}
<div data-widget="quiz" data-id="jm26a"></div>
${trap('Singletons are often a bad idea', `<p>They are global variables in disguise: hidden dependencies, shared state between tests, hard to replace with a fake. Better: create one object at start-up and <b>pass it</b> to whoever needs it (dependency injection). A Spring “singleton” is exactly that: one per container, not enforced by the class. Say this in the interview after writing the code.</p>`)}`
      },
      {
        id: 'create', title: 'Factory and Builder',
        html: `${run('m26-factory', code`
import java.util.*;
import java.util.function.*;

public class Main {
    interface Shape { double area(); }
    record Circle(double r) implements Shape { public double area() { return Math.PI * r * r; } }
    record Square(double a) implements Shape { public double area() { return a * a; } }

    // Simple factory with a registry: new types are added without touching create()
    static final Map<String, DoubleFunction<Shape>> MAKERS = new TreeMap<>(Map.of("circle", Circle::new, "square", Square::new));
    static Shape create(String type, double size) {
        DoubleFunction<Shape> f = MAKERS.get(type);
        if (f == null) throw new IllegalArgumentException("unknown shape " + type + ", known: " + MAKERS.keySet());
        return f.apply(size);
    }
    // Factory METHOD: subclasses decide what is created
    static abstract class Dialog {
        abstract String createButton();
        void show() { System.out.println("dialog with " + createButton()); }
    }
    static class WebDialog extends Dialog { String createButton() { return "<button>"; } }

    public static void main(String[] args) {
        System.out.println(create("square", 3).area());
        try { create("star", 1); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
        new WebDialog().show();
    }
}`, { note: '<p><b>Static factory methods</b> (<code>List.of</code>, <code>Optional.empty</code>) are a simpler cousin: they have a name, may return a cached object, and may return a subtype. <b>Abstract Factory</b> makes whole families that fit together, such as buttons and menus for one operating system.</p>' })}
${run('m26-builder', code`
import java.util.*;

public class Main {
    static final class Pizza {
        private final String size; private final List<String> toppings; private final boolean extraCheese;
        private Pizza(Builder b) { size = b.size; toppings = List.copyOf(b.toppings); extraCheese = b.extraCheese; }
        static Builder size(String s) { return new Builder(s); }          // what is required goes here
        @Override public String toString() { return size + " " + toppings + (extraCheese ? " +cheese" : ""); }

        static final class Builder {
            private final String size; private final List<String> toppings = new ArrayList<>(); private boolean extraCheese;
            private Builder(String s) { size = Objects.requireNonNull(s); }
            Builder topping(String t) { toppings.add(t); return this; }     // returning this allows chaining
            Builder extraCheese() { extraCheese = true; return this; }
            Pizza build() {
                if (toppings.size() > 3) throw new IllegalStateException("too many toppings");     // check everything together
                return new Pizza(this);
            }
        }
    }
    public static void main(String[] args) {
        Pizza.Builder b = Pizza.size("large").topping("olives").extraCheese();
        Pizza p = b.build();
        b.topping("corn");                                                // does not change the finished pizza
        System.out.println(p + " | " + b.build());
        try { b.topping("a").topping("b").build(); } catch (IllegalStateException e) { System.out.println(e.getMessage()); }
    }
}`, { note: '<p>Better than constructors with eight parameters (what was the fifth <code>true</code>?), and better than setters, since the finished object is immutable. For two or three fields, a record is enough.</p>' })}`
      },
      {
        id: 'behave', title: 'Strategy, Observer, Template Method',
        html: `<div data-widget="quiz" data-id="jm26b"></div>
${run('m26-behave', code`
import java.util.*;
import java.util.function.*;

public class Main {
    // STRATEGY: the algorithm is an object, here simply a lambda
    interface Discount { double apply(double price); }
    static final Map<String, Discount> DISCOUNTS = Map.of("none", p -> p, "student", p -> p * 0.8, "minus50", p -> Math.max(0, p - 50));

    // OBSERVER: the subject does not know who is listening
    static class Stock {
        private final List<BiConsumer<String, Double>> listeners = new ArrayList<>();
        void onChange(BiConsumer<String, Double> l) { listeners.add(l); }
        void setPrice(String name, double p) { for (var l : List.copyOf(listeners)) l.accept(name, p); }   // copy: a listener may unsubscribe
    }
    // TEMPLATE METHOD: the frame is final, the steps vary
    static abstract class Report {
        final String build() { return header() + "|" + body() + "|" + footer(); }
        protected abstract String body();
        protected String header() { return "REPORT"; }                    // a "hook": may be overridden
        protected String footer() { return "end"; }
    }
    public static void main(String[] args) {
        for (String d : new TreeSet<>(DISCOUNTS.keySet())) System.out.print(d + "=" + DISCOUNTS.get(d).apply(200) + " ");
        System.out.println();
        Stock s = new Stock();
        s.onChange((n, p) -> System.out.println("screen: " + n + " " + p));
        s.onChange((n, p) -> { if (p > 100) System.out.println("alarm: " + n); });
        s.setPrice("ABC", 90); s.setPrice("ABC", 120);
        System.out.println(new Report() { protected String body() { return "sales"; } }.build());
    }
}`)}
<p><b>Strategy vs Template Method:</b> both vary an algorithm. Strategy uses <b>composition</b> and can be changed at run time. Template Method uses <b>inheritance</b> and is fixed by the class. Prefer Strategy.</p>`
      },
      {
        id: 'wrap', title: 'Adapter, Decorator, Proxy',
        html: `<p>All three wrap an object. The <b>purpose</b> is different:</p>
<div class="table-wrap"><table><tr><th></th><th>Interface</th><th>Purpose</th></tr><tr><td><b>Adapter</b></td><td><b>different</b> from the wrapped one</td><td>make two things fit</td></tr><tr><td><b>Decorator</b></td><td>the same</td><td><b>add</b> behaviour, in layers</td></tr><tr><td><b>Proxy</b></td><td>the same</td><td><b>control</b> access: lazy, cached, checked, remote</td></tr></table></div>
<div data-widget="quiz" data-id="jm26c"></div>
${run('m26-wrap', code`
import java.util.*;

public class Main {
    interface Notifier { void send(String msg); }
    static class Email implements Notifier { public void send(String m) { System.out.println("email: " + m); } }

    static class OldSms { void transmit(int priority, char[] text) { System.out.println("sms p" + priority + ": " + new String(text)); } }
    static class SmsAdapter implements Notifier {                                  // ADAPTER
        private final OldSms sms;
        SmsAdapter(OldSms s) { sms = s; }
        public void send(String m) { sms.transmit(1, m.toCharArray()); }
    }
    static class Stamped implements Notifier {                                     // DECORATOR
        private final Notifier next; private final String stamp;
        Stamped(Notifier n, String s) { next = n; stamp = s; }
        public void send(String m) { next.send("[" + stamp + "] " + m); }
    }
    static class Twice implements Notifier {
        private final Notifier next;
        Twice(Notifier n) { next = n; }
        public void send(String m) { next.send(m); next.send(m); }
    }
    static class Guard implements Notifier {                                       // PROXY
        private final Set<String> seen = new HashSet<>();
        private Notifier real;                                                     // created only when needed
        public void send(String m) {
            if (!seen.add(m)) { System.out.println("blocked repeat"); return; }
            if (real == null) { System.out.println("(connecting)"); real = new Email(); }
            real.send(m);
        }
    }
    public static void main(String[] args) {
        new SmsAdapter(new OldSms()).send("hi");
        new Stamped(new Twice(new Email()), "A").send("x");
        new Twice(new Stamped(new Stamped(new Email(), "B"), "A")).send("y");      // the order of layers matters
        Notifier g = new Guard();
        g.send("z"); g.send("z");
    }
}`, { note: '<p>Decorators avoid a class explosion: with inheritance, 4 optional features would need up to 16 subclasses.</p>' })}`
      },
      {
        id: 'drills', title: '🎯 Drills: predict the output', html: `<p>Write the output on paper first. Then open the answer.</p>
${predict('m26-d1', code`
import java.util.function.*;

public class Main {
    static DoubleUnaryOperator tax(DoubleUnaryOperator p) { return x -> p.applyAsDouble(x) * 1.5; }
    static DoubleUnaryOperator ship(DoubleUnaryOperator p) { return x -> p.applyAsDouble(x) + 10; }
    public static void main(String[] args) {
        DoubleUnaryOperator base = x -> x;
        System.out.println(tax(ship(base)).applyAsDouble(20) + " " + ship(tax(base)).applyAsDouble(20));
    }
}`, '<p>Two decorators, two orders, two prices: (20 + 10) × 1.5, and 20 × 1.5 + 10. The <b>outer</b> layer acts last on the result.</p>')}
${predict('m26-d2', code`
import java.util.*;

public class Main {
    static class Subject {
        final List<Runnable> listeners = new ArrayList<>();
        void fire() { for (Runnable r : listeners) r.run(); }
        void fireSafe() { for (Runnable r : List.copyOf(listeners)) r.run(); }
    }
    public static void main(String[] args) {
        Subject s = new Subject();
        Runnable[] once = new Runnable[1];
        once[0] = () -> { System.out.println("once"); s.listeners.remove(once[0]); };
        s.listeners.add(once[0]); s.listeners.add(() -> System.out.println("b")); s.listeners.add(() -> System.out.println("c"));
        try { s.fire(); } catch (ConcurrentModificationException e) { System.out.println("CME"); }
        s.listeners.add(0, once[0]);
        s.fireSafe();
        System.out.println(s.listeners.size());
    }
}`, '<p>An observer that unsubscribes during the notification changes the list while it is being walked. Loop over a copy, or use CopyOnWriteArrayList.</p>')}
${predict('m26-d3', code`
import java.util.*;

public class Main {
    static class Report {
        final List<String> rows;
        Report(Builder b) { rows = b.rows; }
        static class Builder {
            final List<String> rows = new ArrayList<>();
            Builder row(String r) { rows.add(r); return this; }
            Report build() { return new Report(this); }
        }
    }
    static class Base { Base() { init(); } void init() { System.out.println("base"); } }
    static class Child extends Base { String s = "set"; @Override void init() { System.out.println("child " + s); } }
    public static void main(String[] args) {
        Report.Builder b = new Report.Builder().row("1");
        Report first = b.build();
        Report second = b.row("2").build();
        System.out.println(first.rows + " " + second.rows + " " + (first.rows == second.rows));
        new Child();
    }
}`, '<p>Two pattern bugs. The builder hands out its own list, so both reports share it: copy it with <code>List.copyOf</code>. And a template method called from the <b>constructor</b> runs before the child’s fields are set.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Write a thread-safe singleton. Which version do you prefer?', `<p>An enum, or the holder class when it must be lazy. Then explain double-checked locking and why it needs volatile. Finish with the disadvantages: global state, hard to test.</p>`, ['How can reflection break it? How do you prevent that?', 'What about serialization? (readResolve, or an enum.)', 'What about cloning, or two class loaders? (Do not implement Cloneable; each loader has its own copy.)'])}
${iq('Factory vs Builder?', `<p>Factory: <b>which</b> class is created, in one call. Builder: <b>how</b> one complex object is put together, step by step, with optional parts.</p>`)}
${iq('Adapter vs Decorator vs Proxy?', `<p>Adapter changes the interface. Decorator keeps it and adds behaviour; the client usually builds the layers. Proxy keeps it and controls access; the client usually does not know about it.</p>`)}
${iq('Strategy vs State?', `<p>The structure is the same. With Strategy the client chooses one algorithm, and strategies do not know each other. With State the object changes its behaviour as its state changes, and states decide about the next state.</p>`)}
${iq('Which patterns does Spring use?', `<p>Factory (the container), Singleton (bean scope), Proxy (<code>@Transactional</code>, AOP), Template Method (<code>JdbcTemplate</code>), Observer (application events), and dependency injection everywhere.</p>`)}
${iq('How have lambdas changed the patterns?', `<p>Strategy, Command, Observer and simple factories often shrink to a functional interface and a lambda. The idea stays, the class count drops.</p>`)}
${iq('Tell me about a pattern you have used. Were there cases where you should not have?', `<p>Prepare one real example with the problem first: “New export formats kept changing one long method. I made an Exporter interface with one class per format and a registry.” And one honest limit: a pattern for a single case is just extra classes. Start simple and add a pattern when the change really comes.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m26-p-undo', 'Text editor with undo and redo (Command)', `<p>Support inserting and deleting text, with unlimited undo and redo. A new edit after an undo clears the redo list.</p>`, code`
import java.util.*;

public class Main {
    interface Command { void run(); void undo(); }
    static class Editor {
        private final StringBuilder text = new StringBuilder();
        private final Deque<Command> undo = new ArrayDeque<>(), redo = new ArrayDeque<>();
        private void execute(Command c) { c.run(); undo.push(c); redo.clear(); }
        void insert(int at, String s) {
            execute(new Command() {
                public void run() { text.insert(at, s); }
                public void undo() { text.delete(at, at + s.length()); }
            });
        }
        void delete(int from, int to) {
            String removed = text.substring(from, to);            // remember what undo needs
            execute(new Command() {
                public void run() { text.delete(from, to); }
                public void undo() { text.insert(from, removed); }
            });
        }
        boolean undo() { if (undo.isEmpty()) return false; Command c = undo.pop(); c.undo(); redo.push(c); return true; }
        boolean redo() { if (redo.isEmpty()) return false; Command c = redo.pop(); c.run(); undo.push(c); return true; }
        @Override public String toString() { return "\"" + text + "\""; }
    }
    public static void main(String[] args) {
        Editor e = new Editor();
        e.insert(0, "Hello World"); e.delete(5, 11); e.insert(5, " Java");
        System.out.println(e);
        e.undo(); e.undo();
        System.out.println(e);
        e.redo();
        System.out.println(e);
        e.insert(5, "!");
        System.out.println(e + " redo possible: " + e.redo());
        while (e.undo()) { }
        System.out.println(e);
    }
}`, { num: 'P1', sub: 'Command pattern', level: 'medium', explain: '<p>Each command knows how to reverse itself. The alternative, saving the whole text each time (<b>Memento</b>), is simpler but uses more memory.</p>' })}
${prob('m26-p-vending', 'Vending machine (State)', `<p>States: waiting for money, has money, sold out. Actions: insert a coin, choose, refund. Do not write one large switch on the state in every method.</p>`, code`
public class Main {
    interface State {
        default void insert(Machine m, int coin) { System.out.println("  coin returned"); }
        default void choose(Machine m) { System.out.println("  not possible now"); }
        default void refund(Machine m) { System.out.println("  nothing to refund"); }
    }
    enum States implements State {
        IDLE {
            @Override public void insert(Machine m, int coin) { m.money += coin; m.go(HAS_MONEY); }
        },
        HAS_MONEY {
            @Override public void insert(Machine m, int coin) { m.money += coin; }
            @Override public void choose(Machine m) {
                if (m.money < Machine.PRICE) { System.out.println("  " + (Machine.PRICE - m.money) + " more, please"); return; }
                m.stock--;
                System.out.println("  here is your drink, change " + (m.money - Machine.PRICE));
                m.money = 0;
                m.go(m.stock == 0 ? SOLD_OUT : IDLE);
            }
            @Override public void refund(Machine m) { System.out.println("  refund " + m.money); m.money = 0; m.go(IDLE); }
        },
        SOLD_OUT                                              // the defaults are exactly right
    }
    static class Machine {
        static final int PRICE = 30;
        int money, stock; private State state;
        Machine(int stock) { this.stock = stock; state = stock > 0 ? States.IDLE : States.SOLD_OUT; }
        void go(State s) { System.out.println("  " + state + " -> " + s); state = s; }
        void insert(int c) { System.out.println("insert " + c); state.insert(this, c); }
        void choose() { System.out.println("choose"); state.choose(this); }
        void refund() { System.out.println("refund"); state.refund(this); }
    }
    public static void main(String[] args) {
        Machine m = new Machine(1);
        m.choose();
        m.insert(20); m.choose(); m.refund();
        m.insert(20); m.insert(20); m.choose();
        m.insert(10);
    }
}`, { num: 'P2', sub: 'State pattern with an enum', level: 'medium', explain: '<p>Each state contains only what is allowed in it. The defaults in the interface handle everything else. A new state does not change the others.</p>' })}
${prob('m26-p-notify', 'Notification service: patterns together', `<p>Send messages by email, SMS or push. The user chooses channels. Add retry and logging without changing the channels. Adding a channel must not change existing code.</p>`, code`
import java.util.*;

public class Main {
    interface Channel { void send(String to, String msg); }                       // Strategy
    static class ChannelRegistry {                                                // Factory
        private final Map<String, Channel> channels = new HashMap<>();
        ChannelRegistry add(String name, Channel c) { channels.put(name, c); return this; }
        Channel get(String name) {
            Channel c = channels.get(name);
            if (c == null) throw new IllegalArgumentException("no channel " + name);
            return c;
        }
    }
    static Channel retry(Channel c, int times) {                                  // Decorator as a function
        return (to, msg) -> {
            RuntimeException last = null;
            for (int i = 1; i <= times; i++) {
                try { c.send(to, msg); return; }
                catch (RuntimeException e) { last = e; System.out.println("  try " + i + " failed: " + e.getMessage()); }
            }
            throw last;
        };
    }
    static Channel logged(String name, Channel c) {
        return (to, msg) -> { System.out.println(name + " start"); c.send(to, msg); System.out.println(name + " ok"); };
    }
    record User(String name, List<String> channels) { }
    static class Service {
        private final ChannelRegistry registry;
        Service(ChannelRegistry r) { registry = r; }                              // dependency injection: easy to test
        int notifyUser(User u, String msg) {
            int ok = 0;
            for (String c : u.channels()) {
                try { registry.get(c).send(u.name(), msg); ok++; }
                catch (RuntimeException e) { System.out.println(c + " gave up: " + e.getMessage()); }    // one bad channel must not stop the rest
            }
            return ok;
        }
    }
    public static void main(String[] args) {
        int[] calls = {0};
        Channel flaky = (to, msg) -> { if (++calls[0] < 3) throw new IllegalStateException("network"); System.out.println("  sms to " + to); };
        ChannelRegistry r = new ChannelRegistry()
            .add("email", logged("email", (to, msg) -> System.out.println("  email to " + to + ": " + msg)))
            .add("sms", logged("sms", retry(flaky, 3)));
        System.out.println("delivered on " + new Service(r).notifyUser(new User("Rafi", List.of("email", "sms", "fax")), "Exam at 10"));
    }
}`, { num: 'P3', sub: 'low-level design interview', level: 'advanced', hint: '<p>Find what varies: the channel, and the extras around it.</p>', explain: '<p>In a design interview, first name the requirements, then what may change, and only then the patterns. Likely next questions: send asynchronously with an executor, wait longer between retries (exponential back-off), and make sure a message is not sent twice (an id per message).</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Write three thread-safe singletons and name the weakness of each.</li>
<li>Write a builder with validation from memory.</li>
<li>Turn an if-else chain into a Strategy map.</li>
<li>Tell Adapter, Decorator and Proxy apart by their purpose.</li>
<li>Give a JDK example for eight patterns.</li>
<li>Say when a pattern is too much.</li></ul>
${J.doneButton('jm-26')}`
      }
    ]
  });
})();

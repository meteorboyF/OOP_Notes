// Java Mastery · Module 9: access control, packages, final, the Object class.
(function () {
  const { code, page, T } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;
  const S = (l, n, ...o) => ({ l, n, o });

  Qz.jm9a = { q: '<p>Class <code>b.Child extends a.Base</code>, and Base has <code>protected int x</code>. Inside Child, which line fails to compile?</p>', opts: ['<code>x = 1;</code>', '<code>new Child().x = 1;</code>', '<code>new Base().x = 1;</code> (Base has a public constructor)', '<code>super.x = 1;</code>'], ans: 2, why: '<p>Outside the package, protected means “in my subclass, <b>through my own type or a subtype of it</b>”. A Base reference might really be some other subclass that is none of Child’s business.</p>' };
  Qz.jm9b = { q: '<p><code>final List&lt;String&gt; list = new ArrayList&lt;&gt;();</code> Which line does not compile?</p>', opts: ['<code>list.add("a");</code>', '<code>list.clear();</code>', '<code>list = new ArrayList&lt;&gt;();</code>', 'all three'], ans: 2, why: '<p><code>final</code> freezes the <b>variable</b>, not the object. For a list that cannot change, use <code>List.of(...)</code> or <code>List.copyOf(...)</code>.</p>' };
  Qz.jm9c = { q: '<p>Two objects have the <b>same</b> hashCode. What must be true?</p>', opts: ['they are equal', 'they are the same object', 'nothing: they may or may not be equal', 'the class is broken'], ans: 2, why: '<p>The contract goes one way: <b>equal objects must have equal hash codes</b>. Unequal objects may share one (a collision); there are only 2<sup>32</sup> ints. What you can conclude is the reverse: <b>different</b> hash codes mean the objects are not equal.</p>' };
  Qz.jm9d = { q: '<p>A class overrides <code>equals</code> but not <code>hashCode</code>. What goes wrong?</p>', opts: ['it does not compile', '<code>equals</code> stops working', '<code>HashSet</code> and <code>HashMap</code> may keep duplicates and fail to find entries', 'only performance suffers'], ans: 2, why: '<p>The inherited <code>hashCode</code> differs between separate objects, so two equal objects usually land in different buckets, and the set never even compares them with <code>equals</code>.</p>' };

  T('jm9-hash', {
    code: code`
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
}`,
    expect: 'true\nfalse\nfalse\n1',
    steps: [
      S('Set<Id> set = new HashSet<>();', 'A HashSet keeps an array of buckets. (The real one starts with 16 on the first add; four are drawn here.)', ['call', 'main()'], ['arr', 'b', 'bucket', ['null', 'null', 'null', 'null']], ['v', 'set', '@b']),
      S('Id a = new Id(1);', '', ['new', 'a', 'Id', { n: '1' }], ['v', 'a', '@a']),
      S('set.add(a);', '<code>hashCode()</code> is 1, so the object goes into bucket 1. The set also <b>remembers the hash 1</b>.', ['f', 'b', 1, '@a']),
      S('System.out.println(set.contains(new Id(1)));', 'A different object with n = 1: hash 1 → bucket 1 → same hash → <code>equals</code> is true. Found.', ['p', 'true']),
      S('a.n = 2;', 'We change the object <b>while it is in the set</b>. The set is not told. It stays in bucket 1.', ['f', 'a', 'n', '2']),
      S('System.out.println(set.contains(a));', 'Now the hash is 2 → bucket 2 → empty. The set says the object is not there, although it is <b>the very same object</b>.', ['mark', 'b', 2, 'hl2'], ['p', 'false']),
      S('System.out.println(set.contains(new Id(1)));', 'Hash 1 → bucket 1 → remembered hash matches, but <code>equals</code> compares 1 with 2: false. The entry can no longer be found in any way.', ['mark', 'b', 2, null], ['p', 'false']),
      S('System.out.println(set.size());', 'It still counts, and it can be reached only by iterating. This is a memory leak. Never change fields used in <code>hashCode</code> while the object is a key.', ['p', '1'])
    ]
  });

  page('jm-09', {
    title: 'Module 9 · Access control, packages, final and the Object class',
    intro: `<p>This module answers “who may use this?” and “what does every object already know how to do?”. The <b>equals/hashCode contract</b> is one of the most asked topics in Java interviews, because half of the Collections Framework breaks without it.</p>
${note('By the end you can explain', `<ul><li>the four access levels, including the strange rule for <code>protected</code></li><li>packages, imports, and what importing does and does not do</li><li><code>final</code> on variables, parameters, methods and classes</li><li>how to write an immutable class</li><li>the methods of <code>Object</code></li><li>the equals and hashCode contracts, and correct implementations</li><li>why <code>clone()</code> is avoided</li></ul>`)}`,
    sections: [
      {
        id: 'access', title: 'The four access levels',
        html: `<div class="table-wrap"><table><tr><th>Modifier</th><th>Same class</th><th>Same package</th><th>Subclass in another package</th><th>Everywhere</th></tr>
<tr><td><code>private</code></td><td>✅</td><td></td><td></td><td></td></tr>
<tr><td>(none) “package-private”</td><td>✅</td><td>✅</td><td></td><td></td></tr>
<tr><td><code>protected</code></td><td>✅</td><td>✅</td><td>✅ (with a condition)</td><td></td></tr>
<tr><td><code>public</code></td><td>✅</td><td>✅</td><td>✅</td><td>✅</td></tr></table></div>
<ul><li><code>protected</code> also gives access to the <b>whole package</b>. Many people forget that.</li>
<li>There is no keyword for package-private. (<code>default</code> is for switch, interface methods and annotations.)</li>
<li>Top-level classes can only be public or package-private.</li>
<li>Interface members are <b>public</b> unless they are private helpers.</li>
<li><code>private</code> works per <b>class</b>, not per object: inside <code>equals</code> you may read <code>other.balance</code> directly.</li>
<li>Rule of thumb: start with private, and open up only when something needs it.</li></ul>
<h3>The protected trap across packages</h3>
${c(`package a;
public class Base {
    protected int prot = 1;
    int pack = 2;
    protected static int stat = 3;
    protected Base() { }
}

package b;
public class Child extends a.Base {
    void test(Child other, Base x) {
        prot = 5;          // ok: my own inherited field
        other.prot = 6;    // ok: a Child
        Base.stat = 7;     // ok: static, no object involved
        x.prot = 1;        // ERROR: prot has protected access in Base
        pack = 3;          // ERROR: pack is not public in Base; cannot be accessed from outside package
        new Base();        // ERROR: Base() has protected access in Base
        new Base() { };    // ok: this creates a subclass
    }
}`)}
<p>(Checked with javac using two real packages.) Outside the package, a subclass may use a protected instance member only through a reference of <b>its own type</b> or a subtype.</p>
<div data-widget="quiz" data-id="jm9a"></div>
${predict('m9-private', code`
class Account {
    private int balance;
    Account(int b) { balance = b; }
    boolean richerThan(Account other) { return balance > other.balance; }
    void steal(Account other) { balance += other.balance; other.balance = 0; }
    int get() { return balance; }
}
public class Main {
    private static int secret = 7;
    static class Inner { private int hidden = secret + 1; }
    public static void main(String[] args) {
        Account a = new Account(10), b = new Account(5);
        a.steal(b);
        System.out.println(a.get() + " " + b.get() + " " + a.richerThan(b));
        System.out.println(new Inner().hidden);
    }
}`, '<p>Both compile. Private access is checked per class, so one Account may touch another’s private field. A class and its nested classes may also use each other’s private members, in both directions.</p>')}`
      },
      {
        id: 'packages', title: 'Packages and imports',
        html: `<ul><li>A package groups classes, avoids name clashes and is a border for access control. By convention it is a reversed domain name: <code>com.example.shop</code>.</li>
<li><code>package</code> must be the first statement in the file, and the folder path must match: <code>com/example/shop/Cart.java</code>.</li>
<li><b>Packages are not nested.</b> <code>java.util</code> and <code>java.util.concurrent</code> are unrelated. <code>import java.util.*;</code> does not import the second one, and there is no shared access.</li>
<li><code>import</code> only lets you write the short name. It <b>loads nothing</b> and costs nothing at run time, and a <code>*</code> does not make a program bigger or slower.</li>
<li><code>java.lang</code> and your own package are always imported.</li>
<li>A class in the unnamed (“default”) package cannot be imported from a named one. Fine for exercises, never for real projects.</li></ul>
${predict('m9-ambig', code`
import java.util.*;
import java.sql.*;

public class Main {
    public static void main(String[] args) {
        List<String> ok = new ArrayList<>();
        Date d = null;
    }
}`, '<p>“reference to Date is ambiguous”: both packages have a <code>Date</code>. The two star imports are fine on their own; only using the clashing name is an error. A single-type import (<code>import java.util.Date;</code>) beats a star import, or write the full name <code>java.sql.Date</code>.</p>', { ce: true })}`
      },
      {
        id: 'final', title: 'final, and writing an immutable class',
        html: `<div class="table-wrap"><table><tr><th>final on a…</th><th>Meaning</th></tr>
<tr><td>local variable, parameter</td><td>assigned once</td></tr>
<tr><td>instance field</td><td>must be assigned exactly once by the end of every constructor</td></tr>
<tr><td>static field</td><td>must be assigned once, in its declaration or a static block; with a constant value it is a compile-time constant</td></tr>
<tr><td>method</td><td>cannot be overridden (can be overloaded)</td></tr>
<tr><td>class</td><td>cannot be extended: <code>String</code>, <code>Integer</code>, records</td></tr></table></div>
<div data-widget="quiz" data-id="jm9b"></div>
<ul><li>A local variable that is never reassigned is <b>effectively final</b>. Lambdas and anonymous classes can only use locals of that kind.</li>
<li>Final fields have a thread-safety bonus: other threads that get the object after construction see them fully set, without locking (Module 20).</li>
<li>Do not confuse <code>final</code> (keyword), <code>finally</code> (exception block) and <code>finalize()</code> (deprecated method). The only thing they share is a classic interview question.</li></ul>
<h3>Recipe: an immutable class</h3>
<ol><li>Make the class <code>final</code>, so no subclass can add changeable state.</li><li>Make all fields <code>private final</code>.</li><li>No setters. “Changing” methods return a new object.</li><li><b>Copy mutable inputs</b> in the constructor.</li><li><b>Copy mutable fields</b> in getters.</li></ol>
${run('m9-immutable', code`
import java.util.*;

final class Schedule {
    private final String course;
    private final int[] hours;
    private final List<String> rooms;
    Schedule(String course, int[] hours, List<String> rooms) {
        this.course = Objects.requireNonNull(course);
        this.hours = hours.clone();                 // step 4
        this.rooms = List.copyOf(rooms);            // copy that is also unmodifiable
    }
    int[] hours() { return hours.clone(); }         // step 5
    List<String> rooms() { return rooms; }          // safe: List.copyOf cannot be changed
    Schedule withCourse(String c) { return new Schedule(c, hours, rooms); }
    @Override public String toString() { return course + Arrays.toString(hours) + rooms; }
}
public class Main {
    public static void main(String[] args) {
        int[] h = {9, 11};
        List<String> r = new ArrayList<>(List.of("301"));
        Schedule s = new Schedule("OOP", h, r);
        h[0] = 0; r.add("302"); s.hours()[1] = 0;   // three attempts to change it
        System.out.println(s);
        System.out.println(s.withCourse("DSA") + " " + s);
    }
}`, { note: '<p>Forgetting steps 4 and 5 is the most common mistake. A record (Module 18) gives you steps 1–3 for free, but <b>not</b> 4 and 5.</p>' })}`
      },
      {
        id: 'object', title: 'java.lang.Object: what every object can do',
        html: `<div class="table-wrap"><table><tr><th>Method</th><th>Default behaviour</th><th>Override?</th></tr>
<tr><td><code>equals(Object)</code></td><td><code>this == other</code></td><td>for value-like classes</td></tr>
<tr><td><code>hashCode()</code></td><td>a number tied to the object’s identity (<b>not</b> simply its address)</td><td>always together with equals</td></tr>
<tr><td><code>toString()</code></td><td><code>ClassName@hexHash</code></td><td>almost always useful</td></tr>
<tr><td><code>getClass()</code></td><td>the real runtime class</td><td>final</td></tr>
<tr><td><code>clone()</code></td><td>protected; a shallow field copy</td><td>avoid</td></tr>
<tr><td><code>wait() notify() notifyAll()</code></td><td>thread coordination (Module 20)</td><td>final</td></tr>
<tr><td><code>finalize()</code></td><td>nothing</td><td>never; deprecated for removal</td></tr></table></div>
${run('m9-object', code`
class Raw { }
class Nice {
    final String name;
    Nice(String name) { this.name = name; }
    @Override public String toString() { return "Nice[" + name + "]"; }
}
public class Main {
    public static void main(String[] args) {
        Raw r = new Raw();
        System.out.println(r.toString().equals("Raw@" + Integer.toHexString(r.hashCode())));
        System.out.println(r.equals(r) + " " + r.equals(new Raw()) + " " + (r.hashCode() == r.hashCode()));
        System.out.println(new Nice("x") + " " + new Nice("y").getClass().getName());
        Object o = new int[0];
        System.out.println(o.getClass().getSimpleName() + " " + (o.getClass() == int[].class));
    }
}`)}`
      },
      {
        id: 'equals', title: 'equals and hashCode done right',
        html: `<h3>The equals contract</h3>
<ul><li><b>Reflexive:</b> <code>x.equals(x)</code>.</li><li><b>Symmetric:</b> <code>x.equals(y)</code> gives the same answer as <code>y.equals(x)</code>.</li><li><b>Transitive:</b> if x equals y and y equals z, then x equals z.</li><li><b>Consistent:</b> the same answer while nothing changes.</li><li><code>x.equals(null)</code> is <b>false</b>, not an exception.</li></ul>
<h3>The hashCode contract</h3>
<ul><li>Equal objects <b>must</b> have equal hash codes.</li><li>Unequal objects <b>may</b> share one, but fewer collisions are faster.</li><li>The value stays the same while the fields used in <code>equals</code> do not change.</li></ul>
<div data-widget="quiz" data-id="jm9c"></div>
${c(`@Override public boolean equals(Object o) {        // parameter type must be Object
    if (this == o) return true;                    // fast path
    if (!(o instanceof Student s)) return false;   // also false for null
    return id == s.id                              // primitives: ==
        && Double.compare(gpa, s.gpa) == 0         // float/double: compare (NaN, -0.0)
        && Objects.equals(name, s.name)            // references that may be null
        && Arrays.equals(marks, s.marks);          // arrays
}
@Override public int hashCode() {                  // the SAME fields as equals
    return 31 * Objects.hash(id, gpa, name) + Arrays.hashCode(marks);
}`)}
${predict('m9-nohash', code`
import java.util.*;

class P {
    final int x;
    P(int x) { this.x = x; }
    @Override public boolean equals(Object o) { return o instanceof P p && p.x == x; }
}
class G extends P {
    G(int x) { super(x); }
    @Override public int hashCode() { return x; }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(new P(1).equals(new P(1)));
        System.out.println(List.of(new P(1)).contains(new P(1)));
        Set<P> bad = new HashSet<>(List.of(new P(1), new P(1 + 1)));
        System.out.println(bad.contains(new P(1)));
        Set<P> good = new HashSet<>();
        good.add(new G(1)); good.add(new G(1));
        System.out.println(good.size());
    }
}`, '<p>A List searches with <code>equals</code> only, so it works. A HashSet goes to the bucket given by <code>hashCode</code> first. P inherits the identity hash, so the lookup goes to the wrong place and misses. (In theory two identity hashes could be equal and the lookup succeed by luck, which makes this bug even nastier.) G adds a matching <code>hashCode</code>, so the second <code>G(1)</code> is recognised as a duplicate and the size is 1.</p>')}
<div data-widget="quiz" data-id="jm9d"></div>
<h3>Changing a key after it was stored</h3>
<div data-trace="jm9-hash"></div>
${note('instanceof or getClass()?', `<p><code>instanceof</code> lets a subclass equal its parent, which respects substitution. But if the subclass adds a field to <code>equals</code>, symmetry breaks: <code>point.equals(colorPoint)</code> is true and the reverse is false. <code>getClass() == o.getClass()</code> keeps the contract but never treats a subclass as equal (including the proxy subclasses some frameworks generate). There is <b>no</b> way to extend a class with a new compared field and keep the contract fully. So: make value classes final and use <code>instanceof</code>, or use a <b>record</b>.</p>`)}
${run('m9-symmetry', code`
import java.util.*;

class Point {
    final int x;
    Point(int x) { this.x = x; }
    @Override public boolean equals(Object o) { return o instanceof Point p && p.x == x; }
    @Override public int hashCode() { return x; }
}
class ColorPoint extends Point {
    final String color;
    ColorPoint(int x, String c) { super(x); color = c; }
    @Override public boolean equals(Object o) { return o instanceof ColorPoint c && super.equals(o) && c.color.equals(color); }
}
record Pixel(int x, String color) { }
public class Main {
    public static void main(String[] args) {
        Point p = new Point(1);
        ColorPoint c = new ColorPoint(1, "red");
        System.out.println(p.equals(c) + " " + c.equals(p));
        System.out.println(List.of(p).contains(c) + " " + List.of(c).contains(p));
        System.out.println(new Pixel(1, "red").equals(new Pixel(1, "red")) + " " + new HashSet<>(List.of(new Pixel(1, "a"), new Pixel(2, "a"))).size());
        System.out.println(new Pixel(1, "red"));
    }
}`, { note: '<p>With broken symmetry, whether a list “contains” something depends on who asks whom. The record gets correct equals, hashCode and toString from the compiler.</p>' })}
${tip('Why 31?', `<p><code>result = 31 * result + field</code> is the usual formula. 31 is odd and prime, spreads common values reasonably well, and <code>31 * i</code> can be computed as <code>(i &lt;&lt; 5) - i</code>. <code>Objects.hash(...)</code> does the same but creates an array on each call, so write the formula by hand only in code that runs extremely often.</p>`)}`
      },
      {
        id: 'clone', title: 'clone(), and better ways to copy',
        html: `<p><code>Object.clone()</code> makes a new object of the same class and copies every field as it is: a <b>shallow</b> copy, with no constructor call. To use it, the class must implement <code>Cloneable</code> (an empty “marker” interface) and override <code>clone()</code> as public. Otherwise it throws <code>CloneNotSupportedException</code>.</p>
${run('m9-clone', code`
import java.util.*;

class Team implements Cloneable {
    String name; int[] scores;
    Team(String n, int... s) { name = n; scores = s; System.out.println("constructor " + n); }
    @Override public Team clone() {
        try {
            Team t = (Team) super.clone();     // copies the fields, no constructor
            t.scores = scores.clone();         // make it deep by hand
            return t;
        } catch (CloneNotSupportedException e) { throw new AssertionError(e); }
    }
    Team shallow() {
        try { return (Team) super.clone(); } catch (CloneNotSupportedException e) { throw new AssertionError(e); }
    }
}
public class Main {
    public static void main(String[] args) {
        Team a = new Team("A", 1, 2);
        Team s = a.shallow(), d = a.clone();
        a.scores[0] = 99;
        System.out.println(s.scores[0] + " " + d.scores[0]);
        System.out.println(s.scores == a.scores);
    }
}`, { note: '<p>Problems with <code>clone</code>: the interface has no method, the exception is checked, no constructor runs (so no validation), and it cannot assign <code>final</code> fields for a deep copy. Prefer a <b>copy constructor</b> or a static <code>copyOf</code>. The exception is arrays: <code>array.clone()</code> is fine.</p>' })}`
      },
      {
        id: 'drills', title: '🎯 Predict-the-output drills',
        html: `${predict('m9-d1', code`
import java.util.*;

public class Main {
    static void change(final int[] a, final StringBuilder sb) {
        a[0]++;
        sb.append("!");
    }
    public static void main(String[] args) {
        final int[] a = {1};
        final StringBuilder sb = new StringBuilder("hi");
        change(a, sb);
        System.out.println(a[0] + " " + sb);
        final int x;
        if (a[0] > 1) x = 10; else x = 20;
        System.out.println(x);
        final List<Integer> fixed = List.of(1, 2);
        try { fixed.add(3); } catch (UnsupportedOperationException e) { System.out.println("immutable list"); }
    }
}`, '<p>Final references still allow changes to the object. A final local may be assigned later, as long as every path assigns it exactly once. The last case fails because of <code>List.of</code>, not because of <code>final</code>.</p>')}
${predict('m9-d2', code`
import java.util.*;

public class Main {
    static final class Key {
        int k;
        Key(int k) { this.k = k; }
        @Override public boolean equals(Object o) { return o instanceof Key x && x.k == k; }
        @Override public int hashCode() { return 1; }
    }
    public static void main(String[] args) {
        Map<Key, String> m = new HashMap<>();
        m.put(new Key(1), "one");
        m.put(new Key(2), "two");
        m.put(new Key(1), "ONE");
        System.out.println(m.size() + " " + m.get(new Key(1)) + " " + m.get(new Key(2)));
    }
}`, '<p>A constant hash code is <b>legal and correct</b>, just slow: every entry shares one bucket, and <code>equals</code> sorts them out. So collisions never cause wrong answers; breaking the contract does.</p>')}
${predict('m9-d3', code`
public class Main {
    public static void main(String[] args) {
        Integer a = 5;
        Long b = 5L;
        System.out.println(a.equals(b));
        System.out.println(a.equals(5) + " " + b.equals(5) + " " + b.equals(5L));
        System.out.println(a.hashCode() + " " + b.hashCode() + " " + Boolean.hashCode(true) + " " + "a".hashCode());
        double nan = Double.NaN;
        System.out.println((nan == nan) + " " + Double.valueOf(nan).equals(nan));
        System.out.println((0.0 == -0.0) + " " + Double.valueOf(0.0).equals(-0.0));
    }
}`, '<p>Wrappers of different types are never equal. An Integer’s hash is its value. For doubles, <code>equals</code> deliberately differs from <code>==</code>, so that NaN can be found in a HashSet. That is why <code>equals</code> methods use <code>Double.compare</code>.</p>')}
${predict('m9-d4', code`
final class Base { }
class Child extends Base { }
public class Main { public static void main(String[] args) { } }`, '<p>“cannot inherit from final Base”. A class cannot be both <code>final</code> and <code>abstract</code> either.</p>', { ce: true })}
${predict('m9-d5', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        int count = 0;
        List<Integer> nums = List.of(1, 2, 3);
        nums.forEach(n -> count += n);
        System.out.println(count);
    }
}`, '<p>“local variables referenced from a lambda expression must be final or effectively final”. The lambda gets a <b>copy</b> of the value, so changing it would be confusing, and Java forbids it. Use a loop, a stream <code>sum()</code>, or a field.</p>', { ce: true })}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Why must equals() and hashCode() follow a contract?', `<p>Hash-based collections search in two steps: <code>hashCode</code> chooses the bucket, then <code>equals</code> finds the element in it. If equal objects have different hash codes, the search goes to the wrong bucket: a HashMap “loses” keys and a HashSet keeps duplicates. So whenever you override <code>equals</code>, override <code>hashCode</code> with the same fields.</p>`, ['Can two unequal objects have the same hash code? (Yes, a collision.)', 'Is returning a constant legal? (Yes, but every lookup becomes slow.)', 'What if hashCode uses fewer fields than equals? (Still legal, more collisions. Using MORE fields breaks the contract.)'])}
${iq('Explain the access modifiers.', `<p>private: the same class. Package-private (no keyword): the same package. protected: the same package plus subclasses elsewhere, through their own type. public: everywhere, if the module exports the package. Top-level classes can only be public or package-private.</p>`, ['Is protected more or less open than package-private? (More.)', 'Can a private member be accessed from a nested class? (Yes, both ways.)'])}
${iq('final vs finally vs finalize?', `<p><code>final</code>: a variable assigned once, a method that cannot be overridden, a class that cannot be extended. <code>finally</code>: a block after try/catch that runs whether or not an exception happened. <code>finalize()</code>: a deprecated Object method the GC might call before removing an object; use try-with-resources or <code>Cleaner</code>.</p>`)}
${iq('How do you make a class immutable?', `<p>Final class, private final fields, no setters, copy mutable constructor arguments, return copies of mutable fields. Advantages: thread-safe without locks, safe as map keys, free to share and cache. Cost: a new object for each change.</p>`, ['Is a class with only final fields immutable? (No: a final List can still change.)', 'Are records immutable? (Shallowly.)'])}
${iq('What methods does Object have?', `<p><code>equals, hashCode, toString, getClass, clone, finalize, notify, notifyAll</code> and three versions of <code>wait</code>. <code>getClass</code>, <code>notify*</code> and <code>wait</code> are final.</p>`, ['Why are wait and notify in Object and not in Thread? (Every object has a lock, and they work on that lock.)'])}
${iq('What does the default hashCode return? Is it the memory address?', `<p>An identity hash. In HotSpot it is a generated number, created at the first call and stored in the object header. It is not the address: the garbage collector moves objects, and the hash must stay the same. <code>System.identityHashCode(o)</code> returns it even when the class overrides <code>hashCode</code>.</p>`)}
${iq('Shallow vs deep copy?', `<p>A shallow copy duplicates the object’s fields, so both share the objects they point to. A deep copy duplicates those as well. <code>clone()</code> and most copy methods are shallow. For immutable parts such as Strings, sharing is harmless.</p>`)}
${iq('Why does Cloneable have no methods? What is a marker interface?', `<p>A marker interface only labels a class; other code checks it with <code>instanceof</code> (<code>Cloneable</code>, <code>Serializable</code>, <code>RandomAccess</code>). For <code>Cloneable</code> the check is inside <code>Object.clone()</code>. It is widely seen as a design mistake, because having the interface does not mean you can call <code>clone()</code>. Today annotations do most of this work.</p>`)}
${iq('Does import java.util.* make the program slower?', `<p>No. Imports only help the compiler turn short names into full names. The class file contains full names of the classes you really use, and the JVM loads only those. Explicit imports are preferred for readability and to avoid ambiguous names.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m9-p-student', 'equals, hashCode, toString and a contract test', `<p>Write a final <code>Student</code> with id, name (may be null), gpa and an <code>int[]</code> of marks. Implement all three methods, then write a small test that checks reflexive, symmetric, null, and hash agreement.</p>`, code`
import java.util.*;

final class Student {
    private final int id; private final String name; private final double gpa; private final int[] marks;
    Student(int id, String name, double gpa, int... marks) {
        this.id = id; this.name = name; this.gpa = gpa; this.marks = marks.clone();
    }
    @Override public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Student s)) return false;
        return id == s.id && Double.compare(gpa, s.gpa) == 0
            && Objects.equals(name, s.name) && Arrays.equals(marks, s.marks);
    }
    @Override public int hashCode() { return 31 * Objects.hash(id, name, gpa) + Arrays.hashCode(marks); }
    @Override public String toString() { return "Student[" + id + ", " + name + ", " + gpa + ", " + Arrays.toString(marks) + "]"; }
}
public class Main {
    static void check(String what, boolean ok) { System.out.println((ok ? "ok   " : "FAIL ") + what); }
    public static void main(String[] args) {
        Student a = new Student(1, "Rafi", 3.9, 80, 90), b = new Student(1, "Rafi", 3.9, 80, 90);
        Student n1 = new Student(2, null, 3.0), n2 = new Student(2, null, 3.0);
        check("reflexive", a.equals(a));
        check("symmetric", a.equals(b) && b.equals(a));
        check("not null", !a.equals(null));
        check("other type", !a.equals("Rafi"));
        check("equal hash", a.hashCode() == b.hashCode());
        check("null name", n1.equals(n2) && n1.hashCode() == n2.hashCode());
        check("different marks", !a.equals(new Student(1, "Rafi", 3.9, 80, 91)));
        check("set removes duplicates", new HashSet<>(Arrays.asList(a, b, n1, n2)).size() == 2);
        System.out.println(a);
    }
}`, { num: 'P1', sub: 'the contract in code', level: 'basic', explain: '<p>The usual mistake is <code>marks.equals(s.marks)</code> or <code>Objects.hash(…, marks)</code>: both use the identity of the array, so equal students differ. In a real database application, equality is often based on the id alone. Decide what equality <b>means</b> first.</p>' })}
${prob('m9-p-money', 'An immutable Money class', `<p>Store an amount in the smallest unit (<code>long</code> paisa) and a currency code. Offer <code>of("12.50", "BDT")</code>, <code>plus</code>, <code>times</code>, comparison and a good <code>toString</code>. Adding different currencies is an error. Detect overflow.</p>`, code`
import java.math.BigDecimal;
import java.util.*;

final class Money implements Comparable<Money> {
    private final long minor; private final String currency;
    private Money(long minor, String currency) { this.minor = minor; this.currency = currency; }
    static Money of(String amount, String currency) {
        return new Money(new BigDecimal(amount).movePointRight(2).longValueExact(), currency);
    }
    Money plus(Money o) { same(o); return new Money(Math.addExact(minor, o.minor), currency); }
    Money times(int n) { return new Money(Math.multiplyExact(minor, (long) n), currency); }
    private void same(Money o) {
        if (!currency.equals(o.currency)) throw new IllegalArgumentException(currency + " vs " + o.currency);
    }
    @Override public int compareTo(Money o) { same(o); return Long.compare(minor, o.minor); }
    @Override public boolean equals(Object o) { return o instanceof Money m && m.minor == minor && m.currency.equals(currency); }
    @Override public int hashCode() { return 31 * Long.hashCode(minor) + currency.hashCode(); }
    @Override public String toString() { return BigDecimal.valueOf(minor, 2) + " " + currency; }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(0.1 + 0.2);
        Money a = Money.of("0.10", "BDT"), b = Money.of("0.20", "BDT");
        System.out.println(a.plus(b) + " " + a.plus(b).equals(Money.of("0.3", "BDT")) + " " + a);
        System.out.println(Collections.max(List.of(a, b, Money.of("0.15", "BDT"))) + " " + b.times(3));
        for (Runnable r : new Runnable[]{() -> a.plus(Money.of("1", "USD")), () -> Money.of("0.001", "BDT"), () -> Money.of("90000000000000000", "BDT").times(9)})
            try { r.run(); } catch (RuntimeException e) { System.out.println(e.getClass().getSimpleName() + ": " + e.getMessage()); }
    }
}`, { num: 'P2', sub: 'value object, exact arithmetic, factory method', level: 'medium', explain: '<p>Never store money in <code>double</code>: the first line shows why. The private constructor forces everyone through <code>of</code>, which rejects fractions of a paisa. <code>addExact</code> and <code>multiplyExact</code> throw instead of silently overflowing. <code>compareTo</code> is consistent with <code>equals</code>, which sorted sets rely on (Module 15).</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Fill in the access table from memory, including the rule for protected across packages.</li>
<li>Explain why importing a package does not import its “sub-packages”, and costs nothing at run time.</li>
<li>Say what <code>final</code> does in each place, and why a final list can still change.</li>
<li>Write an immutable class with an array field, with both defensive copies.</li>
<li>State the equals and hashCode contracts, and write both without an IDE.</li>
<li>Explain what happens when a key changes inside a HashSet.</li>
<li>Explain why <code>instanceof</code> and an extra field in a subclass break symmetry.</li>
<li>Give three reasons to avoid <code>clone()</code>.</li></ul>
${J.doneButton('jm-09')}`
      }
    ]
  });
})();

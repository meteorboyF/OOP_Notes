// Java Mastery · Module 6: Strings, StringBuilder, the String pool.
(function () {
  const { code, page, T } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;
  const S = (l, n, ...o) => ({ l, n, o });

  Qz.jm6a = { q: '<p><code>String s = "java"; s.toUpperCase(); s.concat("!");</code> What is <code>s</code> now?</p>', opts: ['<code>"JAVA!"</code>', '<code>"JAVA"</code>', '<code>"java"</code>', '<code>"java!"</code>'], ans: 2, why: '<p>Strings never change. Each method <b>returns a new String</b>, and here both results were thrown away. You need <code>s = s.toUpperCase().concat("!");</code>. This is the most common String bug in exams and in real code.</p>' };
  Qz.jm6b = { q: '<p>The class was just loaded and <code>"Java"</code> was not used anywhere before. How many String objects does <code>String s = new String("Java");</code> create?</p>', opts: ['0', '1', '2', '3'], ans: 2, why: '<p>Two: the literal <code>"Java"</code> puts one String in the pool, and <code>new</code> always creates another one outside it. If the literal had already been used, the pool object would exist and only <b>one</b> new object would be created. Interviewers want to hear both cases.</p>' };
  Qz.jm6c = { q: '<p><code>final String a = "ja"; String b = "ja";</code> Which is <code>true</code>?</p>', opts: ['<code>(a + "va") == "java"</code>', '<code>(b + "va") == "java"</code>', 'both', 'neither'], ans: 0, why: '<p><code>a</code> is <code>final</code> and initialised with a constant, so it is a <b>compile-time constant</b> and <code>a + "va"</code> is folded by javac into the literal <code>"java"</code>, the pooled object. <code>b</code> is an ordinary variable, so <code>b + "va"</code> runs at run time and builds a new String.</p>' };
  Qz.jm6d = { q: '<p>What does <code>"a,b,,c,,".split(",").length</code> return?</p>', opts: ['6', '5', '4', '3'], ans: 2, why: '<p>Pieces: a, b, "", c, "", "". <code>split</code> with no limit <b>drops trailing empty strings</b> but keeps the ones in the middle, leaving [a, b, "", c] = 4. Use <code>split(",", -1)</code> to keep all 6, which you need when parsing CSV rows with empty last columns.</p>' };
  Qz.jm6e = { q: '<p>What is <code>new StringBuilder("abc").equals(new StringBuilder("abc"))</code>?</p>', opts: ['true', 'false', 'compile error', 'throws an exception'], ans: 1, why: '<p>StringBuilder does <b>not</b> override <code>equals</code>, so it compares references. Compare with <code>a.toString().equals(b.toString())</code>, <code>a.compareTo(b) == 0</code> (Java 11+), or <code>"abc".contentEquals(sb)</code>.</p>' };

  T('jm6-pool', {
    code: code`
public class Main {
    public static void main(String[] args) {
        String a = "Java";
        String b = "Java";
        String c = new String("Java");
        System.out.println(a == b);
        System.out.println(a == c);
        System.out.println(a.equals(c));
        String d = c.intern();
        System.out.println(a == d);
        a = a + "!";
        System.out.println(a + " " + b);
    }
}`,
    expect: 'true\nfalse\ntrue\ntrue\nJava! Java',
    steps: [
      S('public static void main', 'main starts. The String pool does not contain <code>"Java"</code> yet.', ['call', 'main()']),
      S('String a = "Java";', 'A <b>literal</b>. The JVM looks in the pool, finds nothing, creates one String there and gives <code>a</code> a reference to it.', ['new', 'pool', 'String', { value: '"Java"' }, 'String (in the pool)'], ['v', 'a', '@pool']),
      S('String b = "Java";', 'The same literal. The pool already has it, so <b>no new object</b>: <code>b</code> gets the same reference.', ['v', 'b', '@pool']),
      S('String c = new String("Java");', '<code>new</code> <b>always</b> creates an object. This one is an ordinary heap object outside the pool with equal contents.', ['new', 'heap', 'String', { value: '"Java"' }, 'String (ordinary)'], ['v', 'c', '@heap']),
      S('System.out.println(a == b);', '<code>==</code> compares arrows. Both point to the pool object.', ['p', 'true']),
      S('System.out.println(a == c);', 'Different objects, so <code>==</code> is false even though the text is the same.', ['p', 'false']),
      S('System.out.println(a.equals(c));', '<code>equals</code> compares characters.', ['p', 'true']),
      S('String d = c.intern();', '<code>intern()</code> means “give me the pool’s copy of this text”. <code>c</code> itself does not change.', ['v', 'd', '@pool']),
      S('System.out.println(a == d);', 'Both point to the pool object.', ['p', 'true']),
      S('a = a + "!";', '<code>+</code> builds a <b>new</b> String and the arrow of <code>a</code> moves to it. The pool object is untouched, so <code>b</code> and <code>d</code> still see “Java”. This is immutability.', ['new', 'cat', 'String', { value: '"Java!"' }, 'String (ordinary)'], ['v', 'a', '@cat']),
      S('System.out.println(a + " " + b);', 'Only the variable <code>a</code> changed, never an object.', ['p', 'Java! Java'])
    ]
  });

  T('jm6-sb', {
    code: code`
public class Main {
    static void change(String s, StringBuilder sb) {
        s = s + "!";
        sb.append("!");
    }
    public static void main(String[] args) {
        String s = "hi";
        StringBuilder sb = new StringBuilder("hi");
        StringBuilder same = sb;
        change(s, sb);
        System.out.println(s + " " + sb);
        same.reverse();
        System.out.println(sb);
        System.out.println(sb == same);
    }
}`,
    expect: 'hi hi!\n!ih\ntrue',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('String s = "hi";', 'An immutable String.', ['new', 's1', 'String', { value: '"hi"' }], ['v', 's', '@s1']),
      S('StringBuilder sb = new', 'A StringBuilder holds its own <b>changeable</b> character buffer.', ['new', 'b1', 'StringBuilder', { chars: '"hi"', length: '2' }], ['v', 'sb', '@b1']),
      S('StringBuilder same = sb;', 'Copies the arrow, not the buffer.', ['v', 'same', '@b1']),
      S('change(s, sb);', 'Java is pass-by-value: the method gets <b>copies of the two arrows</b>.', ['call', 'change()', { s: '@s1', sb: '@b1' }]),
      S('s = s + "!";', 'Builds a new String and moves only the method’s own <code>s</code>. main’s <code>s</code> still points to “hi”.', ['new', 's2', 'String', { value: '"hi!"' }], ['v', 's', '@s2']),
      S('sb.append("!");', '<code>append</code> changes the <b>shared object itself</b>, so main will see it.', ['f', 'b1', 'chars', '"hi!"'], ['f', 'b1', 'length', '3']),
      S('change(s, sb);', 'The method returns; its variables disappear.', ['ret']),
      S('System.out.println(s + " " + sb);', 'String unchanged, StringBuilder changed.', ['p', 'hi hi!']),
      S('same.reverse();', 'Reverses the one buffer both names point to.', ['f', 'b1', 'chars', '"!ih"']),
      S('System.out.println(sb);', 'Seen through <code>sb</code> too.', ['p', '!ih']),
      S('System.out.println(sb == same);', 'Mutating methods return <code>this</code>, never a new builder.', ['p', 'true'])
    ]
  });

  page('jm-06', {
    title: 'Module 6 · Strings, StringBuilder, the String pool',
    intro: `<p>String is the most used class in Java and the most asked about. Interviews test it in three ways: <b>theory</b> (why immutable? what is the pool? how many objects?), <b>output questions</b> with <code>==</code>, and <b>coding problems</b> (palindromes, anagrams, sliding windows, parsing). This module covers all three.</p>
${note('By the end you can explain', `<ul><li>what a String object contains, and why it can never change</li><li>the String pool, literals vs <code>new</code>, <code>intern()</code>, and which strings are pooled</li><li>when <code>==</code> happens to work, and why you still use <code>equals</code></li><li>what <code>+</code> compiles to, and why it is slow in a loop</li><li>StringBuilder: capacity, growth, chaining, and how StringBuffer differs</li><li>the methods worth knowing by heart, with their traps (<code>split</code>, <code>replaceAll</code>, <code>substring</code>)</li><li>text blocks, Unicode and emoji</li><li>the string patterns interviewers test</li></ul>`)}`,
    sections: [
      {
        id: 'what', title: 'What a String is, and why it never changes',
        html: `<p>A <code>String</code> is an object holding a sequence of characters. It is a class, not a primitive, but the language gives it two privileges no other class has: <b>literals</b> (<code>"hi"</code>) and the <b><code>+</code> operator</b>.</p>
<p><b>Immutable</b> means that once a String object exists, its characters never change. Every method that seems to change it returns a <b>new</b> String (or the same object if there was nothing to change).</p>
${c(`String s = "java";
s.toUpperCase();          // BUG: the result is thrown away
s = s.toUpperCase();      // correct: s now points to a different String, "JAVA"`)}
<div data-widget="quiz" data-id="jm6a"></div>
${note('How the class enforces it', `<ul><li><code>public final class String</code>: nobody can subclass it and add mutating behaviour.</li>
<li>The characters are in a <code>private final byte[] value</code>. <code>final</code> alone would not be enough (array contents can change), so the class also never hands out that array: <code>toCharArray()</code> and <code>getBytes()</code> return copies, and <code>new String(char[])</code> copies its input.</li>
<li>No method writes to the array after construction.</li>
<li><b>Compact strings (Java 9+):</b> <code>value</code> is a <code>byte[]</code>, plus a one-byte <code>coder</code> field. Text that fits in Latin-1 uses 1 byte per character; anything else uses UTF-16, 2 bytes per <code>char</code>. Before Java 9 it was a <code>char[]</code>, always 2 bytes each.</li>
<li>The hash code is computed on the first <code>hashCode()</code> call and <b>cached</b> in a field. That is safe only because the text cannot change.</li></ul>`)}
<h3>Why the designers made it immutable</h3>
<div class="table-wrap"><table><tr><th>Reason</th><th>What would break otherwise</th></tr>
<tr><td><b>String pool</b></td><td>Thousands of variables share one <code>"Java"</code> object. Changing it through one variable would change it for all.</td></tr>
<tr><td><b>Security</b></td><td>Code could check a file path or a URL, then have another thread change the text before it is used.</td></tr>
<tr><td><b>Thread safety</b></td><td>An object that never changes can be shared between threads without locks.</td></tr>
<tr><td><b>HashMap keys</b></td><td>If a key’s text changed after insertion, its hash would change and the entry could not be found again (Module 16).</td></tr>
<tr><td><b>Caching the hash</b></td><td>The cached value would become wrong.</td></tr></table></div>
<p>The cost: building text piece by piece creates many temporary objects. That is what <code>StringBuilder</code> is for.</p>
${run('m6-immutable', code`
public class Main {
    public static void main(String[] args) {
        String s = "hello";
        String t = s;
        s = s.replace('l', 'L');
        System.out.println(s + " " + t);

        String same = t.replace('z', 'Z');          // nothing to replace
        System.out.println(same == t);

        char[] letters = {'a', 'b', 'c'};
        String fromArray = new String(letters);     // copies the array
        letters[0] = 'X';
        System.out.println(fromArray);

        char[] out = fromArray.toCharArray();       // also a copy
        out[0] = 'Y';
        System.out.println(fromArray + " " + String.valueOf(out));
    }
}`, { note: '<p><code>t</code> keeps the old text because <code>replace</code> made a new object and only <code>s</code> was moved to it. When nothing needs replacing, <code>replace</code> returns the same object. The char array lines show the defensive copies in both directions.</p>' })}
${trap('final variable vs immutable object', `<p>They are different ideas. <code>final StringBuilder sb</code>: the variable cannot be repointed, but the object can change (<code>sb.append("x")</code> is fine). <code>String s</code> (not final): the variable can be repointed, but the object cannot change.</p>`)}`
      },
      {
        id: 'pool', title: 'The String pool, new and intern()',
        html: `<p>The <b>String pool</b> is a table inside the JVM that holds one shared String per distinct text. Every String <b>literal</b> in your code refers to the pooled object, so equal literals are the same object, even in different classes.</p>
<pre class="out diagram">String a = "Java";               HEAP
String b = "Java";               ┌──────── String pool ────────┐
String c = new String("Java");   │                             │
                                 │                             │
 a ──────────────────────────────┼──► String "Java" ◄──────────┼── b
                                 └─────────────────────────────┘
 c ─────────────────────────────────► String "Java"   (separate object)

 a == b  true      a == c  false      a.equals(c)  true</pre>
<div data-trace="jm6-pool"></div>
<h3>What is in the pool, and what is not</h3>
<div class="table-wrap"><table><tr><th>Expression</th><th>Pooled?</th><th>Why</th></tr>
<tr><td><code>"Java"</code></td><td>yes</td><td>a literal</td></tr>
<tr><td><code>"Ja" + "va"</code></td><td>yes</td><td>a constant expression: javac folds it into <code>"Java"</code></td></tr>
<tr><td><code>FINAL + "va"</code>, where <code>final String FINAL = "Ja"</code></td><td>yes</td><td>a final variable initialised with a constant is itself a constant</td></tr>
<tr><td><code>x + "va"</code>, x an ordinary variable</td><td>no</td><td>computed at run time, new object</td></tr>
<tr><td><code>new String("Java")</code></td><td>no</td><td><code>new</code> always creates an object (its <i>argument</i> is pooled)</td></tr>
<tr><td><code>sb.toString()</code>, <code>s.substring(1, 3)</code>, <code>sc.next()</code></td><td>no</td><td>created at run time</td></tr>
<tr><td><code>anything.intern()</code></td><td>yes</td><td>that is its job</td></tr></table></div>
<div data-widget="quiz" data-id="jm6b"></div>
<p><b><code>s.intern()</code></b> returns the pool’s String with the same text. If the pool has none, it adds <code>s</code> itself and returns it. It never changes the variable you call it on, so <code>s.intern();</code> alone on a line has no visible effect.</p>
${run('m6-pool', code`
public class Main {
    static final String PREFIX = "Ja";
    public static void main(String[] args) {
        String lit = "Java";
        String part = "Ja";
        final String fin = "Ja";
        final String late;
        late = "Ja";
        System.out.println(lit == "Ja" + "va");
        System.out.println(lit == part + "va");
        System.out.println(lit == fin + "va");
        System.out.println(lit == PREFIX + "va");
        System.out.println(lit == late + "va");
        System.out.println(lit == (part + "va").intern());
        System.out.println(lit == new String("Java"));
        System.out.println(lit == "JavaX".substring(0, 4));
        System.out.println(lit == lit.substring(0) && lit == lit.toString());
    }
}`, { note: '<p>The surprising one is <code>late</code>: it is final, but it was not initialised <b>in its declaration</b>, so it is not a compile-time constant and the join happens at run time. The last line is true because <code>substring(0)</code> of the whole text and <code>toString()</code> return the same object.</p>' })}
<div data-widget="quiz" data-id="jm6c"></div>
${note('Inside the JVM', `<ul><li>The pool is a hash table of references to String objects. Since <b>Java 7</b> those objects live on the normal <b>heap</b>; before that they were in PermGen, a small fixed area, and heavy use of <code>intern()</code> could exhaust it.</li>
<li>Pooled strings can be garbage collected when nothing refers to them any more. A literal stays while its class is loaded.</li>
<li>A literal in the class file is only an entry in the constant pool. The JVM creates or looks up the String the <b>first time that line runs</b>.</li>
<li>When is <code>intern()</code> useful? Rarely: when a program keeps millions of repeated strings (country codes from a file, for example). The G1 collector’s string deduplication option can share the underlying bytes without code changes.</li></ul>`)}`
      },
      {
        id: 'compare', title: 'Comparing: ==, equals, compareTo',
        html: `<p><code>==</code> asks “same object?”. <code>equals</code> asks “same characters?”. <b>Always use equals for text.</b> The danger of <code>==</code> is that it often <i>works in tests</i>, where everything is a literal, and then fails on input from a user, a file or a database.</p>
<div class="table-wrap"><table><tr><th>Need</th><th>Use</th><th>Note</th></tr>
<tr><td>same text</td><td><code>a.equals(b)</code></td><td>NPE if a is null; false if b is null</td></tr>
<tr><td>null-safe</td><td><code>"yes".equals(input)</code> or <code>Objects.equals(a, b)</code></td><td>put the constant first</td></tr>
<tr><td>ignore case</td><td><code>a.equalsIgnoreCase(b)</code></td><td></td></tr>
<tr><td>ordering</td><td><code>a.compareTo(b)</code></td><td>negative, 0 or positive; only the <b>sign</b> matters in code</td></tr>
<tr><td>compare with a StringBuilder</td><td><code>s.contentEquals(sb)</code></td><td><code>s.equals(sb)</code> is always false: different classes</td></tr></table></div>
<p><b>How compareTo computes its number:</b> find the first index where the strings differ and return <code>a.charAt(i) - b.charAt(i)</code>. If one is a prefix of the other, return <code>a.length() - b.length()</code>. This is <b>lexicographic</b> order by character code, so all uppercase letters come before all lowercase ones, and <code>"10"</code> comes before <code>"9"</code>.</p>
${run('m6-compare', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner("yes");
        String typed = sc.next();
        System.out.println((typed == "yes") + " " + typed.equals("yes"));

        System.out.println("apple".compareTo("banana"));
        System.out.println("car".compareTo("cat"));
        System.out.println("car".compareTo("carpet"));
        System.out.println("Zoo".compareTo("apple"));
        System.out.println("10".compareTo("9") < 0);

        String[] names = {"bob", "Alice", "alice", "Zed", "10", "9"};
        Arrays.sort(names);
        System.out.println(Arrays.toString(names));
        Arrays.sort(names, String.CASE_INSENSITIVE_ORDER);
        System.out.println(Arrays.toString(names));

        String none = null;
        System.out.println("yes".equals(none) + " " + Objects.equals(none, null));
        System.out.println("hi".equals(new StringBuilder("hi")) + " " + "hi".contentEquals(new StringBuilder("hi")));
    }
}`, { note: `<p>'a' − 'b' = −1; in car/cat the first difference is 'r' − 't' = −2; car is a prefix of carpet so the lengths give 3 − 6 = −3; 'Z' − 'a' = 90 − 97 = −7. Text that came from a Scanner is never the literal object, so <code>==</code> is false.</p>` })}
${note('hashCode, and collisions you can construct', `<p>A String’s hash is <code>s[0]·31<sup>n−1</sup> + s[1]·31<sup>n−2</sup> + … + s[n−1]</code> in int arithmetic. Equal strings always have equal hashes. The reverse is false: <code>"Aa"</code> and <code>"BB"</code> both hash to 2112 (65·31 + 97 = 66·31 + 66). So never use <code>hashCode()</code> to test equality.</p>`)}`
      },
      {
        id: 'concat', title: 'What + really does',
        html: `<p>If <b>either</b> side of <code>+</code> is a String, Java converts the other side to text and joins them. Evaluation goes <b>left to right</b>, so numbers before the first String are added and numbers after it are joined.</p>
<div data-widget="concat"></div>
<ul><li><code>null</code> becomes the text <code>"null"</code>. Joining never throws a NullPointerException.</li>
<li>Objects are converted with <code>String.valueOf(obj)</code>, which calls <code>toString()</code>.</li>
<li><code>s += x</code> is <code>s = s + x</code>: a new String every time.</li>
<li><code>s.concat(t)</code> also joins, but only accepts a String and throws on null.</li></ul>
${note('How javac compiles it', `<ul><li><b>Constants</b> are folded at compile time: <code>"a" + 1 + 'b'</code> becomes the single literal <code>"a1b"</code>. No work at run time.</li>
<li><b>Java 9+:</b> a non-constant <code>+</code> expression becomes one <code>invokedynamic</code> call to <code>makeConcatWithConstants</code>. It computes the final length and builds the result in one go.</li>
<li><b>Java 8 and older:</b> it became <code>new StringBuilder()<wbr>.append(a)<wbr>.append(b)<wbr>.toString()</code>. Many tutorials still describe this.</li>
<li>Either way, a <b>single expression</b> such as <code>a + ", " + b + "!"</code> is efficient. Do not rewrite it with StringBuilder.</li></ul>`)}
<h3>The loop problem: O(n²)</h3>
${c(`String s = "";
for (int i = 0; i < n; i++) s += "x";      // copies the whole string every time: 1 + 2 + 3 + … + n

StringBuilder sb = new StringBuilder();
for (int i = 0; i < n; i++) sb.append("x"); // writes into one buffer: O(n) in total
String t = sb.toString();`)}
<p>Each <code>+=</code> copies everything built so far. This program counts the characters copied, so you can see the difference without timing:</p>
${run('m6-loop', code`
public class Main {
    public static void main(String[] args) {
        for (int n : new int[]{100, 1_000, 10_000, 100_000}) {
            long plus = 0;
            for (int len = 1; len <= n; len++) plus += len;      // each += writes a string of length len

            long builder = n;                                    // n appends of one char
            int cap = 16;
            while (cap < n) { builder += cap; cap = cap * 2 + 2; } // plus copying when the buffer grows
            System.out.println("n=" + n + "  +=: " + plus + " chars   StringBuilder: about " + builder);
        }
    }
}`, { note: '<p>10 times more text costs <code>+=</code> 100 times more work, but the builder only 10 times more. The JVM does not fix this for you: the compiler optimises one expression, not a loop.</p>' })}
${predict('m6-plus', code`
public class Main {
    public static void main(String[] args) {
        String s = null;
        s += "x";
        System.out.println(s);
        System.out.println(1 + 2 + "3" + 4 + 5);
        System.out.println('a' + 'b' + "c");
        System.out.println("" + 'a' + 'b');
        char ch = 'a';
        ch += 1;
        System.out.println(ch + 1 + " " + ch);
        System.out.println("sum " + (1 + 2) + " " + 1 * 2);
    }
}`, `<p><code>null + "x"</code> is the text “nullx”. 1 + 2 = 3, then text: “3345”. <code>'a' + 'b'</code> is 97 + 98 = 195, then “c”. Starting with <code>""</code> keeps chars as chars. <code>ch</code> becomes 'b' (98), and <code>ch + 1</code> is int arithmetic, 99, before the String appears. Multiplication happens before <code>+</code>.</p>`)}`
      },
      {
        id: 'builder', title: 'StringBuilder and StringBuffer',
        html: `<p>A <code>StringBuilder</code> is a growable character buffer you <b>can</b> change. Use it whenever text is built in a loop or edited in place.</p>
<div class="table-wrap"><table><tr><th>Method</th><th>Effect</th><th>Cost</th></tr>
<tr><td><code>append(x)</code></td><td>adds any type at the end</td><td>O(length of x), amortised</td></tr>
<tr><td><code>insert(i, x)</code></td><td>inserts at index i, shifting the rest</td><td>O(n)</td></tr>
<tr><td><code>delete(from, to)</code>, <code>deleteCharAt(i)</code></td><td>removes from..to−1, or one character</td><td>O(n); O(1) at the end</td></tr>
<tr><td><code>setCharAt(i, ch)</code></td><td>overwrites one character</td><td>O(1)</td></tr>
<tr><td><code>replace(from, to, str)</code></td><td>replaces a <b>range</b> (unlike String.replace)</td><td>O(n)</td></tr>
<tr><td><code>reverse()</code></td><td>reverses in place</td><td>O(n)</td></tr>
<tr><td><code>setLength(n)</code></td><td>cuts, or pads with character 0; <code>setLength(0)</code> clears it for reuse</td><td></td></tr>
<tr><td><code>length()</code>, <code>capacity()</code>, <code>charAt</code>, <code>indexOf</code></td><td>read only</td><td></td></tr>
<tr><td><code>toString()</code></td><td>copies the text into a new String</td><td>O(n)</td></tr></table></div>
<p>Mutating methods return <code>this</code>, which is why calls can be chained: <code>sb.append("a").append(1).reverse()</code>.</p>
<div data-trace="jm6-sb"></div>
<h3>Capacity vs length</h3>
<p><b>Length</b> is how many characters are stored. <b>Capacity</b> is how many fit before the internal array must be replaced by a bigger one. The default capacity is 16, or 16 + the length of the initial text. When full it grows to <code>2 × old + 2</code> (or more, if the new text needs it) and copies. If you know the final size, pass it: <code>new StringBuilder(10_000)</code>.</p>
${run('m6-capacity', code`
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        System.out.println(sb.length() + " " + sb.capacity());
        sb.append("12345678901234567");               // 17 characters
        System.out.println(sb.length() + " " + sb.capacity());
        System.out.println(new StringBuilder("abc").capacity());

        StringBuilder trapped = new StringBuilder('A');   // char -> int: this is a CAPACITY
        System.out.println("[" + trapped + "] " + trapped.capacity());

        StringBuilder e = new StringBuilder("hello world");
        e.insert(0, ">> ").replace(3, 8, "HELLO").deleteCharAt(e.length() - 1).setCharAt(0, '*');
        System.out.println(e);
        e.setLength(0);
        System.out.println(e.length() + " [" + e.append((String) null).append(true).append(1.5) + "]");
    }
}`, { note: `<p><code>new StringBuilder('A')</code> is a favourite trick question: there is no char constructor, so 'A' widens to the int 65 and you get an empty builder with capacity 65. Appending null appends the text “null”. Note that <code>setCharAt</code> returns void, so it can only be the last call in a chain.</p>` })}
<div data-widget="quiz" data-id="jm6e"></div>
<h3>String vs StringBuilder vs StringBuffer</h3>
<div class="table-wrap"><table><tr><th></th><th>String</th><th>StringBuilder</th><th>StringBuffer</th></tr>
<tr><td>Changeable</td><td>no</td><td>yes</td><td>yes</td></tr>
<tr><td>Thread-safe</td><td>yes (never changes)</td><td><b>no</b></td><td>each method is <code>synchronized</code></td></tr>
<tr><td>Speed for many edits</td><td>slow</td><td>fastest</td><td>slower: takes a lock on every call</td></tr>
<tr><td><code>equals</code></td><td>compares text</td><td>compares references</td><td>compares references</td></tr>
<tr><td>Since</td><td>1.0</td><td>5</td><td>1.0</td></tr>
<tr><td>Use it for</td><td>almost everything</td><td>building text in one thread</td><td>old code; rarely in new code</td></tr></table></div>
${note('Why is StringBuilder not thread-safe?', `<p><code>append</code> does several steps: check the capacity, write the characters at position <code>count</code>, then update <code>count</code>. None of it is locked. If two threads both read <code>count = 5</code>, both write at position 5 and one character is lost. A thread can also write past the end of an array that another thread is replacing, which throws <code>ArrayIndexOutOfBoundsException</code>. StringBuffer locks each method, so single calls are safe, but a <b>sequence</b> of calls (<code>if (sb.length() &gt; 0) sb.append(",")</code>) can still be interrupted in between.</p>`)}
${run('m6-threads', code`
public class Main {
    public static void main(String[] args) throws InterruptedException {
        StringBuffer safe = new StringBuffer();
        Runnable job = () -> { for (int i = 0; i < 10_000; i++) safe.append('x'); };
        Thread a = new Thread(job), b = new Thread(job);
        a.start(); b.start();
        a.join(); b.join();
        System.out.println(safe.length());
    }
}`, { note: '<p>StringBuffer always gives 20000. Change it to <code>StringBuilder</code> and run it a few times yourself: expect a smaller number, different each run. In 24 test runs it lost characters every time, giving between 10331 and 19496. An exception is also possible, just rarer. (Its output changes every run, so it is not shown as a fixed output here.) Threads are Module 19.</p>' })}`
      },
      {
        id: 'methods', title: 'The methods worth knowing by heart',
        html: `<div class="table-wrap"><table><tr><th>Job</th><th>Methods</th><th>Watch out</th></tr>
<tr><td>Look</td><td><code>length() charAt(i) isEmpty() isBlank()</code></td><td>a bad index throws <code>StringIndexOutOfBoundsException</code>; <code>isBlank</code> (11+) is true for only-whitespace</td></tr>
<tr><td>Search</td><td><code>indexOf lastIndexOf contains startsWith endsWith</code></td><td><code>indexOf</code> returns −1 when not found; <code>contains</code> takes plain text, not a regex</td></tr>
<tr><td>Cut</td><td><code>substring(from, to)</code></td><td><b>to is excluded</b>, so the length is to − from; <code>substring(s.length())</code> is legal and gives ""</td></tr>
<tr><td>Clean</td><td><code>trim() strip() stripLeading() stripTrailing()</code></td><td><code>strip</code> (11+) understands Unicode spaces; <code>trim</code> only removes characters with code ≤ 32</td></tr>
<tr><td>Change</td><td><code>replace replaceAll replaceFirst toUpperCase toLowerCase repeat</code></td><td><code>replace</code> is plain text and replaces <b>all</b>; <code>replaceAll</code> takes a <b>regex</b></td></tr>
<tr><td>Split and join</td><td><code>split(regex) String.join(sep, …) lines()</code></td><td>regex, and trailing empties dropped</td></tr>
<tr><td>Convert</td><td><code>String.valueOf(x) Integer.parseInt(s) toCharArray() chars()</code></td><td><code>parseInt</code> throws <code>NumberFormatException</code>, even for <code>" 5"</code></td></tr>
<tr><td>Format</td><td><code>String.format("%-5s|%05.2f", …)</code>, <code>"…".formatted(…)</code></td><td><code>%d</code> with a double throws at run time</td></tr></table></div>
${run('m6-methods', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        String s = "programming";
        System.out.println(s.substring(3, 7) + " " + s.indexOf('g') + " " + s.lastIndexOf('g') + " " + s.indexOf('z'));
        System.out.println("[" + s.substring(s.length()) + "] " + s.indexOf("m", 7));

        System.out.println("a.b.c".replace(".", "-") + "  " + "a.b.c".replaceAll(".", "-") + "  " + "a.b.c".replaceAll("\\.", "-"));
        System.out.println("  too   many  spaces ".strip().replaceAll("\\s+", " "));

        System.out.println(Arrays.toString("a,b,,c,,".split(",")));
        System.out.println(Arrays.toString("a,b,,c,,".split(",", -1)));
        System.out.println(Arrays.toString("a,b,c".split(",", 2)));
        System.out.println("a.b.c".split(".").length + " " + "a|b".split("|").length + " " + "a|b".split("\\|").length);
        System.out.println(Arrays.toString(",a".split(",")) + " " + "".split(",").length);

        System.out.println(String.join("-", "2026", "12", "29") + " " + String.join("/", List.of("x", "y")));
        System.out.println("ab".repeat(3) + " " + "  ".isBlank() + " " + "  ".isEmpty());
        System.out.println(String.format("|%-6s|%6s|%05d|%.2f|%x|", "left", "right", 42, 3.14159, 255));
        System.out.println("one\ntwo\nthree".lines().count() + " lines");
    }
}`, { note: `<p>The regex traps, in one place: in <code>replaceAll</code> and <code>split</code>, <code>.</code> means “any character” and <code>|</code> means “or”. So <code>"a.b.c".split(".")</code> treats every character as a separator, leaves only empty strings, drops them all and returns length <b>0</b>. Escape as <code>"\\\\."</code> and <code>"\\\\|"</code>. A leading empty piece is kept, and splitting <code>""</code> gives an array with one empty string, not zero.</p>` })}
<div data-widget="quiz" data-id="jm6d"></div>
${predict('m6-valueof', code`
public class Main {
    public static void main(String[] args) {
        Object o = null;
        System.out.println(String.valueOf(o));
        try {
            System.out.println(String.valueOf((char[]) null));
        } catch (NullPointerException e) {
            System.out.println("NPE");
        }
        try {
            System.out.println(Integer.parseInt(" 5"));
        } catch (NumberFormatException e) {
            System.out.println(e.getMessage());
        }
        System.out.println(Integer.parseInt("+5") + Integer.parseInt("-07"));
        try {
            "hello".substring(3, 2);
        } catch (StringIndexOutOfBoundsException e) {
            System.out.println("bad range");
        }
    }
}`, `<p><code>String.valueOf(Object)</code> turns null into the text “null”, but the <code>char[]</code> overload reads the array’s length and throws. A bare <code>String.valueOf(null)</code> compiles and picks <code>char[]</code>, because it is more specific than Object (the overloading rule from Module 4), so it throws too. <code>parseInt</code> accepts a sign and leading zeros but no spaces: strip first.</p>`)}
${tip('Looping over characters', `<p><code>for (char ch : s.toCharArray())</code> is the shortest form (it copies the text). <code>for (int i = 0; i &lt; s.length(); i++)</code> with <code>charAt(i)</code> copies nothing and gives you the index. Count letters with an array: <code>count[ch - 'a']++</code> for lowercase only, or <code>new int[128]</code> indexed by <code>ch</code> for ASCII. Turn a digit into its value with <code>ch - '0'</code>.</p>`)}
${note('What substring does with memory', `<p>In early Java 7 and before, <code>substring</code> shared the parent’s char array, so a 5-character piece could keep a 100 MB string alive: a famous memory leak. Since Java 7 update 6 it <b>copies</b> the characters: O(n), but no leak. Some old interview answers still describe the sharing version.</p>`)}`
      },
      {
        id: 'modern', title: 'Text blocks, Unicode and passwords',
        html: `<h3>Text blocks (Java 15+)</h3>
<p>A text block starts with <code>"""</code> <b>followed by a line break</b>. It produces an ordinary String, pooled like any literal, with no need to escape quotes or write <code>\\n</code>.</p>
<ul><li><b>Indentation:</b> the smallest indentation of all lines, <b>including the line with the closing <code>"""</code></b>, is removed from every line. Move the closing delimiter left to keep some indentation.</li>
<li>If the closing <code>"""</code> is on its own line, the text ends with a newline. If it follows the last text directly, it does not.</li>
<li>Trailing spaces are removed. <code>\\s</code> keeps one, and <code>\\</code> at the end of a line joins it with the next.</li></ul>
${run('m6-textblock', code`
public class Main {
    public static void main(String[] args) {
        String json = """
            {
              "name": "Rafi",
              "cgpa": %.2f
            }
            """.formatted(3.9);
        System.out.print(json);
        String a = """
            hi""";
        System.out.println(a.length() + " " + (a == "hi"));
        String b = """
            hi
          """;
        System.out.println(b.length() + " " + b.startsWith("  "));
        String oneLine = """
            joined \
            together""";
        System.out.println(oneLine);
    }
}`, { note: '<p>In <code>b</code>, the closing delimiter is 2 columns left of the text, so 2 spaces survive: 2 + “hi” + newline = 5 characters.</p>' })}
<h3>char is not always a character</h3>
<p>Java strings are sequences of <b>UTF-16 code units</b>. A <code>char</code> is one unit, 16 bits. Characters beyond U+FFFF, which includes most emoji, need <b>two</b> chars called a <b>surrogate pair</b>. So <code>length()</code> counts units, not what a human sees. <code>codePointCount</code> and <code>codePoints()</code> count Unicode characters.</p>
${run('m6-unicode', code`
public class Main {
    static String naiveReverse(String s) {
        char[] a = s.toCharArray();
        for (int i = 0, j = a.length - 1; i < j; i++, j--) { char t = a[i]; a[i] = a[j]; a[j] = t; }
        return new String(a);
    }
    public static void main(String[] args) {
        String s = "ok\uD83D\uDE00";                 // "ok" plus one emoji (U+1F600)
        System.out.println(s.length() + " " + s.codePointCount(0, s.length()));
        System.out.println(Character.isHighSurrogate(s.charAt(2)) + " " + Integer.toHexString(s.codePointAt(2)));

        String good = "\uD83D\uDE00ko";
        System.out.println(new StringBuilder(s).reverse().toString().equals(good));
        System.out.println(naiveReverse(s).equals(good));

        String one = "\u00E9", two = "e\u0301";        // two ways to write e with an accent
        System.out.println(one.equals(two) + " " + one.length() + " " + two.length());
        System.out.println("stra\u00DFe".toUpperCase().length());
    }
}`, { note: '<p><code>StringBuilder.reverse()</code> keeps surrogate pairs in the right order; a hand-written char swap breaks the emoji. In an interview, ask “ASCII only, or any Unicode?” before you start. The last two lines: the same visible letter can be stored in two ways (normalise with <code>java.text.Normalizer</code>), and the German ß becomes “SS” in uppercase, so even <code>toUpperCase</code> can change the length.</p>' })}
${note('Why passwords are kept in char[], not String', `<p>A String cannot be erased: it stays in memory until the garbage collector removes it, and a literal or interned one stays longer. With a <code>char[]</code> you can overwrite the characters as soon as you are done (<code>Arrays.fill(pw, '0')</code>). It is also harder to print by accident, because joining a char[] into a log message shows <code>[C@…</code>. That is why <code>Console.readPassword()</code> and Swing’s <code>JPasswordField.getPassword()</code> return <code>char[]</code>. It narrows the risk rather than removing it.</p>`)}`
      },
      {
        id: 'patterns', title: 'String patterns interviewers test',
        html: `<div class="table-wrap"><table><tr><th>Pattern</th><th>Idea</th><th>Typical problems</th><th>Cost</th></tr>
<tr><td><b>Two pointers</b></td><td>compare or swap from both ends</td><td>palindrome, reverse, reverse words</td><td>O(n)</td></tr>
<tr><td><b>Frequency count</b></td><td><code>int[26]</code> or <code>int[128]</code></td><td>anagram, first unique character, most frequent character</td><td>O(n), O(1) space</td></tr>
<tr><td><b>Canonical key</b></td><td>turn each word into a form all its relatives share (sorted letters)</td><td>group anagrams</td><td>O(total · log len)</td></tr>
<tr><td><b>Sliding window</b></td><td>grow on the right, shrink on the left when invalid</td><td>longest substring without repeats, minimum window</td><td>O(n)</td></tr>
<tr><td><b>Expand around the centre</b></td><td>try every centre, odd and even</td><td>longest palindromic substring</td><td>O(n²), O(1) space</td></tr>
<tr><td><b>Doubling</b></td><td>a rotation of s is inside s + s</td><td>rotation check</td><td>depends on contains</td></tr>
<tr><td><b>Build and flush</b></td><td>track a run, append it when it ends, <b>and once more after the loop</b></td><td>compression, word splitting</td><td>O(n)</td></tr>
<tr><td><b>Parse digit by digit</b></td><td><code>num = num * 10 + (ch - '0')</code>, checking overflow first</td><td>atoi, adding big numbers</td><td>O(n)</td></tr></table></div>
${tip('Say these before you code', `<p>Is it case-sensitive? Do spaces and punctuation count? ASCII or Unicode? Can it be null or empty? Then test with <code>""</code>, one character, all the same character, and even and odd lengths.</p>`)}`
      },
      {
        id: 'drills', title: '🎯 Predict-the-output drills',
        html: `${predict('m6-d1', code`
public class Main {
    public static void main(String[] args) {
        String a = "hello";
        String b = "hel" + "lo";
        String c = "hel";
        String d = c + "lo";
        System.out.println(a == b);
        System.out.println(a == d);
        System.out.println("a == b: " + a == b);
        System.out.println(a == d.intern());
        System.out.println(d == d.intern());
    }
}`, `<p>The third line is the trap: <code>+</code> binds tighter than <code>==</code>, so it compares the text <code>"a == b: hello"</code> with b and prints only <code>false</code>, without the label. Write <code>"…" + (a == b)</code>. The last line is false because the pool already has “hello” from the literal, so <code>intern()</code> returns that one, not d.</p>`)}
${predict('m6-d2', code`
public class Main {
    static void change(String s) { s = s.toUpperCase(); s += "!"; }
    static void change(StringBuilder s) { s.append("!"); s = new StringBuilder("new"); s.append("?"); }
    public static void main(String[] args) {
        String s = "hi";
        StringBuilder sb = new StringBuilder("hi");
        change(s);
        change(sb);
        System.out.println(s + " " + sb);
    }
}`, '<p>In both methods the parameter is a copy of the reference. The String version only moves its own copy. The StringBuilder version first changes the shared object (visible outside), then points its own copy at a new builder (not visible outside).</p>')}
${predict('m6-d3', code`
public class Main {
    public static void main(String[] args) {
        StringBuilder a = new StringBuilder("ab");
        StringBuilder b = a.append("cd");
        String s = a.toString();
        b.insert(2, "-").reverse();
        System.out.println(a + " " + b + " " + s);
        System.out.println(a == b);
        System.out.println(s.equals(a) + " " + a.toString().equals(b.toString()));
        System.out.println(a.toString() == a.toString());
    }
}`, '<p><code>append</code> returns the same builder, so a and b are one object: “ab-cd” reversed is “dc-ba”. <code>s</code> was copied earlier and does not change. A String never equals a StringBuilder. Each <code>toString()</code> makes a new String, so the last line is false.</p>')}
${predict('m6-d4', code`
public class Main {
    public static void main(String[] args) {
        String s = "Java";
        s.concat(" rocks");
        s.replace('a', 'o');
        System.out.println(s);
        s = s.concat(" rocks").replace('a', 'o').substring(5);
        System.out.println(s + s.length());
        System.out.println("abcabc".indexOf("c", 3) + " " + "abc".indexOf("") + " " + "abc".contains(""));
    }
}`, '<p>The first two results are ignored. Then “Java rocks” → “Jovo rocks” → from index 5: “rocks”, joined with 5. Searching from index 3 finds the second c at 5. The empty string is found at index 0 of every string.</p>')}
${predict('m6-d5', code`
public class Main {
    public static void main(String[] args) {
        String s = "abc";
        switch (s.substring(0, 1) + "bc") {
            case "abc" -> System.out.println("matched");
            default -> System.out.println("no match");
        }
        System.out.println(s.charAt(0) + s.charAt(1));
        System.out.println(s.charAt(0) + "" + s.charAt(1));
        System.out.println((char) (s.charAt(0) + 1));
        char[] cs = {'x', 'y'};
        System.out.println(cs);
        System.out.println(String.valueOf(cs).equals("xy") + " " + cs.equals("xy"));
    }
}`, '<p>A switch on strings uses <code>hashCode</code> and then <code>equals</code>, so a run-time String matches. Two chars added give an int, 97 + 98. Putting <code>""</code> between them makes it text. <code>println(char[])</code> prints the characters, but an array is never equal to a String.</p>')}
${predict('m6-d6', code`
public class Main {
    public static void main(String[] args) {
        String s = "a";
        for (int i = 0; i < 3; i++) s = s + s;
        System.out.println(s.length());
        StringBuilder sb = new StringBuilder("12345");
        for (int i = 0; i < sb.length(); i++) sb.deleteCharAt(i);
        System.out.println(sb);
        StringBuilder t = new StringBuilder("0123");
        t.delete(1, 100);
        System.out.println(t + " " + t.length());
    }
}`, `<p>Doubling three times gives 8. The delete loop is the classic “modify while looping” bug: after a deletion everything shifts left, but i still moves right, so every second character is skipped: “24” is left. Loop backwards to avoid it. <code>delete</code> allows an end beyond the length and simply stops at the end; a <b>start</b> beyond the length throws.</p>`)}
${predict('m6-d7', code`
public class Main {
    public static void main(String[] args) {
        String s = "hello";
        s[0] = 'j';
        System.out.println(s);
    }
}`, `<p>“array required, but String found”. A String is not an array and cannot be written to. Read with <code>s.charAt(0)</code>; to change it use <code>'j' + s.substring(1)</code> (char + String gives a String), or a StringBuilder with <code>setCharAt(0, 'j')</code>.</p>`, { ce: true })}
${predict('m6-d8', code`
public class Main {
    public static void main(String[] args) {
        String s = 'hello';
        char c = "h";
    }
}`, '<p>Single quotes hold exactly one <code>char</code>; double quotes always make a String, even with one character inside. There is no automatic conversion between them. Use <code>"h".charAt(0)</code> and <code>String.valueOf(c)</code>.</p>', { ce: true })}
${predict('m6-d9', code`
public class Main {
    public static void main(String[] args) {
        System.out.println("Aa".hashCode() + " " + "BB".hashCode());
        System.out.println("AaAa".hashCode() == "BBBB".hashCode());
        System.out.println("Aa".equals("BB"));
        System.out.println("".hashCode());
        String x = "ab", y = "ba";
        System.out.println(x.hashCode() - y.hashCode());
    }
}`, `<p>“Aa” = 65·31 + 97 = 2112, and “BB” = 66·31 + 66 = 2112. Joining colliding pairs gives more collisions. The empty string hashes to 0. Position matters: ab = 97·31 + 98 = 3105, ba = 98·31 + 97 = 3135, difference −30.</p>`)}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Why is String immutable?', `<p>So it can be shared safely. (1) The <b>String pool</b> lets many variables share one object, which only works if nobody can change it. (2) <b>Security:</b> paths, URLs and class names cannot be changed after they were checked. (3) <b>Thread safety</b> without locks. (4) <b>Hash caching</b>, and reliable HashMap keys. It is enforced by a final class, a private final array that is never exposed, and no mutating methods.</p>`, ['How would you write your own immutable class? (final class, private final fields, no setters, copy mutable inputs and outputs.)', 'Can reflection break it? (Since Java 16–17, strong encapsulation of JDK internals blocks it by default.)'])}
${iq('String s1 = "Java"; String s2 = new String("Java"); Compare them.', `<p><code>s1 == s2</code> is false: s1 refers to the pooled object and s2 to a separate one created by <code>new</code>. <code>s1.equals(s2)</code> is true. <code>s1 == s2.intern()</code> is true. In practice there is almost no reason to write <code>new String("literal")</code>.</p>`, ['How many objects are created? (Two if "Java" was not in the pool yet, counting both lines; the literal is shared.)', 'What about String s3 = "Ja" + "va"? (Folded by the compiler, so s1 == s3.)'])}
${iq('What does intern() do?', `<p>It returns the canonical String with that text from the pool. If there is none, the current String is added and returned. After interning, equal texts are the same object, so memory is saved when there are many duplicates. Costs: a hash table lookup per call, and a table with more entries. All literals and constant expressions are interned automatically.</p>`, ['Where is the pool? (On the heap since Java 7; in PermGen before.)', 'Can interned strings be garbage collected? (Yes, when nothing refers to them.)'])}
${iq('String vs StringBuilder vs StringBuffer?', `<p>String is immutable. StringBuilder is mutable and not synchronized: use it to build text in a loop. StringBuffer is the older version with synchronized methods. In new code, StringBuffer is rarely right: builders are almost always local to one thread, and when they are shared, locking each call does not make a sequence of calls atomic.</p>`)}
${iq('Why is StringBuilder not thread-safe?', `<p>Its methods change a shared array and a <code>count</code> field in several steps without a lock. Two threads can read the same count and overwrite each other’s characters, or one can write while the other replaces the array. Results: lost characters or an ArrayIndexOutOfBoundsException. It was designed that way on purpose, because most use is single-threaded and locking costs time.</p>`)}
${iq('Is + slow? Should I always use StringBuilder?', `<p>No. A single expression compiles to one efficient join (<code>invokedynamic</code> since Java 9), and constants are joined at compile time. The problem is <code>+=</code> <b>in a loop</b>: each pass copies everything so far, O(n²) in total. Use StringBuilder there, or <code>String.join</code> or <code>Collectors.joining</code> for lists.</p>`)}
${iq('== vs equals for Strings? Why does == sometimes work?', `<p><code>==</code> compares references, <code>equals</code> compares characters. <code>==</code> gives true when both sides are the same pooled object, which is typical in small tests full of literals. With text built or read at run time it is false. So a bug from <code>==</code> can stay hidden until production.</p>`)}
${iq('Why is String a good HashMap key?', `<p>It is immutable, so its hash cannot change while it is in the map. It has correct <code>equals</code> and <code>hashCode</code>. Its hash is cached, so repeated lookups with the same object are fast. It also implements Comparable, which helps HashMap when many keys share a bucket (Module 16).</p>`)}
${iq('Why use char[] rather than String for passwords?', `<p>A char[] can be overwritten right after use; a String stays in memory until it is garbage collected and could show up in a heap dump. A char[] is also less likely to be logged as readable text. It reduces the exposure time rather than removing the risk.</p>`)}
${iq('How does switch on a String work?', `<p>javac generates two steps: a lookup on <code>hashCode()</code>, then <code>equals()</code> to confirm, because hashes can collide. A null selector throws NullPointerException unless you use <code>case null</code> (Java 21). Details in Module 3.</p>`)}
${iq('What changed in String over the versions?', `<p><b>5:</b> StringBuilder, <code>format</code>. <b>7:</b> switch on strings, pool moved to the heap, substring copies (7u6). <b>8:</b> <code>join</code>, <code>chars()</code>. <b>9:</b> compact strings, <code>+</code> through invokedynamic. <b>11:</b> <code>isBlank strip lines repeat</code>. <b>12:</b> <code>indent transform</code>. <b>15:</b> text blocks, <code>formatted</code>. You are not expected to recite this, but naming compact strings and indy concatenation shows depth.</p>`)}
${iq('Reverse a String without a library method. What is the complexity?', `<p>Copy it to a char array and swap from both ends, or append from the last character to a StringBuilder: O(n) time, O(n) space (you cannot do it in O(1) space, because Strings are immutable). Prepending with <code>r = ch + r</code> in a loop is O(n²). Mention that surrogate pairs break a plain char swap, and that <code>StringBuilder.reverse()</code> handles them.</p>`)}
${iq('Is String a primitive? Can you extend it?', `<p>It is a class, so variables hold references and can be null. It cannot be extended because it is <code>final</code>; subclassing could break immutability and so the pool and security. To add behaviour, write a utility method or a class that <i>contains</i> a String.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<p>Write each one in an empty file before opening the solution. The order goes from warm-up to interview level.</p><div class="jm-probs">
${prob('m6-p-palin', 'Palindrome that ignores case and punctuation', `<p>Return whether a sentence reads the same both ways, looking only at letters and digits and ignoring case. <code>"A man, a plan, a canal: Panama"</code> is one. Use no extra String.</p>`, code`
public class Main {
    static boolean isPalindrome(String s) {
        int i = 0, j = s.length() - 1;
        while (i < j) {
            char a = s.charAt(i), b = s.charAt(j);
            if (!Character.isLetterOrDigit(a)) i++;
            else if (!Character.isLetterOrDigit(b)) j--;
            else {
                if (Character.toLowerCase(a) != Character.toLowerCase(b)) return false;
                i++;
                j--;
            }
        }
        return true;
    }
    public static void main(String[] args) {
        String[] tests = {"A man, a plan, a canal: Panama", "race a car", "", "?!", "0P", "Abba"};
        for (String t : tests) System.out.println("\"" + t + "\" " + isPalindrome(t));
    }
}`, { num: 'P1', sub: 'two pointers', level: 'basic', explain: '<p>Each turn either skips one useless character or compares a pair, so it is O(n) time and O(1) space. The short version, <code>clean.equals(new StringBuilder(clean).reverse().toString())</code> after a <code>replaceAll("[^A-Za-z0-9]", "").toLowerCase()</code>, is fine too but uses O(n) space. Say both. An empty string counts as a palindrome.</p>' })}
${prob('m6-p-words', 'Reverse the order of words', `<p>Turn <code>"  the sky   is blue "</code> into <code>"blue is sky the"</code>: single spaces, none at the ends. Do it once without <code>split</code>.</p>`, code`
public class Main {
    static String reverseWords(String s) {
        StringBuilder out = new StringBuilder();
        int end = s.length() - 1;
        while (end >= 0) {
            while (end >= 0 && s.charAt(end) == ' ') end--;      // skip spaces
            if (end < 0) break;
            int start = end;
            while (start >= 0 && s.charAt(start) != ' ') start--; // walk to the start of the word
            if (out.length() > 0) out.append(' ');
            out.append(s, start + 1, end + 1);                    // append a range, no substring needed
            end = start;
        }
        return out.toString();
    }
    static String withSplit(String s) {
        String[] w = s.strip().split("\\s+");
        StringBuilder out = new StringBuilder();
        for (int i = w.length - 1; i >= 0; i--) out.append(w[i]).append(i > 0 ? " " : "");
        return out.toString();
    }
    public static void main(String[] args) {
        for (String t : new String[]{"  the sky   is blue ", "one", "   "})
            System.out.println("[" + reverseWords(t) + "] [" + withSplit(t) + "]");
    }
}`, { num: 'P2', sub: 'scanning, separators, StringBuilder', level: 'basic', explain: '<p>Adding the separator <b>before</b> every word except the first avoids having to remove a trailing space. In the split version, <code>strip()</code> matters: without it, leading spaces produce an empty first piece. Both are O(n).</p>' })}
${prob('m6-p-anagram', 'Anagrams: check two words, then group a list', `<p>(a) Are two words made of the same letters? Do it in O(n). (b) Group a list of words so that anagrams are together, in order of first appearance.</p>`, code`
import java.util.*;

public class Main {
    static boolean isAnagram(String a, String b) {
        if (a.length() != b.length()) return false;
        int[] count = new int[26];                    // lowercase a-z only
        for (int i = 0; i < a.length(); i++) {
            count[a.charAt(i) - 'a']++;
            count[b.charAt(i) - 'a']--;
        }
        for (int c : count) if (c != 0) return false;
        return true;
    }
    static List<List<String>> group(String[] words) {
        Map<String, List<String>> groups = new LinkedHashMap<>();
        for (String w : words) {
            char[] letters = w.toCharArray();
            Arrays.sort(letters);
            String key = new String(letters);         // NOT letters.toString()
            groups.computeIfAbsent(key, k -> new ArrayList<>()).add(w);
        }
        return new ArrayList<>(groups.values());
    }
    public static void main(String[] args) {
        System.out.println(isAnagram("listen", "silent") + " " + isAnagram("aab", "abb") + " " + isAnagram("a", "ab"));
        System.out.println(group(new String[]{"eat", "tea", "tan", "ate", "nat", "bat"}));
    }
}`, { num: 'P3', sub: 'counting array, canonical key, map', level: 'medium', explain: '<p>One array counted up for a and down for b must end with only zeros. For grouping, sorted letters are a key that all anagrams share. <code>letters.toString()</code> is a common mistake: it gives <code>[C@…</code>, different for each array, so nothing would group. Maps are covered in Module 16; here you only need “one list per key”. For Unicode input, count in a map instead of <code>int[26]</code>.</p>' })}
${prob('m6-p-unique', 'First character that does not repeat', `<p>Return the index of the first character that appears exactly once, or −1. Then return the most frequent character (the earliest one on a tie).</p>`, code`
public class Main {
    static int[] counts(String s) {
        int[] c = new int[128];                       // ASCII
        for (int i = 0; i < s.length(); i++) c[s.charAt(i)]++;
        return c;
    }
    static int firstUnique(String s) {
        int[] c = counts(s);
        for (int i = 0; i < s.length(); i++) if (c[s.charAt(i)] == 1) return i;
        return -1;
    }
    static char mostFrequent(String s) {
        int[] c = counts(s);
        char best = s.charAt(0);
        for (int i = 1; i < s.length(); i++) if (c[s.charAt(i)] > c[best]) best = s.charAt(i);
        return best;
    }
    public static void main(String[] args) {
        System.out.println(firstUnique("swiss") + " " + firstUnique("aabb") + " " + firstUnique("") + " " + firstUnique("z"));
        System.out.println(mostFrequent("programming") + " " + mostFrequent("abc"));
    }
}`, { num: 'P4', sub: 'two passes over the text', level: 'basic', explain: '<p>The first pass counts, the second walks the <b>string</b> (not the count array) so that “first” means first in the text. O(n) time and a fixed 128 slots. The naive version calls <code>indexOf</code> and <code>lastIndexOf</code> for each character: short, but O(n²).</p>' })}
${prob('m6-p-rle', 'Run-length compression and back', `<p><code>"aaabccdddd"</code> → <code>"a3b1c2d4"</code>. Return the original if the result is not shorter. Also write the reverse, which must handle counts of 10 or more.</p>`, code`
public class Main {
    static String encode(String s) {
        StringBuilder out = new StringBuilder();
        int i = 0;
        while (i < s.length()) {
            int j = i;
            while (j < s.length() && s.charAt(j) == s.charAt(i)) j++;   // end of the run
            out.append(s.charAt(i)).append(j - i);
            i = j;
        }
        return out.toString();
    }
    static String compress(String s) {
        String e = encode(s);
        return e.length() < s.length() ? e : s;
    }
    static String decode(String s) {
        StringBuilder out = new StringBuilder();
        int i = 0;
        while (i < s.length()) {
            char ch = s.charAt(i++);
            int n = 0;
            while (i < s.length() && Character.isDigit(s.charAt(i))) n = n * 10 + (s.charAt(i++) - '0');
            out.append(String.valueOf(ch).repeat(n));
        }
        return out.toString();
    }
    public static void main(String[] args) {
        System.out.println(compress("aaabccdddd") + " " + compress("abc") + " [" + compress("") + "]");
        String longRun = "x".repeat(12) + "y";
        System.out.println(encode(longRun) + " " + decode(encode(longRun)).equals(longRun));
    }
}`, { num: 'P5', sub: 'runs, digit parsing', level: 'medium', hint: '<p>Let i be the start of a run and move j to its end. The length is j − i, and the next run starts at j.</p>', explain: `<p>Jumping from run to run removes the usual bug of forgetting the last run after the loop. <code>append(j - i)</code> appends the number as text. In decode, <code>n * 10 + digit</code> reads numbers with several digits. This format only works if the original text has no digits.</p>` })}
${prob('m6-p-window', 'Longest substring without repeating characters', `<p>For <code>"abcabcbb"</code> the answer is 3 (“abc”). Return the substring itself, in O(n).</p>`, code`
import java.util.Arrays;

public class Main {
    static String longestUnique(String s) {
        int[] last = new int[128];                    // last index of each char
        Arrays.fill(last, -1);
        int left = 0, bestL = 0, bestLen = 0;
        for (int r = 0; r < s.length(); r++) {
            char ch = s.charAt(r);
            if (last[ch] >= left) left = last[ch] + 1; // repeat inside the window: jump past it
            last[ch] = r;
            if (r - left + 1 > bestLen) { bestLen = r - left + 1; bestL = left; }
        }
        return s.substring(bestL, bestL + bestLen);
    }
    public static void main(String[] args) {
        for (String t : new String[]{"abcabcbb", "bbbbb", "pwwkew", "abba", ""})
            System.out.println("[" + longestUnique(t) + "]");
    }
}`, { num: 'P6', sub: 'sliding window, LeetCode 3', level: 'medium', hint: '<p>Keep a window [left, r] with no repeats. When the new character is already inside, where must left move?</p>', explain: '<p>The test is <code>last[ch] &gt;= left</code>, not “seen before”: in “abba”, when the second a arrives, its earlier position 0 is already outside the window, and moving left back to 1 would be wrong. That is the case that breaks most first attempts. O(n) time, fixed space.</p>' })}
${prob('m6-p-palsub', 'Longest palindromic substring', `<p>For <code>"babad"</code> return <code>"bab"</code>; for <code>"cbbd"</code> return <code>"bb"</code>.</p>`, code`
public class Main {
    static int expand(String s, int l, int r) {       // length of the palindrome centred at l, r
        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }
        return r - l - 1;
    }
    static String longest(String s) {
        int start = 0, best = 0;
        for (int i = 0; i < s.length(); i++) {
            int len = Math.max(expand(s, i, i), expand(s, i, i + 1));   // odd and even centres
            if (len > best) { best = len; start = i - (len - 1) / 2; }
        }
        return s.substring(start, start + best);
    }
    public static void main(String[] args) {
        for (String t : new String[]{"babad", "cbbd", "a", "forgeeksskeegfor", ""})
            System.out.println("[" + longest(t) + "]");
    }
}`, { num: 'P7', sub: 'expand around the centre, LeetCode 5', level: 'medium', explain: '<p>A palindrome is defined by its centre, and there are 2n − 1 centres (on a character, or between two). Expanding from each is O(n²) time and O(1) space, compared with O(n³) for checking every substring. When the loop stops, l and r are one step <b>outside</b>, so the length is r − l − 1. Manacher’s algorithm does it in O(n); it is enough to know its name.</p>' })}
${prob('m6-p-atoi', 'Write parseInt yourself (atoi)', `<p>Skip leading spaces, read an optional sign, read digits, stop at the first non-digit. Clamp to the int range instead of overflowing. Return 0 when there are no digits. Do not use <code>long</code>.</p>`, code`
public class Main {
    static int atoi(String s) {
        int i = 0, n = s.length();
        while (i < n && s.charAt(i) == ' ') i++;
        int sign = 1;
        if (i < n && (s.charAt(i) == '+' || s.charAt(i) == '-')) sign = s.charAt(i++) == '-' ? -1 : 1;
        int num = 0;
        while (i < n && s.charAt(i) >= '0' && s.charAt(i) <= '9') {
            int d = s.charAt(i++) - '0';
            if (num > (Integer.MAX_VALUE - d) / 10)         // would num * 10 + d overflow?
                return sign == 1 ? Integer.MAX_VALUE : Integer.MIN_VALUE;
            num = num * 10 + d;
        }
        return sign * num;
    }
    public static void main(String[] args) {
        String[] tests = {"42", "   -042", "1337c0d3", "words 1", "+-12", "2147483647", "2147483648", "-2147483648", "-99999999999", ""};
        for (String t : tests) System.out.println("\"" + t + "\" -> " + atoi(t));
    }
}`, { num: 'P8', sub: 'parsing, overflow check, LeetCode 8', level: 'advanced', explain: '<p>Check for overflow <b>before</b> it happens: <code>num * 10 + d &gt; MAX</code> rearranges to <code>num &gt; (MAX − d) / 10</code>, which cannot overflow itself. −2147483648 also goes through the clamp branch, which happens to return the correct value. The two bugs interviewers look for are checking after the overflow and reading past the end of the string.</p>' })}
${prob('m6-p-bigadd', 'Add two huge numbers given as Strings', `<p>Add non-negative integers with hundreds of digits, without <code>BigInteger</code>.</p>`, code`
public class Main {
    static String add(String a, String b) {
        StringBuilder out = new StringBuilder();
        int i = a.length() - 1, j = b.length() - 1, carry = 0;
        while (i >= 0 || j >= 0 || carry > 0) {
            int sum = carry;
            if (i >= 0) sum += a.charAt(i--) - '0';
            if (j >= 0) sum += b.charAt(j--) - '0';
            out.append(sum % 10);
            carry = sum / 10;
        }
        return out.length() == 0 ? "0" : out.reverse().toString();
    }
    public static void main(String[] args) {
        System.out.println(add("999", "1") + " " + add("0", "0") + " " + add("12", "9988"));
        System.out.println(add("9".repeat(30), "1"));
        System.out.println(add("9".repeat(30), "1").equals(new java.math.BigInteger("9".repeat(30)).add(java.math.BigInteger.ONE).toString()));
    }
}`, { num: 'P9', sub: 'digit arithmetic, append then reverse', level: 'medium', explain: `<p>Appending digits from right to left and reversing once at the end is O(n); <code>insert(0, digit)</code> would shift the text every time, O(n²). Putting <code>carry &gt; 0</code> in the loop condition handles the final carry without extra code. <code>append(sum % 10)</code> is right because the expression is an int; <code>'0' + sum % 10</code> would also be an int and would append its character code.</p>` })}
${prob('m6-p-prefix', 'Longest common prefix, rotation check, and indexOf by hand', `<p>Three quick ones: the longest prefix shared by all words; whether one string is a rotation of another; and your own <code>indexOf(text, pattern)</code>.</p>`, code`
public class Main {
    static String commonPrefix(String[] words) {
        if (words.length == 0) return "";
        for (int i = 0; i < words[0].length(); i++) {
            char ch = words[0].charAt(i);
            for (String w : words)
                if (i == w.length() || w.charAt(i) != ch) return words[0].substring(0, i);
        }
        return words[0];
    }
    static boolean isRotation(String a, String b) {
        return a.length() == b.length() && (a + a).contains(b);
    }
    static int indexOf(String text, String p) {
        for (int i = 0; i + p.length() <= text.length(); i++) {
            int k = 0;
            while (k < p.length() && text.charAt(i + k) == p.charAt(k)) k++;
            if (k == p.length()) return i;
        }
        return -1;
    }
    public static void main(String[] args) {
        System.out.println("[" + commonPrefix(new String[]{"flower", "flow", "flight"}) + "] ["
            + commonPrefix(new String[]{"dog", "car"}) + "] [" + commonPrefix(new String[]{"ab", "ab"}) + "]");
        System.out.println(isRotation("waterbottle", "erbottlewat") + " " + isRotation("abc", "acb") + " " + isRotation("ab", "abab"));
        System.out.println(indexOf("aaab", "aab") + " " + indexOf("abc", "d") + " " + indexOf("abc", "") + " " + indexOf("a", "abc"));
    }
}`, { num: 'P10', sub: 'three classics', level: 'medium', explain: '<p>Prefix: compare column by column and stop at the first mismatch or the end of the shortest word (check the length <b>before</b> <code>charAt</code>). Rotation: every rotation of a appears inside a + a, and the length check prevents false matches: without it, “ab” would count as a rotation of “abab”. indexOf: the loop bound <code>i + p.length() &lt;= text.length()</code> covers a pattern longer than the text and an empty pattern. This is O(n·m) in the worst case; KMP does it in O(n + m) and is the follow-up to name.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Explain in one minute why String is immutable, and how the class enforces it.</li>
<li>Draw the pool for <code>"Java"</code>, <code>new String("Java")</code> and <code>intern()</code>, and count the objects.</li>
<li>Say which <code>+</code> expressions are folded by the compiler, including the <code>final</code> variable case.</li>
<li>Explain why <code>==</code> on strings can pass your tests and still be a bug.</li>
<li>Explain why <code>+=</code> in a loop is O(n²), and why one <code>+</code> expression is fine.</li>
<li>Compare String, StringBuilder and StringBuffer, and explain what goes wrong with a StringBuilder in two threads.</li>
<li>Avoid the regex traps in <code>split</code> and <code>replaceAll</code>, and the dropped trailing empties.</li>
<li>Predict <code>new StringBuilder('A')</code>, <code>null + "x"</code> and <code>"x: " + a == b</code>.</li>
<li>Say what <code>length()</code> counts, and why an emoji counts as 2.</li>
<li>Write P1–P10 from an empty file.</li></ul>
<p>Now go to the <a href="#/mastery">roadmap</a> and tick the four String traps you can answer out loud.</p>
${J.doneButton('jm-06')}`
      }
    ]
  });
})();

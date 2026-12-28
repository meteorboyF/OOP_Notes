// Java Mastery · Module 23: java.io and serialization.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm23a = { q: '<p>Why does <code>InputStream.read()</code> return an <code>int</code> and not a <code>byte</code>?</p>', opts: ['int is faster', 'it needs 256 byte values <b>plus</b> −1 for “end”', 'it reads four bytes', 'for old C programs'], ans: 1, why: '<p>The values 0 to 255 are data and −1 means the end. If you cast to <code>byte</code> before testing, the real byte 255 becomes −1 and your loop stops too early.</p>' };
  Qz.jm23b = { q: '<p>A Serializable class has a <code>transient</code> field <code>int age = 5</code>. What is its value after deserialization?</p>', opts: ['5', '0', 'the value it had when written', 'an exception is thrown'], ans: 1, why: '<p>Transient fields are not written. And the class’s constructor and field initialisers do <b>not</b> run when it is read back, so the field has the default value 0.</p>' };
  Qz.jm23c = { q: '<p>You are copying a photo. Which classes do you use?</p>', opts: ['FileReader and FileWriter', 'FileInputStream and FileOutputStream', 'Scanner and PrintWriter', 'any of these'], ans: 1, why: '<p>Readers and writers <b>decode</b> bytes into characters. Bytes that are not valid text get replaced, and the picture is destroyed. Binary data needs byte streams (or <code>Files.copy</code>).</p>' };

  page('jm-23', {
    title: 'Module 23 · Java I/O and serialization',
    intro: `<p>Java I/O looks confusing because there are so many classes. In fact there are two families (bytes and characters) and one idea: <b>wrap</b> a simple stream in others that add features.</p>
${note('By the end you can explain', `<ul><li>byte streams vs character streams, and the bridge between them</li><li>why buffering matters, with numbers</li><li>character encodings, and how text gets broken</li><li>Scanner vs BufferedReader, and the <code>nextInt</code> trap</li><li>serialization: transient, serialVersionUID, constructors, security</li></ul>`)}`,
    sections: [
      {
        id: 'families', title: 'Two families, one design',
        html: `<div class="table-wrap"><table><tr><th></th><th>Bytes (pictures, zip, anything)</th><th>Characters (text)</th></tr>
<tr><td>Base types</td><td><code>InputStream</code>, <code>OutputStream</code></td><td><code>Reader</code>, <code>Writer</code></td></tr>
<tr><td>File</td><td><code>FileInputStream</code>, <code>FileOutputStream</code></td><td><code>FileReader</code>, <code>FileWriter</code></td></tr>
<tr><td>Memory</td><td><code>ByteArrayInputStream</code>…</td><td><code>StringReader</code>, <code>StringWriter</code></td></tr>
<tr><td>Buffered</td><td><code>BufferedInputStream</code>…</td><td><code>BufferedReader</code> (<code>readLine</code>), <code>BufferedWriter</code></td></tr>
<tr><td>Bridge</td><td colspan="2"><code>InputStreamReader</code>, <code>OutputStreamWriter</code>: bytes ↔ characters with a <b>charset</b></td></tr>
<tr><td>Extras</td><td><code>DataInputStream</code>, <code>ObjectInputStream</code>, <code>GZIPInputStream</code></td><td><code>PrintWriter</code> (<code>printf</code>)</td></tr></table></div>
<p>Wrapping one stream in another is the <b>Decorator pattern</b>: each layer has the same type and adds one ability.</p>
<div data-widget="quiz" data-id="jm23c"></div>
${run('m23-layers', code`
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.zip.*;

public class Main {
    public static void main(String[] args) throws IOException {
        File f = File.createTempFile("demo", ".gz");
        try (Writer w = new BufferedWriter(new OutputStreamWriter(          // characters -> bytes -> zipped -> file
                new GZIPOutputStream(new FileOutputStream(f)), StandardCharsets.UTF_8))) {
            for (int i = 0; i < 1000; i++) w.write("hello hello hello\n");
        }                                                                    // closing the outermost closes all
        System.out.println("18000 characters, file under 500 bytes: " + (f.length() < 500));
        int lines = 0;
        try (BufferedReader r = new BufferedReader(new InputStreamReader(
                new GZIPInputStream(new FileInputStream(f)), StandardCharsets.UTF_8))) {
            for (String line; (line = r.readLine()) != null; ) lines++;      // null means the end
        }
        System.out.println(lines + " lines read, deleted: " + f.delete());
    }
}`)}
<div data-widget="quiz" data-id="jm23a"></div>`
      },
      {
        id: 'buffer', title: 'Why buffering matters',
        html: `${run('m23-buffer', code`
import java.io.*;

public class Main {
    static class Counting extends FilterInputStream {
        int calls;
        Counting(InputStream in) { super(in); }
        @Override public int read() throws IOException { calls++; return super.read(); }
        @Override public int read(byte[] b, int off, int len) throws IOException { calls++; return super.read(b, off, len); }
    }
    public static void main(String[] args) throws IOException {
        byte[] data = new byte[100_000];
        Counting raw = new Counting(new ByteArrayInputStream(data));
        while (raw.read() != -1) { }
        System.out.println("byte by byte:     " + raw.calls + " calls to the source");
        Counting under = new Counting(new ByteArrayInputStream(data));
        InputStream buf = new BufferedInputStream(under);
        while (buf.read() != -1) { }
        System.out.println("buffered:         " + under.calls);
        Counting own = new Counting(new ByteArrayInputStream(data));
        byte[] block = new byte[4096];
        long total = 0;
        for (int n; (n = own.read(block)) != -1; ) total += n;      // use n, not block.length!
        System.out.println("own 4 KB block:   " + own.calls + ", " + total + " bytes");
    }
}`, { note: '<p>For a file, every call to the source is a system call. Buffering turns 100,000 of them into a dozen.</p>' })}
${trap('Two mistakes with buffers', `<p><b>1. Ignoring the count.</b> <code>read(block)</code> may fill only part of the array. Write <code>out.write(block, 0, n)</code>, not <code>out.write(block)</code>, or the copy ends with old bytes.</p><p><b>2. Forgetting to close or flush.</b> Data still in the buffer never reaches the file. Use try-with-resources.</p>`)}`
      },
      {
        id: 'charset', title: 'Character encodings',
        html: `<p>A file contains bytes, never characters. A <b>charset</b> translates. UTF-8 uses 1 byte for English letters, 2 for é, 3 for Bangla, 4 for emoji.</p>
${run('m23-charset', code`
import java.nio.charset.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        String[] samples = {"A", "\u00e9", "\u09ac", "\uD83D\uDE00"};             // A, e with accent, a Bangla letter, an emoji
        for (String s : samples)
            System.out.println("chars " + s.length() + ", UTF-8 bytes " + s.getBytes(StandardCharsets.UTF_8).length
                + ", UTF-16 bytes " + s.getBytes(StandardCharsets.UTF_16BE).length);
        byte[] utf8 = "caf\u00e9".getBytes(StandardCharsets.UTF_8);
        String wrong = new String(utf8, StandardCharsets.ISO_8859_1);             // read with the wrong charset
        System.out.println("4 letters became " + wrong.length());
        System.out.println("repaired: " + new String(wrong.getBytes(StandardCharsets.ISO_8859_1), StandardCharsets.UTF_8).equals("caf\u00e9"));
        byte[] lost = "\u09ac".getBytes(StandardCharsets.US_ASCII);               // cannot be represented
        System.out.println("in ASCII it becomes: " + (char) lost[0]);
    }
}`, { note: '<p>If you see “Ã©” where “é” should be, UTF-8 bytes were read as Latin-1. Text replaced by “?” is lost for good. Since Java 18 the default charset is UTF-8 everywhere; before that it depended on the operating system. Name the charset anyway when you read files from others.</p>' })}`
      },
      {
        id: 'input', title: 'Scanner vs BufferedReader',
        html: `<div class="table-wrap"><table><tr><th></th><th>Scanner</th><th>BufferedReader</th></tr><tr><td>Reads</td><td>tokens: <code>nextInt</code>, <code>next</code>, <code>nextLine</code></td><td>lines, characters</td></tr><tr><td>Speed</td><td>slow (regular expressions)</td><td>fast</td></tr><tr><td>Buffer</td><td>1 KB, grows</td><td>8 KB</td></tr><tr><td>Exceptions</td><td>hides IOException</td><td>throws IOException</td></tr><tr><td>Use</td><td>small console programs</td><td>large input, contests</td></tr></table></div>
${predict('m23-scanner', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int age = in.nextInt();
        String name = in.nextLine();
        System.out.println(age + " [" + name + "]");
        System.out.println("[" + in.nextLine() + "]");
        while (!in.hasNextInt()) System.out.println("skip " + in.next());
        System.out.println(in.nextInt());
    }
}`, '<p>Input: <code>20⏎Rafi⏎abc 7⏎</code>. <code>nextInt</code> stops right after 20 and leaves the line end. The next <code>nextLine</code> reads that empty rest. Fix: an extra <code>nextLine()</code>, or always read whole lines and use <code>Integer.parseInt(line.strip())</code>.</p>', { stdin: '20\nRafi\nabc 7\n' })}
${run('m23-fast', code`
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(in.readLine().strip());
        StringTokenizer st = new StringTokenizer(in.readLine());
        long sum = 0;
        for (int i = 0; i < n; i++) sum += Long.parseLong(st.nextToken());
        PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        out.println(sum);                    // collected in a buffer: one write at the end
        out.flush();
    }
}`, { stdin: '5\n1 2 3 4 5\n', note: '<p>The standard pattern for programming contests: a fast reader, and one buffered output.</p>' })}
${tip('Do not close System.in', `<p>Closing a Scanner on <code>System.in</code> closes System.in for the whole program. A second Scanner then throws NoSuchElementException. Create one Scanner, and pass it around.</p>`)}`
      },
      {
        id: 'serial', title: 'Serialization',
        html: `<p>Serialization turns an object, and everything it refers to, into bytes. The class must implement <code>Serializable</code>, an empty <b>marker interface</b>.</p>
<div data-widget="quiz" data-id="jm23b"></div>
${run('m23-serial', code`
import java.io.*;
import java.util.*;

class Person {
    String country = "?";
    Person() { country = "BD"; System.out.println("  Person constructor"); }        // not Serializable
}
class Student extends Person implements Serializable {
    private static final long serialVersionUID = 1L;
    static int created = 0;
    final String name; transient String password; transient int cache = 5; List<String> courses = new ArrayList<>();
    Student(String n, String p) { name = n; password = p; created++; System.out.println("  Student constructor"); }
}
public class Main {
    static byte[] write(Object o) throws IOException {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        try (ObjectOutputStream out = new ObjectOutputStream(b)) { out.writeObject(o); }
        return b.toByteArray();
    }
    static Object read(byte[] b) throws IOException, ClassNotFoundException {
        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(b))) { return in.readObject(); }
    }
    public static void main(String[] args) throws Exception {
        Student s = new Student("Rafi", "secret");
        s.courses.add("OOP"); s.country = "JP";
        byte[] bytes = write(s);
        System.out.println("reading:");
        Student t = (Student) read(bytes);
        System.out.println(t.name + " " + t.password + " " + t.cache + " " + t.courses + " " + t.country + " same object: " + (s == t));
        try { write(List.of(new Object())); }
        catch (NotSerializableException e) { System.out.println("NotSerializable: " + e.getMessage()); }
    }
}`, { note: '<p>The Student constructor does <b>not</b> run when reading. The constructor of the nearest superclass that is <b>not</b> Serializable does (it must have one without arguments), so <code>country</code> is “BD” again. Static fields belong to the class and are never written.</p>' })}
<ul><li><b>serialVersionUID</b> is a version number. If you do not write one, it is computed from the class, so almost any change makes old data unreadable: <b>InvalidClassException</b>. Declare it. With the same number, new fields simply get default values.</li>
<li><b>readResolve()</b> can replace the object that was read. Singletons need it; enums are safe by themselves.</li>
<li><b>writeObject / readObject</b> (private methods) customise the format. <b>Externalizable</b> gives full control and calls the public no-argument constructor.</li>
<li><b>Records</b> are read through their constructor, so their checks run.</li></ul>
${predict('m23-shared', code`
import java.io.*;

public class Main {
    static class Box implements Serializable { int v; Box(int v) { this.v = v; } }
    static class Once implements Serializable {
        static final Once INSTANCE = new Once();
    }
    public static void main(String[] args) throws Exception {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        Box box = new Box(1);
        try (ObjectOutputStream out = new ObjectOutputStream(b)) {
            out.writeObject(box);
            box.v = 2;
            out.writeObject(box);
            out.reset();
            out.writeObject(box);
            out.writeObject(Once.INSTANCE);
        }
        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(b.toByteArray()))) {
            Box x = (Box) in.readObject(), y = (Box) in.readObject(), z = (Box) in.readObject();
            System.out.println(x.v + " " + y.v + " " + z.v + " " + (x == y) + " " + (x == z));
            System.out.println(in.readObject() == Once.INSTANCE);
        }
    }
}`, '<p>The stream remembers objects it has written. The second time it writes only “the same object as before”, so the new value 2 is <b>not</b> stored. That keeps shared references and cycles correct, but surprises people who reuse an object. <code>reset()</code> makes it forget. And the “singleton” now has two instances.</p>')}
${trap('Security: never deserialize data you do not trust', `<p>Reading a serialized object can run code from any class on the class path. Attackers combine existing classes into “gadget chains” and take over servers; this has been one of the worst families of Java security holes. For data exchange use JSON or Protocol Buffers. If you must read objects, set an <code>ObjectInputFilter</code> that allows only the classes you expect.</p>`)}`
      },
      {
        id: 'drills', title: '🎯 Drills: predict the output', html: `<p>Write the output on paper first. Then open the answer.</p>
${predict('m23-d1', code`
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        out.write(65); out.write(321); out.write(-1);
        byte[] b = out.toByteArray();
        System.out.println(b.length + " " + b[0] + " " + b[1] + " " + b[2]);
        InputStream in = new ByteArrayInputStream(b);
        in.skip(2);
        System.out.println(in.read() + " " + in.read() + " " + in.read());
        System.out.println((byte) 200 + " " + ((byte) 200 & 0xFF));
    }
}`, '<p><code>write(int)</code> writes only the lowest 8 bits: 321 is 256 + 65. The byte −1 comes back as 255, so it is not confused with the end (−1). <code>&amp; 0xFF</code> turns a signed byte into 0 to 255.</p>')}
${predict('m23-d2', code`
import java.io.*;

public class Main {
    static class Loud extends FilterWriter {
        final String n;
        Loud(String n, Writer w) { super(w); this.n = n; }
        @Override public void close() throws IOException { System.out.println("close " + n); super.close(); }
    }
    public static void main(String[] args) throws IOException {
        StringWriter target = new StringWriter();
        BufferedWriter w = new BufferedWriter(new Loud("inner", target));
        w.write("data");
        System.out.println("[" + target + "]");
        w.flush();
        System.out.println("[" + target + "]");
        w.close();
        try { w.write("more"); } catch (IOException e) { System.out.println(e.getMessage()); }
        BufferedReader r = new BufferedReader(new StringReader("a\r\n\nb"));
        System.out.println("[" + r.readLine() + "][" + r.readLine() + "][" + r.readLine() + "][" + r.readLine() + "]");
    }
}`, '<p>Before the flush, the text is only in the buffer. Closing the outer writer closes the inner one. <code>readLine</code> removes the line end, whatever its kind. An empty line is an empty string; only the end of the input is null.</p>')}
${predict('m23-d3', code`
import java.io.*;

public class Main {
    record Age(int v) implements Serializable { Age { System.out.println("check " + v); } }
    enum Color { RED }
    static Object copy(Object o) throws Exception {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        new ObjectOutputStream(b).writeObject(o);
        return new ObjectInputStream(new ByteArrayInputStream(b.toByteArray())).readObject();
    }
    public static void main(String[] args) throws Exception {
        Age a = new Age(5);
        Object c = copy(a);
        System.out.println(c.equals(a) + " " + (c == a));
        System.out.println(copy(Color.RED) == Color.RED);
        System.out.println(((int[]) copy(new int[]{1, 2})).length + " " + copy("x").equals("x"));
    }
}`, '<p>For records the constructor runs again when reading, so invalid data is refused. Enum constants are written by name and stay unique. Arrays and strings are serializable.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('InputStream vs Reader?', `<p>InputStream delivers bytes, Reader delivers characters decoded with a charset. Binary data → streams. Text → readers. <code>InputStreamReader</code> connects them.</p>`)}
${iq('Why use BufferedReader?', `<p>It reads big blocks into memory, so there are far fewer system calls, and it adds <code>readLine()</code>.</p>`)}
${iq('What is serialization? What does transient do?', `<p>Converting an object graph into bytes and back. transient excludes a field: passwords, caches, or things that cannot be written such as threads and connections. After reading, it has its default value.</p>`, ['Is a static field serialized? (No.)', 'What if a field’s class is not Serializable? (NotSerializableException, at run time.)', 'transient final? (Then you cannot restore it normally; avoid.)'])}
${iq('What is serialVersionUID?', `<p>A version number that is compared when reading. Different → InvalidClassException. Declare it yourself, so compatible changes do not break old data.</p>`)}
${iq('Are constructors called during deserialization?', `<p>Not those of Serializable classes. The no-argument constructor of the first non-serializable superclass runs. Records are the exception: their canonical constructor is called.</p>`)}
${iq('Serializable vs Externalizable?', `<p>Serializable is automatic and a marker. Externalizable has <code>writeExternal</code> and <code>readExternal</code>: you write everything yourself, and a public no-argument constructor is required.</p>`)}
${iq('Which design pattern does java.io use?', `<p>Decorator: <code>new BufferedReader(new InputStreamReader(new FileInputStream(f)))</code>. InputStreamReader itself is an Adapter from bytes to characters.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m23-p-csv', 'Grade report from a CSV file', `<p>Read lines <code>name,mark</code>, skip bad lines but report them with their number, and write a sorted report to a second file.</p>`, code`
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;

public class Main {
    record Row(String name, double mark) { }
    static List<Row> read(BufferedReader in, List<String> errors) throws IOException {
        List<Row> rows = new ArrayList<>();
        int no = 0;
        for (String line; (line = in.readLine()) != null; ) {
            no++;
            if (line.isBlank()) continue;
            String[] p = line.split(",", -1);                  // -1 keeps empty fields at the end
            try {
                if (p.length != 2 || p[0].isBlank()) throw new IllegalArgumentException("need name,mark");
                rows.add(new Row(p[0].strip(), Double.parseDouble(p[1].strip())));
            } catch (IllegalArgumentException e) { errors.add("line " + no + ": " + line); }
        }
        return rows;
    }
    public static void main(String[] args) throws IOException {
        File in = File.createTempFile("marks", ".csv"), out = File.createTempFile("report", ".txt");
        try (Writer w = new FileWriter(in, StandardCharsets.UTF_8)) { w.write("Rafi, 81.5\nMitu,92\n\nbroken\nAbir,abc\nTania,67\n"); }
        List<String> errors = new ArrayList<>();
        List<Row> rows;
        try (BufferedReader r = new BufferedReader(new FileReader(in, StandardCharsets.UTF_8))) { rows = read(r, errors); }
        rows.sort(Comparator.comparingDouble(Row::mark).reversed());
        try (PrintWriter w = new PrintWriter(out, StandardCharsets.UTF_8)) {
            for (Row x : rows) w.printf(Locale.ROOT, "%-6s %5.1f%n", x.name(), x.mark());
            if (w.checkError()) throw new IOException("could not write");      // PrintWriter hides errors!
        }
        try (BufferedReader r = new BufferedReader(new FileReader(out, StandardCharsets.UTF_8))) { r.lines().forEach(System.out::println); }
        System.out.println(errors);
        in.delete(); out.delete();
    }
}`, { num: 'P1', sub: 'robust text processing', level: 'medium', explain: '<p>NumberFormatException is an IllegalArgumentException, so one catch covers both cases. <code>read</code> takes a BufferedReader, not a file: you can test it with a StringReader. Real CSV files with quotes need a library.</p>' })}
${prob('m23-p-copy', 'Copy a file and compute a checksum in one pass', `<p>Copy bytes in blocks and return the SHA-256 of the data. Check that copy and original match.</p>`, code`
import java.io.*;
import java.security.*;
import java.util.*;

public class Main {
    static String copy(InputStream in, OutputStream out) throws IOException {
        MessageDigest md;
        try { md = MessageDigest.getInstance("SHA-256"); }
        catch (NoSuchAlgorithmException e) { throw new IllegalStateException(e); }
        byte[] block = new byte[8192];
        for (int n; (n = in.read(block)) != -1; ) { out.write(block, 0, n); md.update(block, 0, n); }
        return HexFormat.of().formatHex(md.digest());
    }
    public static void main(String[] args) throws IOException {
        File a = File.createTempFile("copy-a", ".bin"), b = File.createTempFile("copy-b", ".bin");
        byte[] data = new byte[20_001];
        new Random(1).nextBytes(data);                                     // contains every byte value, also 255
        try (OutputStream o = new FileOutputStream(a)) { o.write(data); }
        String h1, h2;
        try (InputStream in = new FileInputStream(a); OutputStream out = new FileOutputStream(b)) { h1 = copy(in, out); }
        try (InputStream in = new FileInputStream(b)) { h2 = copy(in, OutputStream.nullOutputStream()); }
        System.out.println(b.length() + " bytes, equal: " + h1.equals(h2) + ", hash length " + h1.length());
        System.out.println(copy(new ByteArrayInputStream("abc".getBytes()), OutputStream.nullOutputStream()).substring(0, 16));
        a.delete(); b.delete();
    }
}`, { num: 'P2', sub: 'block copy done right', level: 'medium', explain: '<p>The last block is only partly filled, so both calls must use <code>n</code>. The memory use is 8 KB whatever the size of the file.</p>' })}
${prob('m23-p-deep', 'Deep copy through serialization', `<p>Write a generic <code>deepCopy</code> for Serializable objects. Show that a cyclic structure survives, then name the disadvantages.</p>`, code`
import java.io.*;
import java.util.*;

public class Main {
    static class Node implements Serializable {
        private static final long serialVersionUID = 1L;
        String name; List<Node> friends = new ArrayList<>();
        Node(String n) { name = n; }
    }
    @SuppressWarnings("unchecked")
    static <T extends Serializable> T deepCopy(T o) {
        try {
            ByteArrayOutputStream b = new ByteArrayOutputStream();
            try (ObjectOutputStream out = new ObjectOutputStream(b)) { out.writeObject(o); }
            try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(b.toByteArray()))) { return (T) in.readObject(); }
        } catch (IOException | ClassNotFoundException e) { throw new IllegalStateException("cannot copy " + o.getClass(), e); }
    }
    public static void main(String[] args) {
        Node a = new Node("a"), b = new Node("b");
        a.friends.add(b); b.friends.add(a);
        Node copy = deepCopy(a);
        Node copyOfB = copy.friends.get(0);
        copyOfB.name = "changed";
        System.out.println(b.name + " " + (copy != a) + " cycle kept: " + (copyOfB.friends.get(0) == copy));
    }
}`, { num: 'P3', sub: 'object graphs', level: 'medium', explain: '<p>A recursive copy without a “seen” map would run forever on this cycle; the object stream has one built in. Disadvantages: slow, every class must be Serializable, transient fields are lost, and constructors are skipped. In normal code, prefer copy constructors.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Choose between stream and reader, and explain why.</li>
<li>Write a correct block copy from memory.</li>
<li>Explain what “Ã©” in a text tells you.</li>
<li>Explain and fix the <code>nextInt</code> / <code>nextLine</code> trap.</li>
<li>Say what happens to transient, static and superclass fields.</li>
<li>Explain serialVersionUID, and why untrusted data is dangerous.</li></ul>
${J.doneButton('jm-23')}`
      }
    ]
  });
})();

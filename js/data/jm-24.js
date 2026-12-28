// Java Mastery · Module 24: NIO and modern file operations.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm24a = { q: '<p>How do you process a 50 GB log file with 1 GB of memory?</p>', opts: ['<code>Files.readAllLines(p)</code>', '<code>Files.readString(p)</code>', '<code>try (Stream&lt;String&gt; s = Files.lines(p)) { … }</code>', 'it is impossible'], ans: 2, why: '<p><code>Files.lines</code> is lazy: it holds only a small buffer. The other two load everything. (<code>readString</code> could not even hold it: an array has at most about 2 billion elements.)</p>' };
  Qz.jm24b = { q: '<p>You wrote 5 bytes into a ByteBuffer and now want to read them. What must you call first?</p>', opts: ['<code>clear()</code>', '<code>flip()</code>', '<code>rewind()</code>', 'nothing'], ans: 1, why: '<p><code>flip()</code> sets the limit to the current position and the position to 0: “read what I have just written”. Without it you would read from position 5 onwards: the empty rest.</p>' };

  page('jm-24', {
    title: 'Module 24 · NIO and modern file operations',
    intro: `<p>For files, forget <code>java.io.File</code>. The <code>java.nio.file</code> package (Java 7+) is shorter, gives real error messages, and can do much more. The second half covers channels and buffers, the base of fast servers.</p>
${note('By the end you can explain', `<ul><li>Path and the Files methods you need every week</li><li>why <code>Files.lines</code> and <code>Files.walk</code> must be closed</li><li>how to replace a file safely</li><li>walking, copying and deleting directory trees</li><li>channels, buffers and <code>flip()</code></li><li>blocking vs non-blocking I/O, WatchService</li></ul>`)}`,
    sections: [
      {
        id: 'path', title: 'Path',
        html: `<p>A <b>Path</b> is only a name. Creating one does not touch the disk, and the file does not have to exist.</p>
${run('m24-path', code`
import java.nio.file.*;

public class Main {
    public static void main(String[] args) {
        Path p = Path.of("/home/rafi", "docs", "..", "notes", "java.txt");
        System.out.println(p + "\n" + p.normalize());
        System.out.println(p.getFileName() + " " + p.getParent().getFileName() + " " + p.getNameCount() + " " + p.isAbsolute());
        Path dir = Path.of("/home/rafi/notes");
        System.out.println(dir.resolve("a/b.txt") + "   " + dir.resolve("/etc/hosts") + "   " + dir.resolveSibling("music"));
        System.out.println(dir.relativize(Path.of("/home/rafi/pics/1.png")));
        System.out.println(dir.startsWith("/home/ra") + " " + dir.startsWith("/home"));          // whole names, not text
        String name = p.getFileName().toString();
        System.out.println(name.substring(name.lastIndexOf('.') + 1));
        Path base = Path.of("/srv/uploads"), evil = base.resolve("../../etc/passwd").normalize();
        System.out.println("inside the upload folder: " + evil.startsWith(base));
    }
}`, { note: '<p>Resolving an absolute path returns that path: a user who may choose the name could reach any file. The last lines show the defence against this <b>path traversal</b> attack: resolve, normalise, then check <code>startsWith</code>.</p>' })}`
      },
      {
        id: 'files', title: 'Files: the everyday methods',
        html: `${run('m24-files', code`
import java.io.*;
import java.nio.file.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) throws IOException {
        Path dir = Files.createTempDirectory("demo"), f = dir.resolve("a.txt");
        Files.writeString(f, "one\ntwo\n");
        Files.write(f, List.of("three", "four"), StandardOpenOption.APPEND);
        System.out.println(Files.readAllLines(f) + " " + Files.size(f) + " bytes, exists " + Files.exists(f));
        try (Stream<String> lines = Files.lines(f)) {                    // lazy, and must be closed
            System.out.println(lines.filter(s -> s.contains("o")).map(String::toUpperCase).collect(Collectors.joining(" ")));
        }
        Files.copy(f, dir.resolve("b.txt"));
        try { Files.copy(f, dir.resolve("b.txt")); }
        catch (FileAlreadyExistsException e) { System.out.println("exists already"); }
        Files.move(f, dir.resolve("c.txt"), StandardCopyOption.REPLACE_EXISTING);
        Files.createDirectories(dir.resolve("x/y/z"));                   // with parents, no error if present
        try (Stream<Path> s = Files.list(dir)) { System.out.println(s.map(p -> p.getFileName().toString()).sorted().toList()); }
        try { Files.delete(dir); } catch (DirectoryNotEmptyException e) { System.out.println("folder not empty"); }
        try { Files.readString(dir.resolve("nope")); } catch (NoSuchFileException e) { System.out.println("no such file"); }
        System.out.println("old API just says: " + new File("/nope/nope").delete());

        try (Stream<Path> s = Files.walk(dir)) {                         // children first, then the folder
            for (Path p : s.sorted(Comparator.reverseOrder()).toList()) Files.delete(p);
        }
        System.out.println("gone: " + Files.notExists(dir));
    }
}`)}
<div data-widget="quiz" data-id="jm24a"></div>
${trap('Unclosed streams', `<p><code>Files.lines</code>, <code>list</code>, <code>walk</code> and <code>find</code> keep a file or folder open. If you do not close them, a long-running program fails one day with “Too many open files”. They are the exception to the rule that streams need no closing.</p>`)}
${tip('Replace a file safely', `<p>If the program crashes while overwriting a file, you lose old <b>and</b> new content. Write to a temporary file in the <b>same folder</b>, then move it over the old one with <code>ATOMIC_MOVE</code>. Readers see either the old file or the new one, never a half. See P1.</p>`)}
<div class="table-wrap"><table><tr><th><code>java.io.File</code></th><th><code>Path</code> + <code>Files</code></th></tr><tr><td>returns false on failure</td><td>throws an exception that says why</td></tr><tr><td>no symbolic links, few attributes</td><td>links, permissions, owners, times</td></tr><tr><td><code>list()</code> loads everything</td><td>lazy streams</td></tr><tr><td>only the default file system</td><td>others too, such as inside a ZIP</td></tr></table></div>
<p><code>file.toPath()</code> and <code>path.toFile()</code> convert between them.</p>`
      },
      {
        id: 'walk', title: 'Walking a tree, watching a folder',
        html: `${run('m24-walk', code`
import java.io.IOException;
import java.nio.file.*;
import java.nio.file.attribute.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) throws IOException {
        Path root = Files.createTempDirectory("proj");
        for (String s : new String[]{"src/Main.java", "src/util/Text.java", "build/Main.class", "readme.md"}) {
            Files.createDirectories(root.resolve(s).getParent());
            Files.writeString(root.resolve(s), s);
        }
        PathMatcher java = FileSystems.getDefault().getPathMatcher("glob:**/*.java");
        try (Stream<Path> s = Files.walk(root)) {
            System.out.println(s.filter(java::matches).map(p -> root.relativize(p).toString()).sorted().toList());
        }
        Files.walkFileTree(root, new SimpleFileVisitor<>() {              // more control: skip, and act after a folder
            @Override public FileVisitResult preVisitDirectory(Path d, BasicFileAttributes a) {
                return d.endsWith("build") ? FileVisitResult.SKIP_SUBTREE : FileVisitResult.CONTINUE;
            }
            @Override public FileVisitResult visitFile(Path f, BasicFileAttributes a) throws IOException {
                Files.delete(f); return FileVisitResult.CONTINUE;
            }
            @Override public FileVisitResult postVisitDirectory(Path d, IOException e) throws IOException {
                if (!d.equals(root)) Files.delete(d);
                return FileVisitResult.CONTINUE;
            }
        });
        try (Stream<Path> s = Files.walk(root)) { System.out.println(s.map(p -> root.relativize(p).toString()).filter(p -> !p.isEmpty()).sorted().toList()); }
        Files.delete(root.resolve("build/Main.class")); Files.delete(root.resolve("build")); Files.delete(root);
    }
}`)}
${run('m24-watch', code`
import java.nio.file.*;
import java.util.concurrent.TimeUnit;

public class Main {
    public static void main(String[] args) throws Exception {
        Path dir = Files.createTempDirectory("watch");
        try (WatchService ws = dir.getFileSystem().newWatchService()) {
            dir.register(ws, StandardWatchEventKinds.ENTRY_CREATE);
            Files.createFile(dir.resolve("new.txt"));
            WatchKey key = ws.poll(20, TimeUnit.SECONDS);                 // take() would wait forever
            for (WatchEvent<?> e : key.pollEvents()) System.out.println(e.kind() + " " + e.context());
            System.out.println("still valid: " + key.reset());            // without reset: no more events
        }
        Files.delete(dir.resolve("new.txt")); Files.delete(dir);
    }
}`, { note: '<p>Watches one folder, not its subfolders. An event may come more than once, or before the file is completely written.</p>' })}`
      },
      {
        id: 'buffers', title: 'Channels and buffers',
        html: `<p>A <b>channel</b> is a connection to a file or socket, for reading and writing. Data always passes through a <b>buffer</b>: an array with a <b>position</b> (next element), a <b>limit</b> (where to stop) and a <b>capacity</b>.</p>
<pre class="out diagram">after put "Hello"   H e l l o . . .    position 5   limit 8
flip()              H e l l o . . .    position 0   limit 5    ready to read
after 2 gets        H e l l o . . .    position 2   limit 5
compact()           l l o l o . . .    position 3   limit 8    rest kept, ready to write
clear()                                position 0   limit 8    ready to write (nothing erased)</pre>
<div data-widget="quiz" data-id="jm24b"></div>
${run('m24-buffer', code`
import java.nio.*;

public class Main {
    static void show(String what, ByteBuffer b) { System.out.printf("%-10s position %d, limit %d, remaining %d%n", what, b.position(), b.limit(), b.remaining()); }
    public static void main(String[] args) {
        ByteBuffer b = ByteBuffer.allocate(8);
        b.put("Hello".getBytes()); show("put 5", b);
        b.flip();                  show("flip", b);
        System.out.println((char) b.get() + "" + (char) b.get());
        show("get 2", b);
        b.compact();               show("compact", b);
        b.clear();                 show("clear", b);
        b.putInt(1);
        System.out.println(b.get(0) + " " + b.get(3) + "  big-endian: the most significant byte comes first");
        try { b.putLong(5); } catch (BufferOverflowException e) { System.out.println("no room"); }
    }
}`)}
${run('m24-channel', code`
import java.io.IOException;
import java.nio.*;
import java.nio.channels.FileChannel;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import static java.nio.file.StandardOpenOption.*;

public class Main {
    public static void main(String[] args) throws IOException {
        Path a = Files.createTempFile("a", ".txt"), b = Files.createTempFile("b", ".txt");
        Files.writeString(a, "0123456789".repeat(1000));
        try (FileChannel in = FileChannel.open(a, READ); FileChannel out = FileChannel.open(b, WRITE)) {
            long done = 0;
            while (done < in.size()) done += in.transferTo(done, in.size() - done, out);   // may copy only a part
            System.out.println("copied " + done);
            ByteBuffer buf = ByteBuffer.allocate(4);
            in.read(buf, 5003);                                        // random access: no need to read what is before
            System.out.println(StandardCharsets.US_ASCII.decode(buf.flip()));
        }
        try (FileChannel ch = FileChannel.open(b, READ, WRITE)) {
            MappedByteBuffer m = ch.map(FileChannel.MapMode.READ_WRITE, 0, ch.size());
            m.put(0, (byte) 'X');                                      // the file looks like an array in memory
            m.force();
        }
        System.out.println(Files.readString(b).substring(0, 5) + " " + Files.mismatch(a, b));
        Files.delete(a); Files.delete(b);
    }
}`, { note: '<p><code>transferTo</code> can let the operating system copy directly, without passing the data through your program (<b>zero-copy</b>). <b>Memory mapping</b> suits random access to big files. <b>Direct buffers</b> (<code>allocateDirect</code>) live outside the heap: faster for I/O, more expensive to create.</p>' })}
${note('Blocking vs non-blocking', `<p>With classic I/O, a thread that reads from a socket <b>waits</b>. 10,000 connections need 10,000 threads. With NIO, one thread asks a <b>Selector</b> “which of my channels are ready?” and serves only those. Netty, and servers built on it, work this way. The code is much harder to write. Virtual threads (Java 21) give similar scaling with simple blocking code, so for new applications you rarely need a Selector yourself.</p>`)}`
      },
      {
        id: 'drills', title: '🎯 Drills: predict the output', html: `<p>Write the output on paper first. Then open the answer.</p>
${predict('m24-d1', code`
import java.nio.file.*;

public class Main {
    public static void main(String[] args) {
        Path a = Path.of("a/./b"), b = Path.of("a/b");
        System.out.println(a.equals(b) + " " + a.normalize().equals(b));
        System.out.println(b.getName(0) + " " + b.getRoot() + " " + Path.of("x").getParent());
        System.out.println(b.endsWith("b") + " " + Path.of("a/ab").endsWith("b") + " " + b.resolve("").equals(b));
        try { b.relativize(Path.of("/abs")); } catch (IllegalArgumentException e) { System.out.println("cannot mix relative and absolute"); }
    }
}`, '<p>Paths are compared as names; normalise first. A relative path has no root, and a single name has no parent: <code>getParent()</code> returns <b>null</b>, a common NullPointerException.</p>')}
${predict('m24-d2', code`
import java.nio.*;

public class Main {
    public static void main(String[] args) {
        ByteBuffer b = ByteBuffer.allocate(4);
        b.put((byte) 1).put((byte) 2);
        System.out.println(b.get());
        b.flip();
        System.out.println(b.remaining() + " " + b.get());
        ByteBuffer d = b.duplicate();
        d.put(0, (byte) 9);
        System.out.println(b.get(0) + " " + d.position());
        b.rewind();
        System.out.println(b.get() + " " + b.get() + " " + b.hasRemaining());
        try { b.get(); b.get(); } catch (BufferUnderflowException e) { System.out.println("empty"); }
    }
}`, '<p>Without <code>flip</code>, <code>get</code> reads the untouched third byte: 0. That read moved the position to 3, so after the flip there are 3 bytes, not 2: the stray read left a mark. A duplicate shares the bytes, but has its own position. At the end, one more <code>get</code> works (that third byte), and the next one goes past the limit.</p>')}
${predict('m24-d3', code`
import java.io.IOException;
import java.nio.file.*;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Path f = Files.createTempFile("drill", ".txt");
        Files.writeString(f, "long old text");
        Files.writeString(f, "new");
        System.out.println(Files.readString(f));
        Files.write(f, List.of("a", "b"));
        System.out.println(Files.size(f) + " " + Files.readAllLines(f).size());
        Files.writeString(f, "XY", StandardOpenOption.WRITE);
        System.out.println(Files.readString(f).replace("\n", "|"));
        Files.delete(f);
        System.out.println(Files.deleteIfExists(f) + " " + Files.exists(f));
    }
}`, '<p>By default the old content is cut off first. With only <code>WRITE</code>, it is <b>not</b>: the new text overwrites the beginning, and the rest stays. <code>write(lines)</code> ends each line, also the last one (one byte on Linux, two on Windows).</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('java.io vs java.nio?', `<p>java.io: streams, one direction, blocking. java.nio: channels and buffers, both directions, optionally non-blocking with selectors; plus the modern file API (Path, Files). For ordinary files use Files, for text a buffered reader or <code>Files.lines</code>.</p>`)}
${iq('How do you read a huge file?', `<p>Line by line with <code>Files.lines</code> or BufferedReader, never with <code>readAllLines</code>. Keep only what you need, for example counts per key. For random access, use FileChannel or a mapped buffer.</p>`, ['Sort a file larger than memory? (External merge sort: sort chunks, write them, then merge with a PriorityQueue.)', 'Find the ten most frequent IP addresses? (HashMap of counts, then a heap of size 10.)'])}
${iq('What does flip() do?', `<p>Changes a buffer from writing to reading: limit = position, position = 0.</p>`)}
${iq('How do you write a file so that a crash cannot corrupt it?', `<p>Write a temporary file in the same directory, force it to disk if needed, then move it with ATOMIC_MOVE.</p>`)}
${iq('What is path traversal, and how do you prevent it?', `<p>A user sends a name like <code>../../etc/passwd</code> to leave the allowed folder. Resolve against the base folder, normalise, check <code>startsWith(base)</code>, and for symbolic links compare <code>toRealPath()</code>.</p>`)}
${iq('What is a Selector?', `<p>An object that watches many non-blocking channels and tells one thread which are ready. The basis of event-loop servers.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m24-p-save', 'Settings file with safe saving', `<p>Write <code>load</code> and <code>save</code> for <code>key=value</code> settings. Ignore comments and blank lines. Saving must never leave a half-written file.</p>`, code`
import java.io.IOException;
import java.nio.file.*;
import java.util.*;

public class Main {
    static Map<String, String> load(Path f) throws IOException {
        Map<String, String> m = new TreeMap<>();
        if (Files.notExists(f)) return m;
        for (String line : Files.readAllLines(f)) {
            line = line.strip();
            int eq = line.indexOf('=');
            if (line.startsWith("#") || eq < 1) continue;
            m.put(line.substring(0, eq).strip(), line.substring(eq + 1).strip());    // the value may contain '='
        }
        return m;
    }
    static void save(Path f, Map<String, String> m) throws IOException {
        Path tmp = Files.createTempFile(f.toAbsolutePath().getParent(), "settings", ".tmp");   // same folder!
        try {
            Files.write(tmp, m.entrySet().stream().map(e -> e.getKey() + "=" + e.getValue()).toList());
            Files.move(tmp, f, StandardCopyOption.ATOMIC_MOVE, StandardCopyOption.REPLACE_EXISTING);
        } finally { Files.deleteIfExists(tmp); }
    }
    public static void main(String[] args) throws IOException {
        Path dir = Files.createTempDirectory("cfg"), f = dir.resolve("app.conf");
        Files.writeString(f, "# my settings\ntheme = dark\n\nurl=http://x/?a=1\nbroken line\n");
        Map<String, String> m = load(f);
        System.out.println(m);
        m.put("theme", "light");
        save(f, m);
        System.out.println(load(f) + " " + load(dir.resolve("missing")));
        try (var s = Files.list(dir)) { System.out.println("files: " + s.count()); }
        Files.delete(f); Files.delete(dir);
    }
}`, { num: 'P1', sub: 'atomic replace', level: 'medium', explain: '<p>An atomic move works only within one file system. That is why the temporary file is created next to the target, and not in /tmp. After a successful move, <code>deleteIfExists</code> finds nothing to do.</p>' })}
${prob('m24-p-dups', 'Find duplicate files', `<p>Find groups of files with identical content in a tree. Do not read more than necessary.</p>`, code`
import java.io.*;
import java.nio.file.*;
import java.security.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    static long size(Path p) { try { return Files.size(p); } catch (IOException e) { throw new UncheckedIOException(e); } }
    static String hash(Path p) {
        try (InputStream in = Files.newInputStream(p)) {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] b = new byte[8192];
            for (int n; (n = in.read(b)) != -1; ) md.update(b, 0, n);
            return HexFormat.of().formatHex(md.digest());
        } catch (IOException e) { throw new UncheckedIOException(e); }
        catch (NoSuchAlgorithmException e) { throw new IllegalStateException(e); }
    }
    static List<List<Path>> duplicates(Path root) throws IOException {
        Map<Long, List<Path>> bySize;
        try (Stream<Path> s = Files.walk(root)) { bySize = s.filter(Files::isRegularFile).collect(Collectors.groupingBy(Main::size)); }
        return bySize.values().stream().filter(g -> g.size() > 1)                       // different size: cannot be equal
            .flatMap(g -> g.stream().collect(Collectors.groupingBy(Main::hash)).values().stream())
            .filter(g -> g.size() > 1).toList();
    }
    public static void main(String[] args) throws IOException {
        Path root = Files.createTempDirectory("dups");
        Files.createDirectory(root.resolve("sub"));
        Map<String, String> files = Map.of("a.txt", "same text", "sub/b.txt", "same text", "c.txt", "same size", "d.txt", "other");
        for (var e : files.entrySet()) Files.writeString(root.resolve(e.getKey()), e.getValue());
        for (List<Path> g : duplicates(root)) System.out.println(g.stream().map(p -> root.relativize(p).toString()).sorted().toList());
        try (Stream<Path> s = Files.walk(root)) { for (Path p : s.sorted(Comparator.reverseOrder()).toList()) Files.delete(p); }
    }
}`, { num: 'P2', sub: 'group by size, then by hash', level: 'advanced', explain: '<p>Sizes come from the folder data, without opening the files. Only files with an equal size are read. Checked exceptions do not fit into lambdas, so they are wrapped in <code>UncheckedIOException</code>, which exists for this purpose.</p>' })}
${prob('m24-p-tail', 'The last n lines of a huge file', `<p>Like the Unix command <code>tail</code>. Do not read the file from the beginning.</p>`, code`
import java.io.IOException;
import java.nio.ByteBuffer;
import java.nio.channels.FileChannel;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

public class Main {
    static List<String> tail(Path f, int n) throws IOException {
        if (n <= 0) return List.of();
        try (FileChannel ch = FileChannel.open(f)) {
            long end = ch.size(), pos = end;
            int found = 0;
            long start = 0;
            ByteBuffer b = ByteBuffer.allocate(1024);
            search:
            while (pos > 0) {
                int len = (int) Math.min(b.capacity(), pos);
                pos -= len;
                b.clear().limit(len);
                while (b.hasRemaining()) if (ch.read(b, pos + b.position()) < 0) break;     // fill the block
                for (int i = len - 1; i >= 0; i--)
                    if (b.get(i) == '\n' && pos + i != end - 1 && ++found == n) { start = pos + i + 1; break search; }
            }
            ByteBuffer rest = ByteBuffer.allocate((int) (end - start));
            while (rest.hasRemaining()) if (ch.read(rest, start + rest.position()) < 0) break;
            return new String(rest.array(), StandardCharsets.UTF_8).lines().toList();
        }
    }
    public static void main(String[] args) throws IOException {
        Path f = Files.createTempFile("log", ".txt");
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 100_000; i++) sb.append("line ").append(i).append('\n');
        Files.writeString(f, sb);
        System.out.println(tail(f, 3));
        System.out.println(tail(f, 1000).get(0) + ", " + tail(f, 200_000).size() + " lines");
        Files.writeString(f, "a\nb");
        System.out.println(tail(f, 1) + " " + tail(f, 5));
        Files.writeString(f, "");
        System.out.println(tail(f, 2));
        Files.delete(f);
    }
}`, { num: 'P3', sub: 'read backwards in blocks', level: 'advanced', hint: '<p>Start at the end, go back block by block, and count line ends.</p>', explain: '<p>A line end that is the very last byte does not count, since it only closes the last line. Searching for the byte <code>\\n</code> is safe in UTF-8: that byte never appears inside another character.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Read, write, copy, move and delete with <code>Files</code> without looking it up.</li>
<li>Say which stream methods must be closed.</li>
<li>Delete a folder tree in two ways.</li>
<li>Save a file atomically.</li>
<li>Defend against path traversal.</li>
<li>Explain position, limit, <code>flip</code> and <code>compact</code>.</li>
<li>Explain what a Selector does and what virtual threads change.</li></ul>
${J.doneButton('jm-24')}`
      }
    ]
  });
})();

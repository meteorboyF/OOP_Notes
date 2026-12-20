// Java Mastery · Module 1: How Java runs (history, features, JDK/JRE/JVM, javac → bytecode → JVM,
// interpreter + JIT, main(), naming rules and conventions).
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm1a = { q: '<p>You compile with JDK 21 and run the <code>.class</code> on a machine that only has Java 17. What happens?</p>', opts: ['It runs; bytecode is platform independent', '<code>UnsupportedClassVersionError</code>', 'The JVM recompiles it for 17', 'A compile error'], ans: 1, why: '<p>Bytecode is independent of the <b>OS</b>, not of the <b>Java version</b>. Each class file records a major version (65 = Java 21). An older JVM refuses newer class files. Fix: run on a newer JVM, or compile with <code>javac --release 17</code>.</p>' };
  Qz.jm1b = { q: '<p>Which statement about the JVM is true?</p>', opts: ['The JVM is platform independent', 'The JVM is platform dependent; bytecode is platform independent', 'The JVM compiles .java files', 'The JVM is only an interpreter'], ans: 1, why: '<p>There is a different JVM build for Windows, Linux, macOS, ARM, x86… Each one runs the same bytecode. The JVM both interprets and JIT-compiles; it never sees <code>.java</code> files (javac does that).</p>' };
  Qz.jm1c = { q: '<p>Which of these is a <b>valid</b> variable name in Java 21?</p>', opts: ['<code>2fast</code>', '<code>class</code>', '<code>var</code>', '<code>my-name</code>'], ans: 2, why: '<p><code>var</code> is a <b>reserved type name</b>, not a keyword, so <code>int var = 5;</code> compiles (it was allowed so old code using <code>var</code> as a name kept working). You just cannot name a <b>class</b> <code>var</code>. <code>2fast</code> starts with a digit, <code>class</code> is a keyword, <code>-</code> is not allowed.</p>' };

  page('jm-01', {
    title: 'Module 1 · How Java runs: JDK, JRE, JVM, bytecode and JIT',
    intro: `<p>Most people can write Hello World. Few can explain what happens between pressing Enter and seeing the text. This module covers that path, because interviewers use it to test whether you understand Java or only its syntax.</p>
${note('By the end you can explain', `<ul><li>JDK vs JRE vs JVM, and which one you need where</li><li>what <code>javac</code> produces, what bytecode looks like, and what the JVM does with it</li><li>why Java is “compiled <i>and</i> interpreted”, and what the JIT does</li><li>every legal (and illegal) form of <code>main</code></li><li>identifier rules vs naming conventions, and a few traps that break both</li></ul>`)}`,
    sections: [
      {
        id: 'history', title: 'What Java is, and how it got here',
        html: `<p>Java is a statically typed, class-based, object-oriented language that compiles to <b>bytecode</b> for a <b>virtual machine</b> rather than to machine code for one CPU. That one design choice gives most of what Java is known for: portability, safety checks before code runs, garbage collection and runtime optimisation.</p>
<div class="table-wrap"><table><tr><th>Year</th><th>Version</th><th>What arrived (the ones interviewers mention)</th></tr>
<tr><td>1991</td><td>“Oak”</td><td>James Gosling’s team at Sun, originally for embedded devices</td></tr>
<tr><td>1996</td><td>JDK 1.0</td><td>“Write once, run anywhere”</td></tr>
<tr><td>1998</td><td>J2SE 1.2</td><td>Collections Framework, Swing, the first JIT</td></tr>
<tr><td>2004</td><td>Java 5</td><td>Generics, annotations, enums, autoboxing, varargs, for-each, <code>java.util.concurrent</code></td></tr>
<tr><td>2006–07</td><td>Java 6 / OpenJDK</td><td>Java open-sourced as OpenJDK</td></tr>
<tr><td>2010</td><td>-</td><td>Oracle buys Sun</td></tr>
<tr><td>2011</td><td>Java 7</td><td>try-with-resources, multi-catch, diamond <code>&lt;&gt;</code>, strings in switch, NIO.2</td></tr>
<tr><td>2014</td><td>Java 8 (LTS)</td><td>Lambdas, streams, <code>Optional</code>, default methods, <code>java.time</code></td></tr>
<tr><td>2017</td><td>Java 9</td><td>Modules, JShell, a new release every 6 months from now on</td></tr>
<tr><td>2018</td><td>10, 11 (LTS)</td><td><code>var</code> (10), HTTP client, running <code>java File.java</code> directly (11)</td></tr>
<tr><td>2021</td><td>Java 17 (LTS)</td><td>Records (16), sealed classes, pattern matching for instanceof (16), text blocks (15)</td></tr>
<tr><td>2023</td><td>Java 21 (LTS)</td><td>Virtual threads, pattern matching for switch, record patterns, sequenced collections</td></tr>
<tr><td>2025</td><td>Java 25 (LTS)</td><td>Compact source files and instance <code>main</code> methods, scoped values, flexible constructor bodies</td></tr></table></div>
${tip('Interview framing', `<p>New feature releases come every 6 months; a <b>Long-Term Support (LTS)</b> release comes every 2 years (17, 21, 25). Companies run LTS versions. If asked “which version do you use?”, a good answer is “21 or 25 LTS, and I know what came in 8, 11 and 17 because most codebases are on those.”</p>`)}
<h3>The features, said the way an interviewer wants to hear them</h3>
<div class="table-wrap"><table><tr><th>Feature</th><th>What actually makes it true</th></tr>
<tr><td>Platform independent</td><td>javac emits bytecode, not machine code; any OS with a JVM runs it</td></tr>
<tr><td>Object-oriented</td><td>Everything lives in classes. <b>Not 100% pure</b>: the 8 primitives are not objects, and static members belong to no object</td></tr>
<tr><td>Robust</td><td>Strong static typing, no pointer arithmetic, array bounds checks, garbage collection, checked exceptions</td></tr>
<tr><td>Secure</td><td>No raw pointers; the bytecode verifier rejects malformed code before it runs; class loaders isolate code</td></tr>
<tr><td>High performance</td><td>The JIT compiles hot code to native machine code at runtime, using real profiling data</td></tr>
<tr><td>Multithreaded</td><td>Threads, <code>synchronized</code>, a defined memory model and a big concurrency library are built in</td></tr>
<tr><td>Dynamic</td><td>Classes load lazily at runtime and can be inspected with reflection</td></tr></table></div>`
      },
      {
        id: 'jdk-jre-jvm', title: 'JDK vs JRE vs JVM',
        html: `<div class="jm-box" style="border:2px solid var(--accent);border-radius:12px;padding:10px 14px;margin:12px 0">
<b>JDK</b> (Java Development Kit): everything to <b>develop</b>: <code>javac</code>, <code>java</code>, <code>jar</code>, <code>javadoc</code>, <code>jshell</code>, <code>javap</code>, <code>jdb</code>, <code>jlink</code>, <code>jcmd</code>, <code>jfr</code>…
<div style="border:2px solid var(--good);border-radius:10px;padding:8px 12px;margin-top:8px"><b>JRE</b> (Java Runtime Environment): what you need to <b>run</b>: the JVM + the class library (<code>java.lang</code>, <code>java.util</code>, …)
<div style="border:2px solid var(--warn);border-radius:8px;padding:8px 12px;margin-top:8px"><b>JVM</b> (Java Virtual Machine): loads, verifies and executes bytecode; manages memory and garbage collection; JIT-compiles hot code</div></div></div>
<div class="table-wrap"><table><tr><th></th><th>JVM</th><th>JRE</th><th>JDK</th></tr>
<tr><td>What it is</td><td>A <b>specification</b> plus implementations (HotSpot, OpenJ9, GraalVM)</td><td>JVM + standard library</td><td>JRE + development tools</td></tr>
<tr><td>Needed to</td><td>execute bytecode</td><td>run a Java app</td><td>compile, debug, package</td></tr>
<tr><td>Platform dependent?</td><td><b>Yes</b> (one build per OS/CPU)</td><td>Yes</td><td>Yes</td></tr></table></div>
${note('Things most tutorials leave out', `<ul><li>Since <b>Java 11</b>, Oracle and most vendors no longer ship a separate JRE download. You install a JDK, or build a trimmed runtime containing only the modules your app uses with <code>jlink</code>.</li>
<li>“JVM” has three meanings: the <b>specification</b> (a document), an <b>implementation</b> (HotSpot is the one in OpenJDK), and a running <b>instance</b> (one per <code>java</code> process).</li>
<li><b>OpenJDK</b> is the open-source reference code. Oracle JDK, Eclipse Temurin, Amazon Corretto, Azul Zulu and Microsoft’s build are all built from it; they differ in licence and support, not in language features.</li></ul>`)}
${trap('“Is the JVM platform independent?”', `<p>No. <b>Bytecode</b> is platform independent. The <b>JVM</b> is platform dependent: that is the point, it is the layer that adapts the same bytecode to each OS and CPU.</p>`)}
<div data-widget="quiz" data-id="jm1b"></div>`
      },
      {
        id: 'pipeline', title: 'From .java to running code',
        html: `${c(`Hello.java  --javac-->  Hello.class (bytecode)  --java-->  JVM: load → verify → link → init → interpret / JIT → CPU`)}
<ol><li><b>Compile:</b> <code>javac Hello.java</code> checks syntax and types and writes <code>Hello.class</code>. Compile errors stop here.</li>
<li><b>Launch:</b> <code>java Hello</code> (the class name: no <code>.class</code> extension) starts a JVM, which looks for <code>public static void main(String[])</code> in that class.</li>
<li><b>Shortcut (Java 11+):</b> <code>java Hello.java</code> compiles in memory and runs a single-file program without writing a <code>.class</code>. Java 22+ allows several source files this way.</li></ol>
<h3>What bytecode actually looks like</h3>
<p><code>javap -c Hello.class</code> disassembles a class file. This is real output for the program below (compiled with <code>--release 21</code>):</p>
${c(`public class Hello {
    public static void main(String[] args) {
        int a = 2;
        int b = a + 3;
        System.out.println("Sum: " + b);
    }
}`)}
<pre class="out">public Hello();
     0: aload_0
     1: invokespecial #1    // Method java/lang/Object."&lt;init&gt;":()V
     4: return

public static void main(java.lang.String[]);
     0: iconst_2            // push 2
     1: istore_1            // store into local slot 1 (a); slot 0 is args
     2: iload_1
     3: iconst_3
     4: iadd                // pop two ints, push their sum
     5: istore_2            // b
     6: getstatic     #7    // Field java/lang/System.out
     9: iload_2
    10: invokedynamic #13   // makeConcatWithConstants: builds "Sum: " + b
    15: invokevirtual #17   // PrintStream.println(String)
    18: return</pre>
${note('What this output teaches you', `<ul><li>The JVM is a <b>stack machine</b>: instructions push and pop an operand stack, and locals sit in numbered slots (<code>args</code> is slot 0 of a static method; in an instance method slot 0 is <code>this</code>).</li>
<li><b>You never wrote a constructor, but there is one:</b> <code>public Hello()</code>, which calls <code>Object.&lt;init&gt;</code>. That is the default constructor the compiler adds, and the implicit <code>super()</code>.</li>
<li>Since Java 9, string <code>+</code> compiles to <code>invokedynamic makeConcatWithConstants</code>, not to a <code>StringBuilder</code> as older tutorials say. (A <code>+</code> inside a loop still builds a new String each time: Module 6.)</li>
<li>The instruction prefix gives the type: <code>i</code>=int, <code>l</code>=long, <code>d</code>=double, <code>a</code>=reference. Bytecode is typed.</li>
<li><code>invokevirtual</code> = normal instance call (dynamic dispatch), <code>invokestatic</code> = static, <code>invokespecial</code> = constructors, private and <code>super.</code> calls, <code>invokeinterface</code> = through an interface.</li></ul>`)}
<h3>File and class rules</h3>
<ul><li>A <b>public</b> top-level class must be in a file of the same name. At most one public top-level class per file.</li>
<li>A file may hold any number of non-public classes; <b>every class gets its own .class file</b>, even nested ones: <code>Outer$Inner.class</code>, anonymous classes <code>Outer$1.class</code>.</li>
<li>A file with no public class can have any name. <code>java</code> runs whichever class you name, as long as it has <code>main</code>.</li></ul>
${run('m1-two-classes', code`
class Helper {
    static String greet(String who) { return "Hi, " + who; }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(Helper.greet("JVM"));
        System.out.println("args.length = " + args.length);
    }
}`, { note: '<p>Compiling this writes <b>two</b> files, <code>Helper.class</code> and <code>Main.class</code>. With no command-line arguments, <code>args</code> is an <b>empty array</b>, never <code>null</code>, so <code>args.length</code> is 0 and safe to use.</p>' })}
<div data-widget="quiz" data-id="jm1a"></div>
${note('Class file version numbers', `<p>Major version = Java version + 44: 52 = Java 8, 55 = 11, 61 = 17, <b>65 = 21</b>, 69 = 25. The JVM refuses newer files with <code>UnsupportedClassVersionError: … class file version 65.0, this version of the Java Runtime only recognizes class file versions up to 61.0</code>. <code>javac --release N</code> targets an older version <i>and</i> checks you only used APIs that exist in N. That is why it is better than the old <code>-source/-target</code> pair.</p>`)}`
      },
      {
        id: 'jvm-inside', title: 'Inside the JVM: class loading, the interpreter and the JIT',
        html: `<ol><li><b>Loading:</b> a class loader finds the bytes of <code>Hello.class</code> (bootstrap loader for <code>java.base</code>, platform loader for other JDK modules, application loader for your classpath). Classes load <b>lazily</b>, on first use.</li>
<li><b>Linking:</b> <i>verify</i> (the bytecode verifier proves the code is type-safe: no stack overflow/underflow, no jumping into the middle of an instruction, no using an int as a reference); <i>prepare</i> (allocate static fields with default values); <i>resolve</i> symbolic references.</li>
<li><b>Initialisation:</b> run static field initialisers and <code>static {}</code> blocks, top to bottom, once.</li>
<li><b>Execution:</b> the <b>interpreter</b> starts running bytecode immediately. The JVM counts how often each method and loop runs. Hot code is compiled to native code by the <b>JIT</b>: first by <b>C1</b> (fast compile, light optimisation), then, if it stays hot, by <b>C2</b> (slow compile, heavy optimisation: inlining, loop unrolling, escape analysis, dead-code removal). This is <b>tiered compilation</b>.</li>
<li>If an optimisation’s assumption breaks (for example a second subclass gets loaded and a call that was inlined is no longer the only possibility), the JVM <b>deoptimises</b> back to the interpreter and recompiles later.</li></ol>
${tip('“Is Java compiled or interpreted?”', `<p><b>Both.</b> javac compiles source to bytecode ahead of time. At runtime the JVM interprets bytecode and JIT-compiles the hot parts to machine code. That is why Java programs “warm up”: the first runs are slower than later ones. Bonus: GraalVM <code>native-image</code> compiles ahead-of-time to a native binary, trading peak performance and some dynamism for instant startup.</p>`)}
<h3>Lazy loading you can see</h3>
${run('m1-lazy', code`
class Config {
    static { System.out.println("Config initialised"); }
    static int port = 8080;
}
class Unused {
    static { System.out.println("Unused initialised"); }
}
public class Main {
    public static void main(String[] args) {
        System.out.println("main starts");
        System.out.println("port = " + Config.port);
        System.out.println("port again = " + Config.port);
    }
}`, { note: '<p><code>Config</code> is initialised at its first real use, after “main starts”, and only once. <code>Unused</code> is never used, so its static block never runs, even though it is in the same file.</p>' })}
<h3>The constant-inlining trap</h3>
${run('m1-const', code`
class Limits {
    static { System.out.println("Limits initialised"); }
    static final int MAX = 100;            // compile-time constant
    static final Integer BOXED = 100;      // NOT a compile-time constant
}
public class Main {
    public static void main(String[] args) {
        System.out.println(Limits.MAX);
        System.out.println("---");
        System.out.println(Limits.BOXED);
    }
}`, { note: '<p>A <code>static final</code> primitive or String initialised with a constant expression is a <b>compile-time constant</b>: javac copies the value 100 straight into <code>Main</code>’s bytecode, so reading <code>Limits.MAX</code> never touches <code>Limits</code> and its static block does not run. <code>BOXED</code> is an object, so reading it triggers initialisation. A real consequence: change <code>MAX</code> and recompile only <code>Limits.java</code>, and <code>Main</code> keeps printing the old value until it is recompiled too.</p>' })}
${trap('Things that do NOT initialise a class', `<ul><li>Reading a compile-time constant (above)</li><li>Declaring a variable of that type: <code>Config c;</code></li><li>Creating an array of it: <code>new Config[10]</code></li><li>Using <code>Config.class</code></li><li>Accessing a static field through a <b>subclass</b> name, when the field is declared in the parent: only the parent initialises</li></ul><p>Things that do: <code>new</code>, calling a static method, reading or writing a non-constant static field, reflection like <code>Class.forName("Config")</code>, initialising a subclass (the parent goes first), and the class containing <code>main</code>.</p>`)}`
      },
      {
        id: 'main', title: 'The <code>main</code> method, word by word',
        html: `${c(`public static void main(String[] args)`)}
<div class="table-wrap"><table><tr><th>Part</th><th>Why it is there</th><th>Remove it and…</th></tr>
<tr><td><code>public</code></td><td>The launcher calls it from outside the class</td><td>Java 21 launcher: “Main method not found”. (Java 25 relaxed this: see below)</td></tr>
<tr><td><code>static</code></td><td>No object exists yet when the program starts, so the JVM calls it on the class</td><td>Java 21: error, the launcher asks for a static main</td></tr>
<tr><td><code>void</code></td><td>Exit status is not a return value; use <code>System.exit(code)</code></td><td><code>int main</code> is “not found”</td></tr>
<tr><td><code>main</code></td><td>The name the launcher looks up</td><td>Compiles, but the launcher reports no main</td></tr>
<tr><td><code>String[] args</code></td><td>Command-line arguments, split on spaces, never null</td><td>Without parameters it is just an overload (Java 21)</td></tr></table></div>
<h3>All of these are legal</h3>
${c(`public static void main(String[] args)
public static void main(String... args)          // varargs is an array
public static void main(String args[])           // C-style array syntax
static public void main(String[] a)              // modifier order is free; name is free
public static final synchronized strictfp void main(final String[] x)`)}
${run('m1-overload-main', code`
public class Main {
    public static void main(int n) {
        System.out.println("main(int) " + n);
    }
    public static void main(String[] args) {
        System.out.println("main(String[]) runs first");
        main(42);
        if (args.length == 0) main(new String[]{"again"});
        else System.out.println("got " + args[0]);
    }
}`, { note: '<p><code>main</code> is an ordinary static method. You can <b>overload</b> it (the launcher only picks <code>main(String[])</code>), call it yourself, and even recurse into it. It is also inherited: if <code>Parent</code> has main and <code>Child</code> does not, <code>java Child</code> runs the parent’s main. Because it is static it is <b>hidden</b>, not overridden, by a main in the child.</p>' })}
${note('Java 25: compact source files and instance main', `<p>From Java 25 (JEP 512) the launcher also accepts <code>void main()</code>: not public, not static, no parameters. If the method is not static, the launcher creates an object first. A file can even contain just a method, as a “compact source file”. A <code>main</code> with a <code>String[]</code> parameter is preferred over one with none, and if the chosen method is not static the class needs a non-private no-argument constructor. In an interview, say “traditionally it must be <code>public static void main(String[])</code>; since Java 25 the launcher also accepts instance main methods.” That shows you know both.</p>`)}
${trap('Running without main', `<p>Old tutorials show printing from a <code>static {}</code> block with no main. That trick stopped working in Java 7: the launcher now checks for main <b>before</b> initialising the class, so you only get the “Main method not found” error.</p>`)}
<h3>How a Java program ends</h3>
<ul><li>Normally: when <code>main</code> returns <b>and</b> every non-daemon thread has finished. Daemon threads (like the GC) do not keep the JVM alive.</li>
<li><code>System.exit(status)</code>: ends immediately, runs shutdown hooks, and skips any pending <code>finally</code> blocks. 0 means success.</li>
<li>An uncaught exception in main prints a stack trace and exits with status 1, unless other non-daemon threads are still running.</li></ul>`
      },
      {
        id: 'portable', title: 'Platform independence, honestly',
        html: `<p>The same <code>.class</code> file runs unchanged on Windows, Linux and macOS, on x86 and ARM. What is <b>not</b> automatically portable:</p>
<ul><li><b>Native code</b> through JNI or the Foreign Function API: compiled per platform.</li>
<li><b>File paths:</b> use <code>Path.of("data", "file.txt")</code> or <code>File.separator</code>, not hard-coded <code>\\</code>.</li>
<li><b>Line endings:</b> <code>%n</code> in <code>printf</code> and <code>System.lineSeparator()</code> give the platform’s; <code>\\n</code> is always LF.</li>
<li><b>Default charset:</b> UTF-8 on every platform since Java 18 (JEP 400). Before that it depended on the OS, a classic source of “works on my machine” bugs.</li>
<li><b>Threads and timing:</b> scheduling differs between OSes. Code that only works because of a lucky thread order is broken everywhere.</li></ul>
${tip('One-line answer', `<p>“Java is platform independent at the bytecode level: javac produces the same bytecode everywhere, and a platform-specific JVM runs it. The JVM itself, and any native code, are platform dependent.”</p>`)}`
      },
      {
        id: 'names', title: 'Identifiers: the rules vs the conventions',
        html: `<h3>Rules (break one and it does not compile)</h3>
<ul><li>Letters, digits, <code>_</code> and <code>$</code>; must not start with a digit. Unicode letters count: <code>int café = 1;</code> is legal.</li>
<li>Case-sensitive: <code>count</code>, <code>Count</code> and <code>COUNT</code> are three names.</li>
<li>Not a keyword (<code>class</code>, <code>int</code>, <code>goto</code>, <code>const</code>…) and not the literals <code>true</code>, <code>false</code>, <code>null</code>. <code>goto</code> and <code>const</code> are reserved but do nothing.</li>
<li>A lone <code>_</code> has been a keyword since Java 9 (and is used for unnamed variables from Java 22).</li>
<li><b>Contextual keywords</b> are special only in certain places: <code>var</code>, <code>yield</code>, <code>record</code>, <code>sealed</code>, <code>permits</code>, <code>non-sealed</code>, <code>when</code>. So <code>int var = 5;</code> and <code>String record = "x";</code> compile; <code>class var {}</code> does not.</li></ul>
<div data-widget="quiz" data-id="jm1c"></div>
<h3>Conventions (break one and reviewers complain)</h3>
<div class="table-wrap"><table><tr><th>Kind</th><th>Style</th><th>Example</th></tr>
<tr><td>Class, interface, enum, record</td><td>PascalCase, a noun</td><td><code>BankAccount</code>, <code>Comparable</code></td></tr>
<tr><td>Method</td><td>camelCase, a verb</td><td><code>calculateTotal()</code>, <code>isEmpty()</code></td></tr>
<tr><td>Variable, parameter</td><td>camelCase</td><td><code>itemCount</code></td></tr>
<tr><td>Constant (<code>static final</code>)</td><td>UPPER_SNAKE_CASE</td><td><code>MAX_SIZE</code></td></tr>
<tr><td>Package</td><td>all lowercase, reversed domain</td><td><code>com.example.billing</code></td></tr>
<tr><td>Type parameter</td><td>one capital letter</td><td><code>T</code>, <code>E</code>, <code>K</code>, <code>V</code></td></tr>
<tr><td>Boolean getter</td><td><code>is</code>/<code>has</code>/<code>can</code></td><td><code>isActive()</code></td></tr></table></div>
<p>Coding standards worth naming in an interview: Oracle’s original Code Conventions and the <b>Google Java Style Guide</b> (2-space indent, braces always, one statement per line). Most teams enforce one with Checkstyle or a formatter.</p>
${predict('m1-unicode', code`
public class Main {
    public static void main(String[] args) {
        int x = 1;
        // the next comment ends early: \u000a x = 99;
        System.out.println(x);
    }
}`, '<p><b>99.</b> javac translates <code>\\uXXXX</code> escapes <b>before</b> it reads tokens, everywhere in the file, comments included. <code>\\u000a</code> is a newline, so the “comment” ends and <code>x = 99;</code> becomes real code. This is a famous puzzler. It is also why <code>"\\u000a"</code> inside a String literal is a compile error (it becomes a real line break inside the quotes); write <code>"\\n"</code>.</p>')}`
      },
      {
        id: 'tools', title: 'JDK tools you should be able to name',
        html: `<div class="table-wrap"><table><tr><th>Tool</th><th>What for</th></tr>
<tr><td><code>javac</code> / <code>java</code></td><td>compile / launch</td></tr>
<tr><td><code>jshell</code></td><td>an interactive REPL (Java 9+): try an expression without writing a class. The fastest way to check a trap.</td></tr>
<tr><td><code>javap -c</code></td><td>disassemble bytecode (used above)</td></tr>
<tr><td><code>jar</code></td><td>package classes into a .jar (a zip with a manifest; <code>Main-Class:</code> makes it runnable with <code>java -jar</code>)</td></tr>
<tr><td><code>javadoc</code></td><td>generate HTML docs from <code>/** */</code> comments</td></tr>
<tr><td><code>jdb</code></td><td>command-line debugger (IDEs do this better)</td></tr>
<tr><td><code>jcmd</code>, <code>jstack</code>, <code>jmap</code></td><td>inspect a running JVM: thread dumps, heap dumps, flags (Module 22)</td></tr>
<tr><td><code>jfr</code> + JDK Mission Control</td><td>Java Flight Recorder: low-overhead profiling in production</td></tr>
<tr><td><code>jlink</code> / <code>jpackage</code></td><td>build a trimmed runtime / a native installer</td></tr>
<tr><td><code>jdeps</code></td><td>list which modules and packages a jar depends on</td></tr></table></div>
<h3>Classpath in one paragraph</h3>
<p>The <b>classpath</b> is where the application class loader looks for classes: directories and jars, joined with <code>:</code> on Linux/macOS and <code>;</code> on Windows (<code>java -cp out:lib/gson.jar app.Main</code>). It defaults to the current directory. A class in package <code>app</code> must sit in folder <code>app/</code> under a classpath root, and you run it by its full name <code>app.Main</code>. <code>PATH</code> is different: it is the OS setting that lets your shell find the <code>java</code> command itself.</p>`
      },
      {
        id: 'drills', title: 'Predict the output',
        html: `<p>Write your answer down before opening each one.</p>
${predict('m1-d-static-order', code`
class A {
    static { System.out.println("A loaded"); }
    static void hello() { System.out.println("A.hello"); }
}
public class Main {
    static { System.out.println("Main loaded"); }
    public static void main(String[] args) {
        System.out.println("main");
        A[] arr = new A[3];
        System.out.println("array made, length " + arr.length);
        A.hello();
    }
}`, '<p>The class containing <code>main</code> is initialised before main runs, so “Main loaded” is first. Creating <code>new A[3]</code> makes an array of three <code>null</code> references: no <code>A</code> object, so <code>A</code> is <b>not</b> initialised. Calling the static method <code>A.hello()</code> is the first real use.</p>')}
${predict('m1-d-parent-static', code`
class Parent {
    static { System.out.println("Parent init"); }
    static String name = "P";
}
class Child extends Parent {
    static { System.out.println("Child init"); }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(Child.name);
    }
}`, '<p><code>name</code> is declared in <code>Parent</code>. Accessing it through <code>Child.name</code> compiles to a reference to <code>Parent.name</code>, so only <code>Parent</code> initialises. “Child init” never prints. (If <code>name</code> were a compile-time constant, not even Parent would initialise.)</p>')}
${predict('m1-d-exit', code`
public class Main {
    public static void main(String[] args) {
        try {
            System.out.println("in try");
            System.exit(0);
        } finally {
            System.out.println("finally");
        }
    }
}`, '<p><code>System.exit</code> stops the JVM right there; the <code>finally</code> block never runs. This is the standard answer to “can finally fail to execute?” (Module 11 has the others).</p>')}
${predict('m1-d-var-name', code`
public class Main {
    public static void main(String[] args) {
        int var = 3;
        String record = "rec";
        int $ = 2, _x = 5;
        System.out.println(var + $ + _x + record);
    }
}`, '<p>All four names are legal. <code>var</code> and <code>record</code> are contextual, <code>$</code> and <code>_x</code> are normal identifiers (only a <b>lone</b> underscore is special). Then <code>+</code> runs left to right: 3 + 2 + 5 = 10 as ints, and only then meets a String: “10rec”.</p>')}
${predict('m1-d-underscore', code`
public class Main {
    public static void main(String[] args) {
        int _ = 5;
        System.out.println(_);
    }
}`, '<p>A lone <code>_</code> is a keyword. In Java 21 it is only allowed as an unnamed variable in preview mode, and it can never be <b>read</b>. In Java 22+ <code>int _ = 5;</code> declares an unnamed variable, but <code>System.out.println(_)</code> still fails, because an unnamed variable cannot be used.</p>', { ce: true })}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `<p>Say your answer out loud first, then open the model answer.</p>
${iq('What is the difference between JDK, JRE and JVM?', `<p>The <b>JVM</b> executes bytecode: it loads and verifies classes, interprets and JIT-compiles code, and manages memory with garbage collection. The <b>JRE</b> is the JVM plus the standard class library: everything needed to <i>run</i> Java. The <b>JDK</b> is the JRE plus the development tools: javac, jar, javadoc, jshell, debuggers, profilers. Developers install the JDK. Since Java 11 a separate JRE is not distributed; you ship a JDK or a jlink-built runtime.</p>`, ['Is the JVM platform independent? (No: bytecode is.)', 'Which JVM implementation do you use? (HotSpot in OpenJDK builds such as Temurin.)'])}
${iq('Is Java compiled or interpreted?', `<p>Both. javac compiles source to platform-independent bytecode ahead of time. The JVM then interprets that bytecode and, for code that runs often, JIT-compiles it to native machine code, with tiered compilation (C1 then C2) and deoptimisation if assumptions break. So long-running Java can match or beat C++ on some workloads, while startup is slower.</p>`, ['What does the JIT optimise? (Inlining, escape analysis, loop unrolling, dead code, devirtualisation.)', 'What is AOT / GraalVM native-image and its trade-off?'])}
${iq('What is bytecode, and why not compile straight to machine code?', `<p>Bytecode is the instruction set of the JVM’s abstract stack machine, stored in <code>.class</code> files. It gives portability (one artefact for every OS), safety (the verifier can prove it is well-typed before it runs) and better runtime optimisation (the JIT sees which code is actually hot and which types actually appear).</p>`)}
${iq('Why is main static? Can you overload it? Override it?', `<p>Static because no object exists when the program starts, so the JVM calls it on the class. You can overload <code>main</code>; the launcher only uses <code>main(String[])</code>. You cannot override it, because static methods are hidden, not overridden, though a subclass without main inherits the parent’s. Since Java 25, the launcher also accepts instance <code>void main()</code> methods.</p>`, ['What happens if main is private? (Java 21: “Main method not found”. It compiles fine.)', 'What is in args when no arguments are passed? (An empty array, never null.)'])}
${iq('What is UnsupportedClassVersionError?', `<p>Thrown when a class file was compiled for a newer Java than the JVM running it. The message gives the class file versions (65 = Java 21, 61 = 17). Fix: run on a newer JVM or compile with <code>javac --release N</code> for the oldest version you must support.</p>`)}
${iq('Is Java 100% object-oriented?', `<p>No. The eight primitive types are not objects (that is why wrapper classes exist), and static methods and fields belong to no object. Java chose primitives for performance; <code>int</code> arithmetic needs no heap allocation.</p>`)}
${iq('What makes Java secure?', `<p>No pointer arithmetic, so no reading arbitrary memory; array bounds and casts are checked at runtime; the bytecode verifier rejects malformed or type-unsafe bytecode before it runs; class loaders keep code from different sources apart; memory is managed by the GC, so there are no use-after-free bugs. (The old SecurityManager is deprecated for removal; don’t cite it as a modern defence.)</p>`)}
${iq('When is a class loaded and initialised?', `<p>Lazily, on first active use: <code>new</code>, a static method call, reading or writing a non-constant static field, reflection, initialising a subclass, or being the main class. Not when you declare a variable of the type, create an array of it, or read a compile-time constant (javac inlines constants).</p>`, ['Why can changing a constant require recompiling other classes?'])}
${iq('What is the difference between PATH and CLASSPATH?', `<p><code>PATH</code> is an OS variable: where the shell finds executables such as <code>java</code> and <code>javac</code>. <code>CLASSPATH</code> (or <code>-cp</code>) is where the JVM’s application class loader finds <code>.class</code> files and jars. Modern projects let Maven or Gradle build the classpath.</p>`)}
${iq('Java SE vs Jakarta EE vs Java ME; OpenJDK vs Oracle JDK?', `<p><b>SE</b> is the core platform (language, JVM, standard library), which is what this roadmap covers. <b>Jakarta EE</b> (formerly Java EE) adds enterprise specifications such as Servlets, JPA and CDI. <b>ME</b> is for small devices. <b>OpenJDK</b> is the open-source reference implementation; Oracle JDK, Temurin, Corretto and Zulu are builds of it that differ in licence and support terms.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<p>Write each one from scratch before opening the solution. Then try to break it: empty input, odd characters, huge numbers.</p><div class="jm-probs">
${prob('m1-p-sumargs', 'Sum the command-line arguments', `<p>Write <code>SumArgs.main(String[] args)</code> that prints how many arguments there were, adds up the ones that are whole numbers, and lists the ones that are not. Since you can’t type arguments here, a <code>Main</code> class calls <code>SumArgs.main(...)</code> directly, which also shows that main is just a static method.</p>`, code`
public class Main {
    public static void main(String[] args) {
        SumArgs.main(new String[]{"10", "20", "abc", "-5", "3.5"});
        System.out.println("--");
        SumArgs.main(new String[]{});
    }
}
class SumArgs {
    public static void main(String[] args) {
        System.out.println(args.length + " argument(s)");
        long sum = 0;
        StringBuilder skipped = new StringBuilder();
        for (String a : args) {
            try {
                sum += Integer.parseInt(a);
            } catch (NumberFormatException e) {
                if (skipped.length() > 0) skipped.append(", ");
                skipped.append(a);
            }
        }
        System.out.println("sum = " + sum);
        if (skipped.length() > 0) System.out.println("not whole numbers: " + skipped);
    }
}`, { num: 'P1', sub: 'args, parsing, main is a normal method', level: 'basic', hint: '<p><code>Integer.parseInt</code> throws <code>NumberFormatException</code> for anything that is not a whole number, including <code>"3.5"</code>.</p>', explain: '<p><code>args</code> is empty, not null, when nothing is passed, so the loop simply does not run. The sum is a <code>long</code> so many large ints cannot overflow it.</p>' })}
${prob('m1-p-identifier', 'Is it a legal Java identifier?', `<p>Write <code>isValidIdentifier(String s)</code> that returns true only if <code>s</code> could be used as a variable name: it is not empty, the first character can start an identifier, the rest can continue one, and it is not a keyword or literal. Test it on <code>count</code>, <code>2fast</code>, <code>_temp</code>, <code>$price</code>, <code>class</code>, <code>my-var</code>, <code>café</code>, <code>var</code>, <code>_</code>, <code>null</code>.</p>`, code`
import java.util.Set;

public class Main {
    static final Set<String> RESERVED = Set.of(
        "abstract", "assert", "boolean", "break", "byte", "case", "catch", "char", "class", "const",
        "continue", "default", "do", "double", "else", "enum", "extends", "final", "finally", "float",
        "for", "goto", "if", "implements", "import", "instanceof", "int", "interface", "long", "native",
        "new", "package", "private", "protected", "public", "return", "short", "static", "strictfp",
        "super", "switch", "synchronized", "this", "throw", "throws", "transient", "try", "void",
        "volatile", "while", "_", "true", "false", "null");

    static boolean isValidIdentifier(String s) {
        if (s == null || s.isEmpty() || RESERVED.contains(s)) return false;
        if (!Character.isJavaIdentifierStart(s.charAt(0))) return false;
        for (int i = 1; i < s.length(); i++)
            if (!Character.isJavaIdentifierPart(s.charAt(i))) return false;
        return true;
    }

    public static void main(String[] args) {
        String[] tests = {"count", "2fast", "_temp", "$price", "class", "my-var", "café", "var", "_", "null"};
        for (String t : tests)
            System.out.printf("%-7s -> %b%n", t, isValidIdentifier(t));
    }
}`, { num: 'P2', sub: 'identifier rules, Character methods, Set.of', level: 'medium', explain: '<p><code>Character.isJavaIdentifierStart</code> accepts letters (any alphabet), <code>_</code> and <code>$</code>; <code>isJavaIdentifierPart</code> also accepts digits. Keywords and the three literals need a separate check. <code>var</code> passes because it is not a keyword. (The JDK also has <code>javax.lang.model.SourceVersion.isName(s)</code>, which does all of this.)</p>' })}
${prob('m1-p-snake', 'Naming-convention converter', `<p>Write <code>toConstant("maxRetryCount")</code> → <code>MAX_RETRY_COUNT</code> and <code>toCamel("MAX_RETRY_COUNT")</code> → <code>maxRetryCount</code>. Handle a word with consecutive capitals sensibly: <code>parseHTTPResponse</code> → <code>PARSE_HTTP_RESPONSE</code>.</p>`, code`
public class Main {
    static String toConstant(String camel) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < camel.length(); i++) {
            char ch = camel.charAt(i);
            boolean upper = Character.isUpperCase(ch);
            boolean prevLower = i > 0 && Character.isLowerCase(camel.charAt(i - 1));
            boolean nextLower = i + 1 < camel.length() && Character.isLowerCase(camel.charAt(i + 1));
            boolean prevUpper = i > 0 && Character.isUpperCase(camel.charAt(i - 1));
            if (upper && (prevLower || (prevUpper && nextLower))) sb.append('_');
            sb.append(Character.toUpperCase(ch));
        }
        return sb.toString();
    }

    static String toCamel(String constant) {
        StringBuilder sb = new StringBuilder();
        boolean capNext = false;
        for (char ch : constant.toLowerCase().toCharArray()) {
            if (ch == '_') { capNext = sb.length() > 0; continue; }
            sb.append(capNext ? Character.toUpperCase(ch) : ch);
            capNext = false;
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(toConstant("maxRetryCount"));
        System.out.println(toConstant("parseHTTPResponse"));
        System.out.println(toConstant("id"));
        System.out.println(toCamel("MAX_RETRY_COUNT"));
        System.out.println(toCamel("_LEADING__DOUBLE"));
    }
}`, { num: 'P3', sub: 'StringBuilder, Character, edge cases', level: 'medium', hint: '<p>An underscore goes before a capital that follows a lowercase letter (<code>xR</code>), or before the last capital of an acronym when a lowercase letter follows it (<code>PR</code> in <code>HTTPResponse</code>).</p>', explain: '<p>The acronym rule is the edge case most first attempts miss: without it you get <code>PARSE_H_T_T_P_RESPONSE</code> or <code>PARSEHTTP_RESPONSE</code>. <code>toCamel</code> ignores leading and repeated underscores by only capitalising when something has already been written.</p>' })}
${prob('m1-p-lazy', 'Prove class initialisation order', `<p>Write classes <code>Base</code> and <code>Derived extends Base</code>, each with a static block and a constructor that print a line. In main, print “start”, declare <code>Derived d;</code> (no object), print “declared”, then create two <code>Derived</code> objects. Predict the full output before running it.</p>`, code`
class Base {
    static { System.out.println("Base static"); }
    Base() { System.out.println("Base()"); }
}
class Derived extends Base {
    static { System.out.println("Derived static"); }
    Derived() { System.out.println("Derived()"); }
}
public class Main {
    public static void main(String[] args) {
        System.out.println("start");
        Derived d;
        System.out.println("declared");
        d = new Derived();
        System.out.println("--");
        new Derived();
    }
}`, { num: 'P4', sub: 'lazy loading, static vs constructor order', level: 'basic', explain: '<p>Declaring a variable loads nothing. The first <code>new Derived()</code> initialises the parent class first, then the child, and only then runs the constructors, parent first. The second object skips the static blocks: they run once per class, not per object. Module 7 adds instance blocks and field initialisers to this order.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Draw JDK ⊃ JRE ⊃ JVM from memory and say what each adds.</li>
<li>Explain the full path: javac, class file, class loader, verifier, linking, initialisation, interpreter, C1/C2 JIT.</li>
<li>Read a short <code>javap -c</code> listing (stack machine, local slots, <code>invokevirtual</code> vs <code>invokestatic</code>).</li>
<li>List three things that do <b>not</b> initialise a class, and explain the constant-inlining trap.</li>
<li>Write five legal variations of <code>main</code> and say what Java 25 changed.</li>
<li>Separate identifier <b>rules</b> from naming <b>conventions</b>, including <code>var</code>, <code>_</code> and the <code>\\u000a</code> puzzler.</li></ul>
${J.doneButton('jm-01')}`
      }
    ]
  });
})();

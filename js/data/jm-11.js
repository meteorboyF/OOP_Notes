// Java Mastery · Module 11: exceptions.
(function () {
  const { code, page, T } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;
  const S = (l, n, ...o) => ({ l, n, o });

  Qz.jm11a = { q: '<p>Which of these is a <b>checked</b> exception?</p>', opts: ['<code>NullPointerException</code>', '<code>IllegalArgumentException</code>', '<code>IOException</code>', '<code>StackOverflowError</code>'], ans: 2, why: '<p>Checked = everything under <code>Throwable</code> except <code>RuntimeException</code> and <code>Error</code> and their subclasses. The first two are RuntimeExceptions and the last is an Error.</p>' };
  Qz.jm11b = { q: '<p><code>try { return 1; } finally { return 2; }</code> What does the method return?</p>', opts: ['1', '2', 'compile error', '1, then 2'], ans: 1, why: '<p>The <code>finally</code> block runs before the method really returns, and its own <code>return</code> replaces the first one. It would also silently swallow an exception. Never put <code>return</code> in <code>finally</code>.</p>' };
  Qz.jm11c = { q: '<p>Resources are opened as <code>try (A a = …; B b = …) { … }</code>. In which order are they closed?</p>', opts: ['A then B', 'B then A', 'at the same time', 'in no fixed order'], ans: 1, why: '<p>In <b>reverse</b> order of opening, because later resources may depend on earlier ones (a buffered reader around a file reader). They are closed <b>before</b> any catch or finally block of the same try runs.</p>' };
  Qz.jm11d = { q: '<p>What is wrong with <code>catch (IOException e) {} catch (FileNotFoundException e) {}</code>?</p>', opts: ['nothing', 'compile error: the second can never be reached', 'both blocks run', 'only a warning'], ans: 1, why: '<p><code>FileNotFoundException</code> is a subclass of <code>IOException</code>, so the first catch already takes it. Write the most specific catch first.</p>' };

  T('jm11-flow', {
    code: code`
public class Main {
    static int parse(String s) {
        try {
            System.out.println("try " + s);
            int n = Integer.parseInt(s);
            return 100 / n;
        } catch (NumberFormatException e) {
            System.out.println("not a number");
            return -1;
        } finally {
            System.out.println("finally");
        }
    }
    public static void main(String[] args) {
        System.out.println(parse("5"));
        System.out.println(parse("x"));
        try {
            System.out.println(parse("0"));
        } catch (ArithmeticException e) {
            System.out.println("main caught " + e.getMessage());
        }
    }
}`,
    expect: 'try 5\nfinally\n20\ntry x\nnot a number\nfinally\n-1\ntry 0\nfinally\nmain caught / by zero',
    steps: [
      S('System.out.println(parse("5"));', '<b>Case 1: nothing goes wrong.</b>', ['call', 'main()'], ['call', 'parse()', { s: '"5"' }]),
      S('System.out.println("try " + s);', '', ['p', 'try 5']),
      S('int n = Integer.parseInt(s);', '', ['v', 'n', '5']),
      S('return 100 / n;', 'The result 20 is computed and put aside. The method cannot leave yet.', ['v', '(return value)', '20']),
      S('System.out.println("finally");', '<code>finally</code> runs on the way out.', ['p', 'finally']),
      S('System.out.println(parse("5"));', 'Now 20 is returned.', ['ret'], ['p', '20']),
      S('System.out.println(parse("x"));', '<b>Case 2: an exception that is caught.</b>', ['call', 'parse()', { s: '"x"' }]),
      S('System.out.println("try " + s);', '', ['p', 'try x']),
      S('int n = Integer.parseInt(s);', '<code>parseInt</code> throws. The rest of the try block is <b>skipped</b>.', ['new', 'e1', 'NumberFormatException', { message: '"For input string: \\"x\\""' }]),
      S('} catch (NumberFormatException e) {', 'The first catch whose type fits takes it.', ['v', 'e', '@e1']),
      S('System.out.println("not a number");', '', ['p', 'not a number']),
      S('return -1;', 'Put aside again.', ['v', '(return value)', '-1']),
      S('System.out.println("finally");', '', ['p', 'finally']),
      S('System.out.println(parse("x"));', '', ['ret'], ['p', '-1']),
      S('System.out.println(parse("0"));', '<b>Case 3: an exception this method does not catch.</b>', ['call', 'parse()', { s: '"0"' }]),
      S('System.out.println("try " + s);', '', ['p', 'try 0'], ['v', 'n', '0']),
      S('return 100 / n;', 'Division by zero throws an <code>ArithmeticException</code>. The catch is for NumberFormatException: no match.', ['new', 'e2', 'ArithmeticException', { message: '"/ by zero"' }]),
      S('System.out.println("finally");', '<code>finally</code> runs even though the exception is still travelling.', ['p', 'finally']),
      S('} catch (ArithmeticException e) {', 'The stack frame of parse is removed (“unwinding”) and the search continues in the caller. main has a matching catch. The <code>println</code> around <code>parse("0")</code> never ran.', ['ret'], ['v', 'e', '@e2']),
      S('System.out.println("main caught " + e.getMessage());', '', ['p', 'main caught / by zero'])
    ]
  });

  page('jm-11', {
    title: 'Module 11 · Exceptions',
    intro: `<p>Exceptions separate the normal path from what to do when something fails. Interviews ask about the hierarchy, <code>finally</code> puzzles, and above all <b>judgement</b>: what to catch, where, and what to do with it. Exceptions are also part of your final syllabus.</p>
${note('By the end you can explain', `<ul><li>the hierarchy, and checked vs unchecked</li><li>exactly what runs when an exception is thrown</li><li>when <code>finally</code> does not run, and why <code>return</code> in it is dangerous</li><li>try-with-resources and suppressed exceptions</li><li><code>throw</code> vs <code>throws</code>, chaining, multi-catch</li><li>how to design custom exceptions</li><li>how to read a stack trace</li></ul>`)}`,
    sections: [
      {
        id: 'hierarchy', title: 'The hierarchy: checked and unchecked',
        html: `<pre class="out diagram">Throwable
├── Error                      serious JVM problems: do not catch
│   ├── OutOfMemoryError, StackOverflowError
│   └── NoClassDefFoundError, ExceptionInInitializerError, AssertionError
└── Exception                  CHECKED (except the RuntimeException branch)
    ├── IOException  ── FileNotFoundException
    ├── SQLException, ClassNotFoundException, InterruptedException
    └── RuntimeException       UNCHECKED
        ├── NullPointerException, ClassCastException, ArithmeticException
        ├── IllegalArgumentException ── NumberFormatException
        ├── IllegalStateException, UnsupportedOperationException
        ├── IndexOutOfBoundsException ── ArrayIndex…, StringIndex…
        └── ConcurrentModificationException</pre>
<div class="table-wrap"><table><tr><th></th><th>Checked</th><th>Unchecked</th></tr>
<tr><td>Compiler rule</td><td>must be caught or declared with <code>throws</code></td><td>no rule</td></tr>
<tr><td>Meaning</td><td>can happen in a correct program: a missing file, a lost network</td><td>usually a bug: null, bad index, wrong argument</td></tr>
<tr><td>The caller should</td><td>have a plan (retry, ask again, report)</td><td>fix the code</td></tr></table></div>
<div data-widget="quiz" data-id="jm11a"></div>
<p>“Checked” is about the <b>compiler</b>. At run time, the JVM treats all exceptions the same way.</p>
${predict('m11-unreached', code`
import java.io.*;

public class Main {
    public static void main(String[] args) {
        try {
            System.out.println("no file here");
        } catch (IOException e) {
            System.out.println("never");
        }
    }
}`, '<p>“exception IOException is never thrown in body of corresponding try statement”. For <b>checked</b> exceptions the compiler knows whether the body can throw them. Catching <code>Exception</code> or any unchecked type is always allowed.</p>', { ce: true })}`
      },
      {
        id: 'flow', title: 'What runs, step by step',
        html: `<div data-trace="jm11-flow"></div>
<ol><li>A <code>throw</code> stops the current statement. The rest of the try block is skipped.</li>
<li>The catch blocks are checked <b>top to bottom</b>; the first one whose type matches runs. At most <b>one</b> runs.</li>
<li><code>finally</code> runs in every case: no exception, caught, or not caught.</li>
<li>If nothing matched, the method ends and the search goes on in the caller (“stack unwinding”).</li>
<li>If no method in the thread catches it, the thread ends and the stack trace is printed. Other threads keep running.</li></ol>
<ul><li>Legal forms: <code>try–catch</code>, <code>try–finally</code>, <code>try–catch–finally</code>, and <code>try(resource)</code> alone.</li>
<li>An exception thrown <b>inside a catch block</b> is not caught by the other catch blocks of the same try.</li>
<li><b>Multi-catch:</b> <code>catch (IOException | SQLException e)</code>. The types may not be related by inheritance, and <code>e</code> is implicitly final.</li></ul>
<div data-widget="quiz" data-id="jm11d"></div>
${run('m11-trace', code`
public class Main {
    static void a() { b(); }
    static void b() {
        try {
            c(null);
        } catch (NullPointerException e) {
            throw new IllegalStateException("could not process order 42", e);    // keep the cause
        }
    }
    static void c(String s) { s.length(); }
    public static void main(String[] args) {
        try {
            a();
        } catch (IllegalStateException e) {
            e.printStackTrace(System.out);
            System.out.println("root cause: " + e.getCause().getClass().getName());
        }
    }
}`, { note: '<p><b>How to read it:</b> the first line says what happened. The line below it says <b>where</b>: the newest call is on top. Look for the first line that is <i>your</i> code. With “Caused by”, the <b>last</b> one is the original problem. Since Java 14, NullPointerException messages also say exactly what was null. (It says <code>&lt;parameter1&gt;</code> here because the class was compiled without <code>-g</code>; an IDE build shows the name <code>s</code>.)</p>' })}`
      },
      {
        id: 'finally', title: 'finally: puzzles and exceptions to the rule',
        html: `<div data-widget="quiz" data-id="jm11b"></div>
${predict('m11-finret', code`
public class Main {
    static int a() { int x = 1; try { return x; } finally { x = 2; } }
    static int[] b() { int[] x = {1}; try { return x; } finally { x[0] = 2; } }
    @SuppressWarnings("finally")
    static int c() { try { throw new RuntimeException("lost"); } finally { return 3; } }
    static String d() {
        StringBuilder sb = new StringBuilder("d");
        try { sb.append("-try"); throw new IllegalStateException(); }
        catch (IllegalStateException e) { return sb.append("-catch").toString(); }
        finally { sb.append("-finally"); System.out.println(sb); }
    }
    public static void main(String[] args) {
        System.out.println(a() + " " + b()[0] + " " + c());
        System.out.println(d());
    }
}`, '<p><b>a:</b> the value 1 was saved before finally ran, so changing x has no effect. <b>b:</b> the saved value is a <i>reference</i>; the array it points to is changed. <b>c:</b> <code>return</code> in finally throws the exception away: nobody will ever know. <b>d:</b> <code>toString()</code> made its String before finally appended to the builder.</p>')}
<h3>Can finally fail to run?</h3>
<p>Yes, if the thread never gets there: <code>System.exit()</code>, the JVM crashing or being killed, an endless loop or deadlock in the try block, or a <b>daemon</b> thread when the program ends.</p>
${predict('m11-exit', code`
public class Main {
    public static void main(String[] args) {
        try {
            System.out.println("try");
            System.exit(0);
        } finally {
            System.out.println("finally");
        }
    }
}`, '<p><code>System.exit</code> does not return, so the finally block is never reached. Shutdown hooks do run.</p>')}
${predict('m11-finthrow', code`
public class Main {
    public static void main(String[] args) {
        try {
            try {
                throw new IllegalStateException("real problem");
            } finally {
                throw new IllegalArgumentException("from finally");
            }
        } catch (RuntimeException e) {
            System.out.println(e.getMessage() + " " + e.getCause() + " " + e.getSuppressed().length);
        }
    }
}`, '<p>An exception thrown in <code>finally</code> <b>replaces</b> the first one completely. The real problem is lost, with no trace. This happened constantly when <code>close()</code> was called in finally. try-with-resources was invented to fix it.</p>')}`
      },
      {
        id: 'twr', title: 'try-with-resources and suppressed exceptions',
        html: `<p>Anything that implements <code>AutoCloseable</code> can be declared in the parentheses. It is closed automatically, however the block ends.</p>
${run('m11-twr', code`
class Res implements AutoCloseable {
    private final String name;
    Res(String name) { this.name = name; System.out.println("open " + name); }
    void use(boolean fail) { if (fail) throw new IllegalStateException("use failed"); System.out.println("using " + name); }
    @Override public void close() { System.out.println("close " + name); throw new IllegalArgumentException("close " + name + " failed"); }
}
public class Main {
    public static void main(String[] args) {
        try (Res a = new Res("A"); Res b = new Res("B")) {
            b.use(true);
        } catch (IllegalStateException e) {
            System.out.println("caught: " + e.getMessage());
            for (Throwable s : e.getSuppressed()) System.out.println("  suppressed: " + s.getMessage());
        } finally {
            System.out.println("finally");
        }
    }
}`, { note: '<p>The first exception stays the main one, and failures while closing are attached to it as <b>suppressed</b> exceptions. Nothing is lost. Resources close in reverse order, <b>before</b> catch and finally run.</p>' })}
<div data-widget="quiz" data-id="jm11c"></div>
<ul><li>A resource that is <code>null</code> is skipped silently.</li><li>Since Java 9 you can use an existing effectively final variable: <code>try (reader) { … }</code>.</li><li><code>Closeable</code> (for I/O) extends <code>AutoCloseable</code>; its <code>close</code> throws only <code>IOException</code>.</li></ul>`
      },
      {
        id: 'throwing', title: 'throw, throws, and custom exceptions',
        html: `<div class="table-wrap"><table><tr><th></th><th><code>throw</code></th><th><code>throws</code></th></tr>
<tr><td>What</td><td>a statement: throws one object now</td><td>part of the method header: says what may come out</td></tr>
<tr><td>Followed by</td><td>an object: <code>throw new X("…");</code></td><td>class names: <code>throws IOException, SQLException</code></td></tr>
<tr><td>Where</td><td>inside a body</td><td>after the parameter list</td></tr></table></div>
${run('m11-custom', code`
class InsufficientFundsException extends Exception {          // checked: the caller must have a plan
    private final double missing;
    InsufficientFundsException(double missing) {
        super("missing " + missing);
        this.missing = missing;
    }
    double missing() { return missing; }
}
class PaymentException extends RuntimeException {              // unchecked wrapper that keeps the cause
    PaymentException(String msg, Throwable cause) { super(msg, cause); }
}
class Account {
    private double balance;
    Account(double b) { balance = b; }
    void withdraw(double amt) throws InsufficientFundsException {
        if (amt <= 0) throw new IllegalArgumentException("amount must be positive: " + amt);   // caller's bug
        if (amt > balance) throw new InsufficientFundsException(amt - balance);                 // normal business case
        balance -= amt;
    }
}
public class Main {
    static void pay(Account a, double amt) {
        try { a.withdraw(amt); System.out.println("paid " + amt); }
        catch (InsufficientFundsException e) { throw new PaymentException("payment of " + amt + " failed", e); }
    }
    public static void main(String[] args) {
        Account a = new Account(100);
        pay(a, 60);
        try { pay(a, 60); }
        catch (PaymentException e) {
            System.out.println(e.getMessage() + " because " + e.getCause().getMessage());
            if (e.getCause() instanceof InsufficientFundsException f) System.out.println("please add " + f.missing());
        }
        try { pay(a, -1); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
    }
}`, { note: '<p>Write a custom exception when callers need to <b>react differently</b> to it, or need extra data such as <code>missing()</code>. Otherwise use a standard one: <code>IllegalArgumentException</code> for bad input, <code>IllegalStateException</code> for a call at the wrong time, <code>UnsupportedOperationException</code>, <code>NoSuchElementException</code>.</p>' })}
<h3>Good habits</h3>
<div class="table-wrap"><table><tr><th>Do</th><th>Do not</th></tr>
<tr><td>catch only where you can <b>do</b> something about it</td><td><code>catch (Exception e) {}</code>: the bug vanishes and appears somewhere else later</td></tr>
<tr><td>pass the cause: <code>new X("…", e)</code></td><td><code>throw new X(e.getMessage())</code>: the original stack trace is gone</td></tr>
<tr><td>log <b>or</b> rethrow</td><td>log <b>and</b> rethrow at every level: one error, ten log entries</td></tr>
<tr><td>put values in the message: “age must be ≥ 0, was −5”</td><td>“invalid input”</td></tr>
<tr><td>check arguments first (“fail fast”)</td><td>fail halfway, leaving the object half changed</td></tr>
<tr><td>use <code>if</code> for expected situations</td><td>use exceptions as a loop exit or a normal branch</td></tr>
<tr><td>restore the flag: <code>Thread.currentThread().interrupt()</code></td><td>swallow <code>InterruptedException</code></td></tr></table></div>
${note('What an exception costs', `<p>The expensive part is <b>creating</b> it: <code>fillInStackTrace()</code> walks the whole call stack. A try block that does not throw costs practically nothing: the compiler only adds a row to the method’s <b>exception table</b> (from, to, handler, type), which the JVM reads when something is thrown.</p>`)}`
      },
      {
        id: 'drills', title: '🎯 Predict-the-output drills',
        html: `${predict('m11-d1', code`
public class Main {
    static void f(int n) {
        try {
            System.out.print("A");
            if (n == 1) throw new IllegalArgumentException();
            if (n == 2) throw new Error("e");
            System.out.print("B");
        } catch (IllegalArgumentException e) {
            System.out.print("C");
        } catch (RuntimeException e) {
            System.out.print("D");
        } finally {
            System.out.print("E");
        }
        System.out.print("F ");
    }
    public static void main(String[] args) {
        f(0);
        f(1);
        try { f(2); } catch (Throwable t) { System.out.println(t.getMessage()); }
    }
}`, '<p>f(0): ABEF. f(1): ACEF; only one catch runs, and the code after the try statement continues. f(2): an Error is not a RuntimeException, so nothing catches it: AE, then the method ends <b>without F</b>.</p>')}
${predict('m11-d2', code`
public class Main {
    public static void main(String[] args) {
        try {
            try {
                Object o = "x";
                Integer i = (Integer) o;
            } catch (ClassCastException e) {
                System.out.println("inner");
                throw new RuntimeException("again");
            } catch (RuntimeException e) {
                System.out.println("sibling");
            } finally {
                System.out.println("inner finally");
            }
            System.out.println("after");
        } catch (RuntimeException e) {
            System.out.println("outer " + e.getMessage());
        }
    }
}`, '<p>The exception thrown in the first catch is not seen by its sibling. It leaves the inner try (finally runs first) and the outer catch takes it. “after” is skipped.</p>')}
${predict('m11-d3', code`
public class Main {
    static int depth = 0;
    static void down() { depth++; down(); }
    public static void main(String[] args) {
        try { down(); }
        catch (StackOverflowError e) { System.out.println("overflow, deep enough: " + (depth > 500)); }
        try { throw null; }
        catch (NullPointerException e) { System.out.println("throw null -> NPE"); }
        try { int[] a = new int[2]; a[2] = 1 / 0; }
        catch (ArithmeticException | ArrayIndexOutOfBoundsException e) { System.out.println(e.getMessage()); }
        System.out.println(1.0 / 0);
    }
}`, '<p>Catching an Error is possible but rarely wise. <code>throw null</code> throws a NullPointerException. In <code>a[2] = 1 / 0</code> the right side is computed before the array access is checked, so the division fails first. Floating-point division by zero gives Infinity, with no exception.</p>')}
${predict('m11-d4', code`
class A {
    A() throws Exception { System.out.println("A"); throw new Exception("from A"); }
}
class B extends A {
    B() throws Exception { System.out.println("B"); }
}
public class Main {
    static int count = 0;
    static boolean check() { count++; if (count < 3) throw new IllegalStateException(); return true; }
    public static void main(String[] args) {
        B b = null;
        try { b = new B(); } catch (Exception e) { System.out.println(e.getMessage() + " " + b); }
        while (true) {
            try { if (check()) break; }
            catch (IllegalStateException e) { continue; }
            finally { System.out.println("finally " + count); }
        }
    }
}`, '<p>If a constructor throws, no reference is assigned: b stays null. A child constructor must declare the parent’s checked exceptions, because it cannot catch what <code>super()</code> throws. And <code>finally</code> runs even when the block is left by <code>continue</code> or <code>break</code>.</p>')}
${predict('m11-d5', code`
public class Main {
    static void risky() throws Exception { throw new Exception("x"); }
    public static void main(String[] args) {
        Runnable r = () -> risky();
        r.run();
    }
}`, '<p>“unreported exception Exception; must be caught or declared to be thrown”. <code>Runnable.run()</code> declares no checked exceptions, so the lambda cannot let one out. Catch it inside, or use <code>Callable</code>, whose <code>call()</code> declares <code>throws Exception</code>.</p>', { ce: true })}
${predict('m11-d6', code`
public class Main {
    static int f() {
        int i = 0;
        try {
            i = 1;
            return i;
        } catch (Exception e) {
            i = 2;
            return i;
        } finally {
            i = 3;
            System.out.println("i=" + i);
        }
    }
    public static void main(String[] args) {
        System.out.println(f());
        for (int k = 0; k < 2; k++) {
            try { if (k == 0) continue; System.out.println("k=" + k); }
            finally { System.out.println("f" + k); }
        }
    }
}`, '<p>The return value 1 is saved before finally changes the variable to 3.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Can finally fail to execute?', `<p>Yes: <code>System.exit()</code> or <code>Runtime.halt()</code>, a JVM crash or a killed process, an infinite loop or deadlock before it, or a daemon thread stopped because the program ended. Otherwise it always runs, also after <code>return</code>, <code>break</code> and <code>continue</code>.</p>`)}
${iq('Can you have try without catch?', `<p>Yes: <code>try–finally</code>, and try-with-resources with neither. A plain <code>try</code> alone does not compile.</p>`)}
${iq('Can you catch multiple exceptions in one catch block?', `<p>Yes, since Java 7: <code>catch (IOException | SQLException e)</code>. The alternatives must not be subclasses of one another, and <code>e</code> cannot be reassigned. Its type is their closest common supertype.</p>`)}
${iq('What happens when an exception is thrown inside finally?', `<p>It replaces the exception (or the return value) that was on its way, and the original is lost. With try-with-resources, exceptions from <code>close()</code> are added as suppressed instead. If you must do risky work in finally, wrap it in its own try/catch.</p>`)}
${iq('Checked vs unchecked exceptions? Which should a custom exception be?', `<p>Checked exceptions must be handled or declared; they are for problems a correct program can meet and the caller can handle. Unchecked ones extend RuntimeException and usually mean a bug. For custom exceptions many teams, and frameworks such as Spring, prefer unchecked, because checked ones spread <code>throws</code> through every layer and do not work well with lambdas. Choose checked when the direct caller really must react.</p>`, ['Is Error checked? (No.)', 'Why did later languages (C#, Kotlin) leave out checked exceptions?'])}
${iq('throw vs throws? final, finally, finalize?', `<p><code>throw</code> throws one object. <code>throws</code> declares what a method may let out. <code>final</code> prevents change, <code>finally</code> is the block that always runs, <code>finalize()</code> is a deprecated cleanup method.</p>`)}
${iq('What are the overriding rules for exceptions?', `<p>An overriding method may not declare new or broader <b>checked</b> exceptions than the parent. Narrower, fewer or none is fine. Unchecked ones are free. Constructors are the opposite: a child constructor must declare at least what the parent constructor throws.</p>`)}
${iq('NoClassDefFoundError vs ClassNotFoundException?', `<p><code>ClassNotFoundException</code> is a checked exception: code asked for a class by name (<code>Class.forName</code>) and it is not on the class path. <code>NoClassDefFoundError</code> is an error: the class was there at compile time but is missing at run time, <b>or</b> its static initialisation failed earlier.</p>`)}
${iq('What is a suppressed exception?', `<p>An exception thrown by <code>close()</code> in try-with-resources while another one is already on its way. It is attached to the main one and available through <code>getSuppressed()</code>. You can add one yourself with <code>addSuppressed</code>.</p>`)}
${iq('How would you handle exceptions in a REST API or a layered application?', `<p>Let them travel to one central place. Lower layers wrap technical exceptions in meaningful ones and keep the cause (<code>SQLException</code> → <code>OrderNotFoundException</code> or <code>DataAccessException</code>). The top layer (in Spring, <code>@ControllerAdvice</code>) maps them to a status code, logs once with the stack trace, and never shows internal details to the user.</p>`)}
${iq('Should you catch Throwable or Exception?', `<p><code>Throwable</code> includes OutOfMemoryError and others you cannot repair, so almost never. <code>Exception</code> is acceptable at the outer edge (a thread’s main loop, a request handler), where you log and carry on with the next task. Elsewhere, catch specific types.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m11-p-input', 'Read numbers until they are valid', `<p>Read an age from the user. Ask again when it is not a number or not between 0 and 150. Give up after 3 bad tries, or when the input ends.</p>`, code`
import java.util.*;

class TooManyAttemptsException extends Exception {
    TooManyAttemptsException(int n, Throwable last) { super("gave up after " + n + " attempts", last); }
}
public class Main {
    static int parseAge(String s) {
        int age;
        try { age = Integer.parseInt(s.strip()); }
        catch (NumberFormatException e) { throw new IllegalArgumentException("not a number: '" + s + "'", e); }
        if (age < 0 || age > 150) throw new IllegalArgumentException("out of range: " + age);
        return age;
    }
    static int readAge(Scanner in, int max) throws TooManyAttemptsException {
        IllegalArgumentException last = null;
        for (int i = 1; i <= max; i++) {
            if (!in.hasNextLine()) throw new NoSuchElementException("input ended");
            try { return parseAge(in.nextLine()); }
            catch (IllegalArgumentException e) { last = e; System.out.println("try " + i + ": " + e.getMessage()); }
        }
        throw new TooManyAttemptsException(max, last);
    }
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        try {
            System.out.println("age " + readAge(in, 3));
            System.out.println("age " + readAge(in, 3));
        } catch (TooManyAttemptsException e) {
            System.out.println(e.getMessage() + ", last: " + e.getCause().getMessage());
        }
    }
}`, { num: 'P1', sub: 'retry loop, translation, cause', level: 'basic', stdin: `abc
200
 21
-1
x
9.5`, explain: '<p>Parsing is separate from asking, so it can be tested without a user. <code>nextLine</code> + <code>parseInt</code> avoids the classic endless loop with <code>nextInt()</code>, which leaves the bad text in the scanner after an <code>InputMismatchException</code>.</p>' })}
${prob('m11-p-retry', 'A reusable retry helper', `<p>Write <code>retry(times, action)</code>: run an action that may throw, try again on failure, and finally throw the last exception with the earlier ones attached. Do not retry on <code>IllegalArgumentException</code>.</p>`, code`
import java.util.concurrent.Callable;

public class Main {
    static <T> T retry(int times, Callable<T> action) throws Exception {
        if (times < 1) throw new IllegalArgumentException("times must be >= 1");
        Exception last = null;
        for (int i = 1; i <= times; i++) {
            try {
                return action.call();
            } catch (IllegalArgumentException e) {
                throw e;                                   // trying again cannot help
            } catch (Exception e) {
                System.out.println("attempt " + i + " failed: " + e.getMessage());
                if (last != null) e.addSuppressed(last);
                last = e;
            }
        }
        throw last;
    }
    static int calls = 0;
    static String flaky(int failures) throws java.io.IOException {
        if (++calls <= failures) throw new java.io.IOException("timeout #" + calls);
        return "data";
    }
    public static void main(String[] args) throws Exception {
        System.out.println(retry(3, () -> flaky(2)));
        calls = 0;
        try { retry(2, () -> flaky(5)); }
        catch (java.io.IOException e) { System.out.println(e.getMessage() + " suppressed " + e.getSuppressed()[0].getMessage()); }
        try { retry(5, () -> { throw new IllegalArgumentException("bad url"); }); }
        catch (IllegalArgumentException e) { System.out.println("no retry: " + e.getMessage()); }
    }
}`, { num: 'P2', sub: 'Callable, suppressed, deciding what to retry', level: 'medium', hint: '<p><code>Callable</code> may throw any Exception; <code>Supplier</code> may not.</p>', explain: '<p>The specific catch must come first. Real versions also wait between attempts (longer each time, “exponential backoff”) and must only retry operations that are safe to repeat.</p>' })}
${prob('m11-p-pool', 'Your own AutoCloseable', `<p>Write a timer or transaction that can be used in try-with-resources: <code>commit()</code> marks success, and <code>close()</code> rolls back if there was no commit. Closing twice must be harmless.</p>`, code`
import java.util.*;

class Transaction implements AutoCloseable {
    private final List<String> db;
    private final List<String> pending = new ArrayList<>();
    private boolean done;
    Transaction(List<String> db) { this.db = db; }
    void insert(String row) {
        if (done) throw new IllegalStateException("transaction already finished");
        pending.add(row);
    }
    void commit() { db.addAll(pending); done = true; System.out.println("commit " + pending); }
    @Override public void close() {                      // no "throws Exception": easier for callers
        if (done) return;                                // idempotent
        done = true;
        System.out.println("rollback " + pending);
    }
}
public class Main {
    static void save(List<String> db, String... rows) {
        try (Transaction t = new Transaction(db)) {
            for (String r : rows) {
                if (r.isBlank()) throw new IllegalArgumentException("blank row");
                t.insert(r);
            }
            t.commit();
        }
    }
    public static void main(String[] args) {
        List<String> db = new ArrayList<>();
        save(db, "a", "b");
        try { save(db, "c", " "); } catch (IllegalArgumentException e) { System.out.println("error: " + e.getMessage()); }
        System.out.println(db);
    }
}`, { num: 'P3', sub: 'try-with-resources, all or nothing', level: 'medium', explain: '<p>Whatever goes wrong before <code>commit()</code>, <code>close()</code> runs and nothing is half saved. Leaving <code>throws</code> out of <code>close()</code> means callers need no catch. JDBC transactions follow the same shape.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Draw the hierarchy and place ten exceptions in it.</li>
<li>Trace any try/catch/finally, including nested ones, on paper.</li>
<li>Explain why <code>return</code> or <code>throw</code> in finally is dangerous.</li>
<li>Give four situations in which finally does not run.</li>
<li>Explain the closing order and suppressed exceptions.</li>
<li>Write a custom exception with a cause and extra data, and defend checked or unchecked.</li>
<li>Read a stack trace with “Caused by” and point at the line to fix.</li></ul>
<p>The four exception traps on the <a href="#/mastery">roadmap</a> are answered in the interview section.</p>
${J.doneButton('jm-11')}`
      }
    ]
  });
})();

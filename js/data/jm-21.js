// Java Mastery · Module 21: JVM architecture and class loading.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm21a = { q: '<p>Which of these does <b>not</b> initialise class <code>A</code>?</p>', opts: ['<code>new A()</code>', 'calling a static method of A', '<code>A[] arr = new A[5];</code>', '<code>Class.forName("A")</code>'], ans: 2, why: '<p>Creating an array of A creates no A object, so the static initialiser does not run. Also harmless: <code>A.class</code>, and reading a compile-time constant such as <code>static final int X = 5</code>.</p>' };
  Qz.jm21b = { q: '<p>You write your own class <code>java.lang.String</code> and put it on the class path. What happens to ordinary code that uses String?</p>', opts: ['it uses your class', 'it uses the JDK class', 'it picks one at random', 'the JVM merges them'], ans: 1, why: '<p>Loaders ask their parent first, so the bootstrap loader answers with the real String. This is a security feature: nobody can replace core classes from the class path. (The compiler also refuses: the package <code>java.lang</code> belongs to the module java.base.)</p>' };
  Qz.jm21c = { q: '<p>Where do objects, local variables and class metadata live?</p>', opts: ['heap, stack, metaspace', 'stack, heap, heap', 'heap, heap, stack', 'metaspace, stack, heap'], ans: 0, why: '<p>Objects: heap (shared). Local variables: the frame of the method on the thread’s stack. Class metadata: metaspace, in native memory. A <b>static field</b> is stored on the heap, as part of the Class object.</p>' };

  page('jm-21', {
    title: 'Module 21 · JVM architecture and class loading',
    intro: `<p>Module 1 gave the outline: source → bytecode → JVM. Now we open the JVM. This explains many things you have already met: the order of static blocks, StackOverflowError, and why Java gets faster while it runs.</p>
${note('By the end you can explain', `<ul><li>the three parts of the JVM</li><li>loading, linking, initialisation, and what triggers each</li><li>class loaders and parent delegation</li><li>the runtime data areas: heap, stacks, metaspace</li><li>what a stack frame contains, and how bytecode uses it</li><li>interpreter, C1, C2, and typical optimisations</li></ul>`)}`,
    sections: [
      {
        id: 'overview', title: 'The big picture',
        html: `<pre class="out diagram">            Main.class
                │
   ┌────────────▼─────────────┐
   │ 1. CLASS LOADING         │  load → link → initialise
   └────────────┬─────────────┘
   ┌────────────▼─────────────┐
   │ 2. RUNTIME DATA AREAS    │
   │  shared:  heap, metaspace│
   │  per thread:  stack, pc, │
   │               native st. │
   └────────────┬─────────────┘
   ┌────────────▼─────────────┐
   │ 3. EXECUTION ENGINE      │  interpreter, JIT (C1, C2), GC
   └────────────┬─────────────┘
                ▼
     native libraries, through JNI</pre>`
      },
      {
        id: 'loading', title: 'Loading, linking, initialisation',
        html: `<ol><li><b>Loading:</b> find the bytes and create a <code>Class</code> object.</li>
<li><b>Linking:</b>
<ul><li><i>Verification:</i> is this valid, safe bytecode? (Otherwise VerifyError.)</li><li><i>Preparation:</i> static fields get memory and <b>default</b> values (0, false, null).</li><li><i>Resolution:</i> names become direct references. May happen later, at first use.</li></ul></li>
<li><b>Initialisation:</b> static initialisers and static blocks run, top to bottom, the superclass first. <b>Exactly once</b>, protected by a lock.</li></ol>
<p>Initialisation is <b>lazy</b>: it happens at the first <code>new</code>, static method call, or access to a static field that is not a constant.</p>
<div data-widget="quiz" data-id="jm21a"></div>
${predict('m21-init', code`
class Parent {
    static final int CONST = 7;
    static final Integer BOXED = 8;
    static int inherited = 5;
    static { System.out.println("Parent init"); }
}
class Child extends Parent {
    static { System.out.println("Child init"); }
    static void hi() { System.out.println("hi"); }
}
public class Main {
    public static void main(String[] args) throws Exception {
        System.out.println(Parent.CONST);
        Child[] arr = new Child[2];
        System.out.println(Child.class.getSimpleName());
        System.out.println("nothing initialised so far");
        System.out.println(Child.inherited);
        System.out.println("---");
        Child.hi();
        System.out.println(Child.BOXED);
    }
}`, '<p><code>CONST</code> was copied into Main by javac. <code>Child.inherited</code> is declared in Parent, so only <b>Parent</b> is initialised: what counts is the class that declares the field. <code>hi()</code> then initialises Child. <code>BOXED</code> is not a compile-time constant (it is an Integer), so reading it needs initialisation, but Parent was already done.</p>')}
${predict('m21-prep', code`
public class Main {
    static Main instance = new Main();
    static int a = 5;
    static int b;
    int seenA;
    Main() { seenA = a; a++; b++; }
    public static void main(String[] args) {
        System.out.println(instance.seenA + " " + a + " " + b);
    }
}`, '<p>Preparation: instance = null, a = 0, b = 0. Then top to bottom: the constructor sees a = 0, makes a = 1 and b = 1. Next, <code>a = 5</code> overwrites the 1. <code>b</code> has no initialiser, so it stays 1. Result: 0 5 1.</p>')}
${run('m21-fail', code`
public class Main {
    static class Bad {
        static int x = Integer.parseInt("oops");
        static void hi() { }
    }
    public static void main(String[] args) {
        for (int i = 1; i <= 2; i++)
            try { Bad.hi(); }
            catch (Throwable t) { System.out.println(i + ": " + t.getClass().getSimpleName() + (t instanceof ExceptionInInitializerError ? " <- " + t.getCause().getClass().getSimpleName() : "")); }
        try { Class.forName("com.example.Missing"); }
        catch (ClassNotFoundException e) { System.out.println("3: " + e); }
    }
}`, { note: '<p>The first failure gives the real cause. Every later use gives <b>NoClassDefFoundError</b>, which is misleading in a log: search for the <b>first</b> error. ClassNotFoundException is different: you asked for a class by name and no loader found it.</p>' })}`
      },
      {
        id: 'loaders', title: 'Class loaders and parent delegation',
        html: `<div class="table-wrap"><table><tr><th>Loader</th><th>Loads</th></tr><tr><td><b>Bootstrap</b> (native, shown as null)</td><td>core classes: java.base and others</td></tr><tr><td><b>Platform</b> (before Java 9: “extension”)</td><td>other JDK modules, such as java.sql</td></tr><tr><td><b>Application</b> (“system”)</td><td>your class path</td></tr></table></div>
<p><b>Parent delegation:</b> a loader asks its parent first and looks itself only if the parent finds nothing. So core classes cannot be replaced, and each is loaded once.</p>
<div data-widget="quiz" data-id="jm21b"></div>
${run('m21-loaders', code`
public class Main {
    public static void main(String[] args) throws Exception {
        System.out.println(String.class.getClassLoader());                    // bootstrap
        System.out.println(java.sql.Connection.class.getClassLoader().getName());
        ClassLoader app = Main.class.getClassLoader();
        System.out.println(app.getName() + " -> " + app.getParent().getName() + " -> " + app.getParent().getParent());
        byte[] bytes;
        try (var in = Main.class.getResourceAsStream("Plug.class")) { bytes = in.readAllBytes(); }
        class Loader extends ClassLoader {
            Class<?> make(String name) { return defineClass(name, bytes, 0, bytes.length); }
        }
        Class<?> one = new Loader().make("Plug"), two = new Loader().make("Plug");
        System.out.println(one.getName().equals(two.getName()) + " " + (one == two) + " " + (one == Plug.class));
        var maker = one.getDeclaredConstructor();
        maker.setAccessible(true);                           // another loader also means another package
        System.out.println(maker.newInstance() instanceof Plug);
    }
}
class Plug { public Plug() { } }`, { note: '<p>A class is identified by its name <b>and its loader</b>. That is why you may see the confusing message “class Plug cannot be cast to class Plug”. Application servers use this to run two versions of a library side by side, and tools use it to reload code.</p>' })}`
      },
      {
        id: 'areas', title: 'Runtime data areas and stack frames',
        html: `<div class="table-wrap"><table><tr><th>Area</th><th>Holds</th><th>Per</th><th>When full</th></tr>
<tr><td><b>Heap</b></td><td>objects, arrays, static fields, string pool</td><td>JVM</td><td>OutOfMemoryError: Java heap space</td></tr>
<tr><td><b>Metaspace</b> (native; “PermGen” before Java 8)</td><td>class metadata, methods, constant pools</td><td>JVM</td><td>OutOfMemoryError: Metaspace</td></tr>
<tr><td><b>JVM stack</b></td><td>one frame per method call</td><td>thread</td><td>StackOverflowError</td></tr>
<tr><td><b>PC register</b></td><td>address of the current instruction</td><td>thread</td><td>–</td></tr>
<tr><td><b>Native method stack</b></td><td>calls into C or C++</td><td>thread</td><td>StackOverflowError</td></tr></table></div>
<div data-widget="quiz" data-id="jm21c"></div>
<p>A <b>stack frame</b> has a <b>local variable array</b> (slot 0 is <code>this</code> in instance methods), an <b>operand stack</b> for calculations, and a link to the class’s constant pool. The JVM is a <b>stack machine</b>: it has no registers in its bytecode.</p>
<pre class="out">static int f(int a, int b) { return a + b * 2; }     // javap -c

 0: iload_0      push a                stack: a
 1: iload_1      push b                stack: a b
 2: iconst_2     push 2                stack: a b 2
 3: imul         multiply top two      stack: a 2b
 4: iadd         add top two           stack: a+2b
 5: ireturn      return the top</pre>
${run('m21-depth', code`
public class Main {
    static int depth;
    static void down() { depth++; down(); }
    public static void main(String[] args) throws Exception {
        try { down(); } catch (StackOverflowError e) { System.out.println("overflow, more than 1000 calls deep: " + (depth > 1000)); }
        int small = depth; depth = 0;
        Thread big = new Thread(null, () -> { try { down(); } catch (StackOverflowError e) { } }, "big", 256L << 20);
        big.start(); big.join();
        System.out.println("a 256 MB stack goes deeper: " + (depth > small));
        System.out.println("main continues: only the stack was full, and it is empty again");
    }
}`, { note: '<p>The stack size is set with <code>-Xss</code>, or per thread as here. The exact depth depends on the size of the frames and on whether the method has been compiled, so it changes from run to run.</p>' })}`
      },
      {
        id: 'engine', title: 'The execution engine: why Java gets faster',
        html: `<p>A method starts in the <b>interpreter</b>. The JVM counts calls and loops. Hot methods are compiled to machine code: first quickly by <b>C1</b>, which also collects data about types and branches, then by <b>C2</b> with strong optimisation. This is <b>tiered compilation</b>.</p>
<ul><li><b>Inlining:</b> put the body of a small method into its caller. The most important one, since it makes all others possible. It is why getters cost nothing.</li>
<li><b>Escape analysis:</b> if an object never leaves the method, its fields can be kept in registers and the object is never created.</li>
<li><b>Devirtualisation:</b> if only one implementation of a method has been loaded, call it directly.</li>
<li><b>Lock elimination, loop unrolling, dead-code removal.</b></li>
<li><b>Deoptimisation:</b> if an assumption turns out wrong (a second subclass is loaded), the JVM goes back to the interpreter and compiles again.</li></ul>
${trap('Measuring time with a simple loop', `<p>The first rounds are slow (interpreter), and the compiler may remove work whose result you never use. So <code>System.nanoTime()</code> around a loop often measures nothing real. Use <b>JMH</b> for small benchmarks: it warms up, repeats, and stops the compiler from cheating.</p>`)}
${tip('Useful switches', `<p><code>javap -c -v Main</code> shows bytecode. <code>-verbose:class</code> lists loaded classes. <code>-XX:+PrintCompilation</code> shows the JIT at work. <code>-Xint</code> turns the JIT off, to see how much it does.</p>`)}`
      },
      {
        id: 'drills', title: '🎯 Drills: predict the output', html: `<p>Write the output on paper first. Then open the answer.</p>
${predict('m21-d1', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        System.out.println(int[].class.getName() + " " + String[][].class.getName() + " " + int.class);
        System.out.println(new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass());
        System.out.println(int.class == Integer.TYPE ? "same" : "different");
        System.out.println(Integer.class.getSuperclass().getSimpleName() + " " + int[].class.getSuperclass().getSimpleName() + " " + Runnable.class.getSuperclass());
    }
}`, '<p>Arrays have real classes with strange names: <code>[I</code> is an array of int. Generic types share <b>one</b> class because of erasure. Even an int array extends Object. An interface has no superclass.</p>')}
${predict('m21-d2', code`
interface Loud { int X = Main.say("Loud.X"); }
class Impl implements Loud { static { Main.say("Impl"); } }
public class Main {
    static int say(String s) { System.out.println(s); return 1; }
    static class Lazy { static { say("Lazy"); } static final String NAME = "constant"; static String name = "field"; }
    static { say("Main"); }
    public static void main(String[] args) {
        say("start");
        new Impl();
        System.out.println(Lazy.NAME);
        System.out.println(Lazy.name);
        System.out.println(Impl.X);
    }
}`, '<p>Main is initialised before <code>main</code> runs. Initialising a class does <b>not</b> initialise its interfaces (unless they have default methods). <code>Lazy.NAME</code> is a constant that was copied into Main; <code>Lazy.name</code> needs the class. <code>Impl.X</code> belongs to Loud, which wakes up only now.</p>')}
${predict('m21-d3', code`
public class Main {
    static int f(int n) { return n <= 1 ? 1 : n * f(n - 1); }
    static void change(int a, int[] b, StringBuilder c) { a = 9; b[0] = 9; c.append("!"); c = new StringBuilder("lost"); }
    public static void main(String[] args) {
        int a = 1; int[] b = {1}; StringBuilder c = new StringBuilder("hi");
        change(a, b, c);
        System.out.println(a + " " + b[0] + " " + c);
        System.out.println(f(5) + " with 5 frames on the stack at most");
    }
}`, '<p>Each call gets a new frame with <b>copies</b> of the arguments. The copy of a reference points to the same heap object, so changes to the object are visible, and assigning a new object to the copy is not. The frame disappears on return.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Explain the JVM architecture.', `<p>Three parts. The <b>class loader subsystem</b> loads, links and initialises classes. The <b>runtime data areas</b>: heap and metaspace shared by all threads; stack, PC register and native stack per thread. The <b>execution engine</b>: interpreter, JIT compilers and garbage collector, plus JNI for native code.</p>`)}
${iq('What are the phases of class loading?', `<p>Loading (bytes → Class object), linking (verify, prepare with default values, resolve), initialisation (static code runs once, superclass first). Initialisation is lazy.</p>`, ['When is a class initialised? What does not count?', 'Is it thread-safe? (Yes. The holder singleton depends on that.)'])}
${iq('What is parent delegation, and why?', `<p>A loader asks its parent before looking itself. It protects core classes from being replaced and avoids loading twice. Some containers break it on purpose, so that each web application can have its own library versions.</p>`)}
${iq('ClassNotFoundException vs NoClassDefFoundError?', `<p>ClassNotFoundException is checked: you asked for a class by name (<code>Class.forName</code>) and it is not there. NoClassDefFoundError is an Error: the class was there at compile time but cannot be used now, because it is missing or because its static initialiser failed earlier.</p>`)}
${iq('Stack vs heap?', `<p>Stack: per thread, frames with local variables and references, freed when the method returns, small. Heap: shared, all objects, cleaned by the GC, large. <code>Person p = new Person()</code>: p is on the stack, the object on the heap.</p>`, ['Where is a static variable? (On the heap, with the Class object.)', 'Where are an object’s primitive fields? (In the object, on the heap.)', 'Can objects ever avoid the heap? (Effectively yes: escape analysis.)'])}
${iq('Is Java compiled or interpreted?', `<p>Both. javac compiles to bytecode; the JVM interprets it, and compiles hot parts to machine code while running. It can use what it learns at run time, so long-running Java can come close to C++ speed.</p>`)}
${iq('What replaced PermGen, and why?', `<p>Metaspace, in Java 8. PermGen had a fixed maximum inside the JVM’s own memory and often overflowed. Metaspace uses native memory and grows as needed (limit it with <code>-XX:MaxMetaspaceSize</code>). Strings had already moved to the heap in Java 7.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m21-p-vm', 'A tiny stack machine', `<p>Write an interpreter for a small bytecode: <code>PUSH n, LOAD i, STORE i, ADD, MUL, LT, JZ addr, JMP addr, PRINT, HALT</code>. Run a program that prints 5!.</p>`, code`
import java.util.*;

public class Main {
    enum Op { PUSH, LOAD, STORE, ADD, MUL, LT, JZ, JMP, PRINT, HALT }
    record Ins(Op op, int arg) { Ins(Op op) { this(op, 0); } }

    static void run(List<Ins> code) {
        int[] locals = new int[4];                      // the local variable array
        Deque<Integer> stack = new ArrayDeque<>();      // the operand stack
        int pc = 0, steps = 0;                          // the program counter
        while (true) {
            Ins i = code.get(pc++);
            steps++;
            switch (i.op()) {
                case PUSH -> stack.push(i.arg());
                case LOAD -> stack.push(locals[i.arg()]);
                case STORE -> locals[i.arg()] = stack.pop();
                case ADD -> stack.push(stack.pop() + stack.pop());
                case MUL -> stack.push(stack.pop() * stack.pop());
                case LT -> { int b = stack.pop(), a = stack.pop(); stack.push(a < b ? 1 : 0); }
                case JZ -> { if (stack.pop() == 0) pc = i.arg(); }
                case JMP -> pc = i.arg();
                case PRINT -> System.out.println(stack.pop());
                case HALT -> { System.out.println("halted after " + steps + " instructions"); return; }
            }
        }
    }
    public static void main(String[] args) {
        run(List.of(
            new Ins(Op.PUSH, 1), new Ins(Op.STORE, 0),                         // 0: result = 1
            new Ins(Op.PUSH, 1), new Ins(Op.STORE, 1),                         // 2: i = 1
            new Ins(Op.LOAD, 1), new Ins(Op.PUSH, 6), new Ins(Op.LT),          // 4: while (i < 6)
            new Ins(Op.JZ, 17),
            new Ins(Op.LOAD, 0), new Ins(Op.LOAD, 1), new Ins(Op.MUL), new Ins(Op.STORE, 0),   // 8: result *= i
            new Ins(Op.LOAD, 1), new Ins(Op.PUSH, 1), new Ins(Op.ADD), new Ins(Op.STORE, 1),   // 12: i++
            new Ins(Op.JMP, 4),                                                // 16
            new Ins(Op.LOAD, 0), new Ins(Op.PRINT), new Ins(Op.HALT)));        // 17
    }
}`, { num: 'P1', sub: 'what the interpreter does', level: 'advanced', hint: '<p>A loop: fetch the instruction at pc, increase pc, carry it out. Jumps just change pc.</p>', explain: '<p>This is the core of the JVM’s interpreter: fetch, decode, execute, with a frame made of locals and an operand stack. In LT, the order of the pops matters: the right operand is on top.</p>' })}
${prob('m21-p-order', 'Predict the whole start-up order', `<p>On paper first: static and instance blocks in parent and child, a static field that creates an object, and a method called from the parent’s constructor. Then run it.</p>`, code`
class Base {
    static { System.out.println("1 Base static"); }
    { System.out.println("3 Base instance block"); }
    Base() { System.out.println("4 Base constructor"); show(); }
    void show() { System.out.println("Base.show"); }
}
class Derived extends Base {
    static final Derived EARLY;
    static { System.out.println("2 Derived static begins"); EARLY = new Derived(); System.out.println("8 Derived static ends"); }
    int x = 42;
    { System.out.println("6 Derived instance block, x = " + x); }
    Derived() { System.out.println("7 Derived constructor"); }
    @Override void show() { System.out.println("5 show sees x = " + x); }
}
public class Main {
    public static void main(String[] args) {
        System.out.println("0 main");
        System.out.println(Derived.EARLY.x);
        System.out.println("--- second object");
        new Derived();
    }
}`, { num: 'P2', sub: 'initialisation order', level: 'medium', explain: '<p>The first object goes through steps 3 to 7 <b>inside</b> step 2: an object of Derived is created <b>while</b> Derived is still being initialised, which is legal in the same thread. The second object repeats 3 to 7 without any static step. <code>show()</code> runs before <code>x = 42</code>, so it sees 0: never call an overridable method from a constructor.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Draw the three parts of the JVM and fill in the details.</li>
<li>Name the phases of class loading and say what preparation does.</li>
<li>List what triggers initialisation and three things that do not.</li>
<li>Explain parent delegation and its security benefit.</li>
<li>Say where locals, objects, static fields and class metadata live.</li>
<li>Follow simple bytecode on an operand stack.</li>
<li>Explain what the JIT does and why naive benchmarks lie.</li></ul>
${J.doneButton('jm-21')}`
      }
    ]
  });
})();

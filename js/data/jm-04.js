// Java Mastery · Module 4: Methods, pass-by-value, overloading, varargs, recursion, stack and heap.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm4a = { q: '<p>Which of these is part of a Java method’s <b>signature</b> (the thing that must differ between overloads)?</p>', opts: ['The return type', 'The parameter names', 'The number, types and order of the parameters', 'The <code>throws</code> clause'], ans: 2, why: '<p>The signature is the method name plus the parameter types in order. Return type, parameter names, modifiers and <code>throws</code> are not part of it, so two methods that differ only in those are a “method is already defined” compile error.</p>' };
  Qz.jm4b = { q: '<p><code>static void swap(StringBuilder a, StringBuilder b) { StringBuilder t = a; a = b; b = t; }</code><br>After <code>swap(x, y)</code> in the caller, what has changed?</p>', opts: ['x and y now point to each other’s objects', 'Only x changed', 'Nothing: x and y still point to the same objects as before', 'It does not compile'], ans: 2, why: '<p>Java passes a <b>copy of each reference</b>. The method swaps its own copies a and b; the caller’s variables x and y are untouched. This is the cleanest proof that Java is pass-by-value, even for objects.</p>' };
  Qz.jm4c = { q: '<p>Overloads <code>m(long x)</code>, <code>m(Integer x)</code> and <code>m(int... x)</code> exist. Which runs for <code>m(5)</code>?</p>', opts: ['<code>m(long)</code>', '<code>m(Integer)</code>', '<code>m(int...)</code>', 'Ambiguous: compile error'], ans: 0, why: '<p>Resolution works in three phases and stops at the first phase that finds a match: (1) exact match or <b>widening</b>, no boxing, no varargs; (2) allow boxing/unboxing; (3) allow varargs. int → long is widening, so phase 1 succeeds and the others are never considered.</p>' };
  Qz.jm4d = { q: '<p>A recursive method has no base case. What happens when it is called?</p>', opts: ['The compiler rejects it', 'It loops forever like <code>while (true)</code>', 'Each call pushes a stack frame until the thread’s stack is full, then <code>StackOverflowError</code> is thrown', 'The JVM turns it into a loop (tail-call optimisation)'], ans: 2, why: '<p>javac does not check for termination. Each call needs a new frame on the thread’s stack (default size around 512 KB–1 MB, set with <code>-Xss</code>), and when it runs out the JVM throws <code>StackOverflowError</code>, an <code>Error</code>, not an <code>Exception</code>. The HotSpot JVM does <b>not</b> do tail-call elimination.</p>' };

  page('jm-04', {
    title: 'Module 4 · Methods, pass-by-value, recursion, stack and heap',
    intro: `<p>Almost every Java interview contains the sentence “Java is always pass-by-value”, followed by a question designed to see whether you really understand it. This module explains what a method is to the compiler and to the JVM, why objects seem to be passed by reference but are not, how the compiler chooses between overloads (including the <code>null</code> and boxing puzzles), how varargs work, and what really happens on the call stack when a method, or a recursive method, runs.</p>
${note('By the end you can explain', `<ul><li>what a method signature is and what is not part of it</li><li>static vs instance methods, and why <code>this</code> is a hidden first parameter</li><li>pass-by-value for primitives <b>and</b> references, with a memory picture</li><li>the three phases of overload resolution, “most specific”, and the classic ambiguity errors</li><li>varargs: what they compile to and their traps</li><li>scope, shadowing and argument evaluation order</li><li>stack frames vs the heap, <code>StackOverflowError</code>, and how to design and trace recursion</li></ul>`)}`,
    sections: [
      {
        id: 'anatomy', title: 'Anatomy of a method',
        html: `${c(`public static int max(int a, int b) throws IllegalStateException {
//  ^      ^      ^   ^   ^^^^^^^^^^^^  ^^^^^^^^^^^^^^^^^^^^^^^^^^^
// access  |   return name parameters    exceptions it may throw
//      modifier type
    return a > b ? a : b;
}`)}
<div class="table-wrap"><table><tr><th>Part</th><th>In the signature?</th><th>Notes</th></tr>
<tr><td>name</td><td>✅</td><td>camelCase verb: <code>calculateTotal</code>, <code>isEmpty</code></td></tr>
<tr><td>parameter types, in order</td><td>✅</td><td><code>f(int, String)</code> and <code>f(String, int)</code> are different methods</td></tr>
<tr><td>return type</td><td>❌</td><td>you cannot overload on return type alone</td></tr>
<tr><td>parameter names</td><td>❌</td><td><code>f(int a)</code> and <code>f(int b)</code> are the same method</td></tr>
<tr><td>modifiers (<code>public</code>, <code>static</code>, <code>final</code>…)</td><td>❌</td><td>a static and an instance method with the same signature clash</td></tr>
<tr><td><code>throws</code> clause</td><td>❌</td><td>matters for overriding rules (Module 11), not for overloading</td></tr></table></div>
<div data-widget="quiz" data-id="jm4a"></div>
<ul><li>A non-<code>void</code> method must <b>return a value on every path</b> the compiler can see. A <code>void</code> method may use a bare <code>return;</code> to leave early.</li>
<li>The compiler does not evaluate your conditions. <code>if (x &gt; 0) return 1; else if (x &lt;= 0) return 0;</code> covers every int, but javac only sees an <code>if</code> with no final <code>else</code>, so it reports “missing return statement”.</li>
<li>Parameters are local variables that are initialised by the caller. Marking one <code>final</code> stops you reassigning it inside the method; it does not change anything for the caller.</li></ul>
${predict('m4-missing-return', code`
public class Main {
    static int sign(int x) {
        if (x > 0) return 1;
        else if (x < 0) return -1;
        else if (x == 0) return 0;
    }
    public static void main(String[] args) {
        System.out.println(sign(5));
    }
}`, '<p>Every int is covered, but javac does flow analysis, not maths: the last <code>else if</code> could (as far as it knows) be false, and then the method would fall off its end. Fix: make the last branch a plain <code>else</code>, or end with <code>return 0;</code>. The same rule is why a <code>while (true)</code> loop without a break needs no return after it (Module 3).</p>', { ce: true })}
${predict('m4-return-overload', code`
public class Main {
    static int parse(String s) { return Integer.parseInt(s); }
    static long parse(String s) { return Long.parseLong(s); }
    public static void main(String[] args) {
        System.out.println(parse("42"));
    }
}`, '<p>Both methods have the signature <code>parse(String)</code>. Return type is not part of it, so this is “method parse(String) is already defined”. The reason: a call like <code>parse("42");</code> used as a statement, which ignores the result, would give the compiler no way to choose.</p>', { ce: true })}`
      },
      {
        id: 'static', title: 'Static vs instance methods, and the hidden this',
        html: `<ul><li>A <b>static</b> method belongs to the class. It is called as <code>ClassName.method()</code> and has no <code>this</code>, so it cannot touch instance fields or call instance methods directly.</li>
<li>An <b>instance</b> method runs on an object. It receives that object as a hidden first argument, which is what <code>this</code> refers to.</li>
<li>From an instance method you can call static methods freely. From a static method (such as <code>main</code>) you need an object first: <code>new Main().helper()</code>.</li></ul>
${note('Bytecode proof: this is parameter 0', `<p>Compiling this class and running <code>javap -c -v Calc</code> (real output, trimmed):</p>
${c(`public class Calc {
    static int add(int a, int b) { int sum = a + b; return sum; }
    int scale(int x) { return x * 2; }
}`)}
<pre class="out">  static int add(int, int);
    descriptor: (II)I
    flags: (0x0008) ACC_STATIC
      stack=2, locals=3, args_size=2
         0: iload_0        // a
         1: iload_1        // b
         2: iadd
         3: istore_2       // sum
         4: iload_2
         5: ireturn

  int scale(int);
    descriptor: (I)I
      stack=2, locals=2, args_size=2
         0: iload_1        // x is slot 1 ...
         1: iconst_2
         2: imul
         3: ireturn        // ... because slot 0 holds this</pre>
<p><code>scale</code> declares one parameter but has <code>args_size=2</code>: slot 0 is <code>this</code>. Each frame’s size is fixed at compile time: <code>locals</code> is the number of local-variable slots (parameters included; long and double take two) and <code>stack</code> is the maximum depth of the operand stack.</p>`)}
${predict('m4-static-context', code`
public class Main {
    int count = 0;
    void increment() { count++; }
    public static void main(String[] args) {
        increment();
        System.out.println(count);
    }
}`, '<p>“non-static method increment() cannot be referenced from a static context”. <code>main</code> is static, so there is no object whose <code>count</code> should change. Fix: <code>Main m = new Main(); m.increment(); System.out.println(m.count);</code>. This is the most common beginner compile error in lab exams.</p>', { ce: true })}
${predict('m4-static-null', code`
public class Main {
    static String hello() { return "static method, no object needed"; }
    String hi() { return "instance method"; }
    public static void main(String[] args) {
        Main m = null;
        System.out.println(m.hello());
        try {
            System.out.println(m.hi());
        } catch (NullPointerException e) {
            System.out.println("NPE calling an instance method on null");
        }
    }
}`, '<p>A static call through a variable is compiled using only the variable’s <b>declared type</b>: <code>m.hello()</code> becomes <code>Main.hello()</code>, and m is never read, so null does not matter. An instance call needs the object, so it throws. IDEs warn about calling static methods through instances because it reads like polymorphism but is not (static methods are hidden, not overridden: Module 8).</p>')}`
      },
      {
        id: 'pbv', title: 'Java is always pass-by-value',
        html: `<p>When you call a method, each argument is <b>evaluated</b> and the resulting <b>value is copied</b> into the parameter. That is the whole rule. The confusion comes from what the value is:</p>
<ul><li>For a primitive, the value is the number itself. The method gets its own copy; changing it never affects the caller.</li>
<li>For an object, the variable does not hold the object. It holds a <b>reference</b> (roughly, the object’s address on the heap). The method gets a copy of that reference, which points to the <b>same object</b>.</li></ul>
<pre class="out diagram">caller's frame          HEAP                 method's frame
+--------------+                             +--------------+
| n    = 5     |                             | x    = 5     |
| list = @a1 --+--&gt; [ArrayList @a1] &lt;--------+ list = @a1   |
+--------------+     contents: "A"           +--------------+
 x and list in the method are copies: the number 5, and the reference @a1</pre>
<p>So through the copied reference, the method can <b>change the object</b> (<code>list.add(…)</code>), and the caller sees it, because there is only one object. But if the method <b>reassigns</b> its parameter (<code>list = new ArrayList&lt;&gt;()</code>), only its own copy changes; the caller still points to the old object. In true pass-by-reference (C++ <code>int&amp;</code>, C# <code>ref</code>), reassignment would change the caller’s variable. In Java it never does.</p>
${run('m4-pbv', code`
import java.util.*;

public class Main {
    static void change(int x, int[] arr, List<String> list, StringBuilder sb, String s) {
        x = 99;                       // own copy of the number
        arr[0] = 99;                  // modifies the shared array
        list.add("added");            // modifies the shared list
        list = new ArrayList<>();     // repoints the local copy only
        list.add("lost");
        sb.append(" world");          // modifies the shared builder
        s = s + " world";             // builds a NEW String, repoints the copy
    }
    public static void main(String[] args) {
        int n = 1;
        int[] a = {1, 2};
        List<String> l = new ArrayList<>(List.of("A"));
        StringBuilder b = new StringBuilder("hello");
        String str = "hello";
        change(n, a, l, b, str);
        System.out.println(n);
        System.out.println(Arrays.toString(a));
        System.out.println(l);
        System.out.println(b);
        System.out.println(str);
    }
}`, { note: '<p>Line by line: n is unchanged (primitive copy). The array and the list were <b>mutated</b> through the shared reference, so the caller sees 99 and "added". The new list containing "lost" became garbage when the method returned. The StringBuilder was mutated. The String looks like the StringBuilder case but is not: Strings are immutable, so <code>s + " world"</code> creates a new object and assigns it to the local copy.</p>' })}
${predict('m4-swap', code`
public class Main {
    static void swap(int a, int b) { int t = a; a = b; b = t; }
    static void swap(Integer a, Integer b) { Integer t = a; a = b; b = t; }
    static void swap(int[] pair) { int t = pair[0]; pair[0] = pair[1]; pair[1] = t; }
    static void increment(Integer i) { i++; }
    public static void main(String[] args) {
        int x = 1, y = 2;
        swap(x, y);
        System.out.println(x + " " + y);
        Integer p = 1, q = 2;
        swap(p, q);
        System.out.println(p + " " + q);
        int[] pair = {1, 2};
        swap(pair);
        System.out.println(pair[0] + " " + pair[1]);
        Integer count = 10;
        increment(count);
        System.out.println(count);
    }
}`, '<p>You cannot write a swap method in Java for two variables, primitive or reference. Swapping the parameters swaps the copies. Swapping <b>inside</b> a shared object (here an array) works, because both sides see the same array. <code>i++</code> on an Integer does not mutate it: Integer is immutable, so <code>i++</code> means <code>i = Integer.valueOf(i.intValue() + 1)</code>, which repoints the local copy. Wrappers never act as “out parameters”.</p>')}
<div data-widget="quiz" data-id="jm4b"></div>
${trap('“Objects are passed by reference” is the wrong answer', `<p>Say it precisely in an interview: <b>“Java passes everything by value. For objects, the value that is copied is the reference, so the method can mutate the object but cannot make the caller’s variable point somewhere else.”</b> Then prove it with the swap example. Interviewers often follow up with: <i>“How would you return two values then?”</i> Answers: return a small record or object (<code>record MinMax(int min, int max)</code>), return an array, or pass in a mutable holder.</p>`)}
${tip('Defensive copies', `<p>Because callers and methods share mutable objects, a method that stores or returns an internal array or list can let outside code change your object’s state. Copy on the way in and out (<code>this.items = new ArrayList&lt;&gt;(items)</code>, <code>return List.copyOf(items)</code>), or use immutable types. Module 9 (encapsulation) returns to this.</p>`)}`
      },
      {
        id: 'args', title: 'Argument evaluation: left to right, all of them, first',
        html: `<ul><li>Arguments are evaluated <b>left to right</b>, completely, <b>before</b> the method body starts. Java has no lazy arguments.</li>
<li>So side effects in arguments happen even if the method ignores the parameter, and <code>log(expensiveToString())</code> pays the cost even when logging is off. (That is why logging APIs accept a <code>Supplier</code>: Module 17.)</li>
<li>If evaluating an argument throws, the method is never called.</li></ul>
${predict('m4-eval-order', code`
public class Main {
    static int trace(String label, int v) {
        System.out.print(label + "=" + v + " ");
        return v;
    }
    static void three(int a, int b, int c) {
        System.out.println("| called with " + a + " " + b + " " + c);
    }
    static int ignore(int unused) { return 0; }
    public static void main(String[] args) {
        int i = 1;
        three(trace("a", i++), trace("b", i++), trace("c", i));
        int j = 5;
        three(j, j = 10, j);
        ignore(trace("side effect", 7));
        System.out.println();
    }
}`, '<p>Left to right: a gets 1 (then i is 2), b gets 2 (then i is 3), c gets 3. The second call shows that the assignment <code>j = 10</code> is an expression whose value is 10, and it happens before the third argument is read. The last call runs <code>trace</code> even though <code>ignore</code> never uses its parameter. Never write code that depends on this in production, but expect it in interviews.</p>')}`
      },
      {
        id: 'overload', title: 'Overloading and how the compiler picks a method',
        html: `<p><b>Overloading</b> means several methods in the same class (or inherited into it) with the same name and different parameter lists. The choice is made <b>at compile time</b> from the <b>declared</b> (static) types of the arguments. That is the opposite of overriding, which is chosen at run time from the actual object (Module 8).</p>
<p>The compiler (JLS §15.12.2) searches in three phases and <b>stops at the first phase that finds any applicable method</b>:</p>
<div class="table-wrap"><table><tr><th>Phase</th><th>Allowed conversions</th><th>Why it exists</th></tr>
<tr><td>1</td><td>exact match, widening primitive (int → long → float → double), widening reference (String → Object)</td><td>the rules from before Java 5</td></tr>
<tr><td>2</td><td>phase 1 plus <b>boxing/unboxing</b> (int ↔ Integer), optionally followed by widening reference (int → Integer → Number/Object)</td><td>Java 5 added autoboxing without changing which method old code called</td></tr>
<tr><td>3</td><td>phase 2 plus <b>varargs</b></td><td>also Java 5, so varargs is the last resort</td></tr></table></div>
<p>If several methods are applicable in the winning phase, the <b>most specific</b> one is chosen: method A is more specific than B if every argument A accepts could also be passed to B (int is more specific than long, String than Object, Integer than Number). If no single method is most specific, the call is <b>ambiguous</b>: a compile error.</p>
<div data-widget="quiz" data-id="jm4c"></div>
${run('m4-overload-phases', code`
public class Main {
    static void a(long x)    { System.out.println("a(long)"); }
    static void a(Integer x) { System.out.println("a(Integer)"); }

    static void b(Object x)  { System.out.println("b(Object)"); }
    static void b(int... x)  { System.out.println("b(int...)"); }

    static void c(double x)  { System.out.println("c(double)"); }
    static void c(float x)   { System.out.println("c(float)"); }

    static void d(int x)       { System.out.println("d(int)"); }
    static void d(Character x) { System.out.println("d(Character)"); }

    static void e(Object x)  { System.out.println("e(Object) got " + x.getClass().getSimpleName()); }

    static void f(Number x)  { System.out.println("f(Number)"); }
    static void f(long x)    { System.out.println("f(long)"); }

    public static void main(String[] args) {
        a(5);          // phase 1: widening int -> long wins over boxing
        b(5);          // phase 2: boxing to Integer -> Object wins over varargs
        c(5);          // both widen; float is more specific than double
        d('x');        // phase 1: char -> int widening beats boxing to Character
        byte by = 3;
        e(by);         // phase 2: box to Byte, then widen to Object
        f(7);          // phase 1: long found, Number (needs boxing) never considered
        f(Integer.valueOf(7)); // phase 1: Integer -> Number is reference widening
    }
}`, { note: '<p>Memorise the order as <b>widening &gt; boxing &gt; varargs</b>. The last two lines show why the declared type of the argument matters: the int literal 7 picks <code>f(long)</code> in phase 1, but an Integer picks <code>f(Number)</code> in phase 1 too, because Integer → Number is a reference widening and Integer → long would need unboxing (phase 2).</p>' })}
${predict('m4-box-then-widen', code`
public class Main {
    static void take(Long x) { System.out.println("Long " + x); }
    public static void main(String[] args) {
        take(5L);
        take(5);
    }
}`, '<p>int → Long would need <b>widening then boxing</b> (int → long → Long), and Java never does that. It only allows boxing followed by reference widening (int → Integer → Object). Integer is not a subtype of Long, so there is no path. Fix: <code>take(5L)</code> or <code>take((long) 5)</code>. Same reason <code>Long l = 5;</code> does not compile.</p>', { ce: true })}
${predict('m4-null-overload', code`
public class Main {
    static void p(Object o) { System.out.println("p(Object)"); }
    static void p(String s) { System.out.println("p(String)"); }

    static void q(Object o)   { System.out.println("q(Object)"); }
    static void q(Integer[] a){ System.out.println("q(Integer[])"); }

    public static void main(String[] args) {
        p(null);
        q(null);
        p((Object) null);
        Object o = "I am a String at run time";
        p(o);
    }
}`, '<p><code>null</code> can be passed to any reference type, so both methods are applicable and the most specific wins: String is a subtype of Object, and every array type is a subtype of Object too. A cast changes the static type, so <code>(Object) null</code> picks <code>p(Object)</code>. The last call is the key overloading rule: the variable is <b>declared</b> Object, so <code>p(Object)</code> is chosen at compile time, even though the object is a String.</p>')}
${predict('m4-null-ambiguous', code`
public class Main {
    static void show(String s)  { System.out.println("String"); }
    static void show(Integer i) { System.out.println("Integer"); }
    public static void main(String[] args) {
        show(null);
    }
}`, '<p>String and Integer are unrelated, so neither is more specific: “reference to show is ambiguous”. Fix with a cast: <code>show((String) null)</code>. A favourite interview question pairs this with the previous example.</p>', { ce: true })}
${predict('m4-ambiguous-pair', code`
public class Main {
    static void m(int a, long b) { System.out.println("int, long"); }
    static void m(long a, int b) { System.out.println("long, int"); }
    public static void main(String[] args) {
        m(1, 2L);
        m(1, 1);
    }
}`, '<p><code>m(1, 2L)</code> is fine: only <code>m(int, long)</code> is applicable. For <code>m(1, 1)</code> both are applicable by widening, but each is more specific in one argument and less in the other, so neither wins. The first error is on the line of the second call.</p>', { ce: true })}
${trap('Overloading traps in one list', `<ul><li>Overloading is decided by the <b>declared</b> type, at compile time. A <code>List&lt;String&gt;</code> variable holding an ArrayList still calls the <code>(List)</code> overload, not an <code>(ArrayList)</code> one.</li>
<li>Widening beats boxing beats varargs, even when the later choice “looks” closer.</li>
<li>Widening then boxing (int → Long) is never allowed; boxing then widening (int → Integer → Object) is.</li>
<li><code>null</code> with two unrelated reference overloads is ambiguous; with related ones the subtype wins.</li>
<li>The classic list trap: <code>List&lt;Integer&gt; list</code>; <code>list.remove(1)</code> calls <code>remove(int index)</code>, not <code>remove(Object)</code>, because phase 1 finds the int version. Use <code>list.remove(Integer.valueOf(1))</code> to remove the value 1. (Shown in Module 14.)</li>
<li>Overloads that differ only in generic type arguments (<code>f(List&lt;String&gt;)</code> and <code>f(List&lt;Integer&gt;)</code>) clash after type erasure: compile error (Module 12).</li></ul>`)}`
      },
      {
        id: 'varargs', title: 'Varargs',
        html: `<p><code>static int sum(int... nums)</code> lets the caller pass any number of ints, including none. It is pure compiler sugar: the parameter <b>is an array</b> (<code>int[] nums</code>), and the compiler builds the array at each call site.</p>
${c(`sum();            // compiled as sum(new int[]{})
sum(1, 2, 3);     // compiled as sum(new int[]{1, 2, 3})
sum(arr);         // an existing int[] is passed as-is (no copy)`)}
<ul><li>Only <b>one</b> varargs parameter per method, and it must be <b>last</b>: <code>f(String fmt, Object... args)</code>.</li>
<li><code>f(int... x)</code> and <code>f(int[] x)</code> have the same signature, so you cannot declare both.</li>
<li><code>main(String... args)</code> is a legal entry point for exactly that reason.</li>
<li>Varargs is the last overload phase, so a fixed-arity overload always beats it. Libraries use that for speed: <code>List.of</code> has overloads for 0 to 10 elements and only then a varargs version, to avoid creating an array for small calls.</li>
<li>Passing an array to a varargs method shares it: changes the method makes to the array are visible to the caller.</li></ul>
${run('m4-varargs', code`
import java.util.Arrays;

public class Main {
    static int sum(int... nums) {
        System.out.print("length " + nums.length + ": ");
        int s = 0;
        for (int n : nums) s += n;
        return s;
    }
    static void objs(Object... xs) {
        System.out.println(xs == null ? "xs is null" : "length " + xs.length + " " + Arrays.deepToString(xs));
    }
    public static void main(String[] args) {
        System.out.println(sum());
        System.out.println(sum(4));
        System.out.println(sum(1, 2, 3));
        int[] arr = {10, 20};
        System.out.println(sum(arr));

        objs("a", "b");
        objs(new String[]{"a", "b"});           // a String[] IS an Object[]: passed as the array
        objs((Object) new String[]{"a", "b"});  // now it is ONE argument
        objs((Object[]) null);                  // the array itself is null
        objs((Object) null);                    // an array holding one null
        objs(new int[]{1, 2});                  // int[] is not Object[]: one element
    }
}`, { note: '<p>The tricky part is <code>Object...</code>. A <code>String[]</code> can be used where an <code>Object[]</code> is expected (arrays are covariant), so the compiler passes it as the whole varargs array: two elements. Casting to <code>Object</code> makes it a single element. An <code>int[]</code> is not an <code>Object[]</code>, so it becomes one element. (<code>Arrays.deepToString</code> prints nested arrays; plain <code>toString</code> would show <code>[I@1b6d3586</code>-style type-and-hash text.) That is the same reason <code>Arrays.asList(new int[]{1, 2})</code> gives a list of size 1. Passing a bare <code>null</code> to <code>Object...</code> compiles with a warning and passes a null array; inside the method, <code>xs.length</code> would throw a NullPointerException.</p>' })}
${predict('m4-varargs-ambiguous', code`
public class Main {
    static void v(int... x)     { System.out.println("int..."); }
    static void v(Integer... x) { System.out.println("Integer..."); }
    public static void main(String[] args) {
        v(1, 2);
        v();
    }
}`, '<p>In phase 3 both are applicable (<code>int...</code> directly, <code>Integer...</code> by boxing each element), and neither int nor Integer is a subtype of the other, so “reference to v is ambiguous”. Compare <code>v(int...)</code> vs <code>v(long...)</code>: there int is more specific, so the call compiles and picks <code>int...</code>.</p>', { ce: true })}
${tip('When to use varargs', `<p>Use it for genuinely variable-length, homogeneous arguments: <code>String.format</code>, <code>printf</code>, <code>Math.max</code>-style helpers, <code>List.of</code>, logging. Do not use it to avoid writing a parameter for a required value. A common pattern for “at least one”: <code>static int max(int first, int... rest)</code>, so <code>max()</code> fails to compile instead of failing at run time.</p>`)}`
      },
      {
        id: 'scope', title: 'Scope, shadowing and local variables',
        html: `<ul><li>A local variable exists from its declaration to the end of the <b>block</b> (<code>{ }</code>) it is declared in. Loop variables declared in a <code>for</code> header exist only inside that loop.</li>
<li>Locals have <b>no default value</b>: reading one before assigning is a compile error (definite assignment, Module 2). Fields do get defaults (0, false, null).</li>
<li>A local or parameter may <b>shadow a field</b> with the same name. Inside the method the plain name means the local; use <code>this.name</code> for the field. This is why constructors are written <code>this.name = name;</code>.</li>
<li>A local may <b>not</b> shadow another local or parameter that is still in scope. Java forbids that, unlike C.</li>
<li>Two sibling blocks may each declare their own <code>i</code>: their scopes do not overlap.</li></ul>
${predict('m4-shadow', code`
public class Main {
    int value = 10;
    void setWrong(int value) { value = value; }
    void setRight(int value) { this.value = value; }
    void show() {
        int value = 99;
        System.out.println("local " + value + ", field " + this.value);
    }
    public static void main(String[] args) {
        Main m = new Main();
        m.setWrong(5);
        System.out.println(m.value);
        m.setRight(5);
        System.out.println(m.value);
        m.show();
        for (int i = 0; i < 2; i++) { }
        for (int i = 0; i < 2; i++) { }   // a new i: the first one's scope ended
        System.out.println("ok");
    }
}`, '<p><code>value = value;</code> assigns the parameter to itself, so the field stays 10. It compiles (IDEs warn), which makes it a classic constructor bug. <code>this.value</code> names the field explicitly. In <code>show</code>, the local <code>value</code> shadows the field.</p>')}
${predict('m4-local-shadow', code`
public class Main {
    public static void main(String[] args) {
        int x = 1;
        for (int i = 0; i < 3; i++) {
            int x = i * 2;
            System.out.println(x);
        }
    }
}`, '<p>“variable x is already defined in method main(String[])”. A local cannot be redeclared in an inner block while the outer one is still in scope. Java chose this to prevent exactly the shadowing bugs C allows. Lambdas follow the same rule: a lambda parameter cannot reuse the name of an enclosing local.</p>', { ce: true })}`
      },
      {
        id: 'stack-heap', title: 'The call stack and the heap',
        html: `<p>Each thread has its own <b>stack</b>. Every method call pushes a <b>frame</b>; returning (or throwing out of the method) pops it. A frame holds:</p>
<ul><li>the <b>local variable array</b>: parameters (and <code>this</code> for instance methods) and locals, as you saw in the javap output;</li>
<li>the <b>operand stack</b>: the scratch space bytecode computes on (<code>iload, iload, iadd</code>);</li>
<li>a reference to the class’s constant pool and the <b>return address</b>, so execution can continue in the caller.</li></ul>
<p>All <b>objects</b> (including arrays and Strings) live on the <b>heap</b>, shared by all threads and cleaned by the garbage collector. A local variable of a reference type holds only the reference; the object it points to is on the heap.</p>
${c(`static void main(String[] args) {
    int n = 3;
    Point p = new Point(1, 2);
    int a = area(4, n);        // snapshot taken while area() is running
}`)}
<pre class="out diagram">STACK (thread "main")            HEAP
+-------------------------+
| area(): w=4  h=3        | &lt;- top: running now
+-------------------------+
| main(): args=@x1  n=3   |      @x2 Point{x=1, y=2}
|         p=@x2     a=?   |      @x1 String[0]
+-------------------------+</pre>
<div class="table-wrap"><table><tr><th></th><th>Stack</th><th>Heap</th></tr>
<tr><td>holds</td><td>frames: primitives and references local to a call</td><td>every object and array, plus static fields (with the class data)</td></tr>
<tr><td>lifetime</td><td>until the method returns</td><td>until no longer reachable, then garbage-collected</td></tr>
<tr><td>shared?</td><td>one per thread, private</td><td>shared by all threads (this is why concurrency is hard)</td></tr>
<tr><td>size</td><td>small, fixed per thread (<code>-Xss</code>, typically 512 KB–1 MB)</td><td>large (<code>-Xms</code>/<code>-Xmx</code>)</td></tr>
<tr><td>when full</td><td><code>StackOverflowError</code></td><td><code>OutOfMemoryError: Java heap space</code></td></tr>
<tr><td>speed</td><td>allocation is just moving a pointer</td><td>allocation is also fast (thread-local buffers), but GC has a cost</td></tr></table></div>
${trap('“Primitives live on the stack, objects on the heap” is only half true', `<ul><li>A primitive <b>field</b> lives inside its object, on the heap. Only primitive <b>locals and parameters</b> live in a frame.</li>
<li>Static fields live with the class’s data (on the heap in HotSpot since Java 8), not on any stack.</li>
<li>Conversely, the JIT’s <b>escape analysis</b> can find objects that never leave a method and replace them with plain locals (“scalar replacement”), so they are never allocated on the heap. That is an optimisation you cannot rely on or observe from Java code (Module 22).</li></ul>`)}
${run('m4-stack-overflow', code`
public class Main {
    static int depth = 0;
    static void dive() {
        depth++;
        dive();                         // no base case
    }
    public static void main(String[] args) {
        try {
            dive();
        } catch (StackOverflowError e) {
            System.out.println("StackOverflowError caught");
            System.out.println("depth reached more than 1000? " + (depth > 1000));
            Throwable t = e;   // e instanceof Exception would not even compile
            System.out.println("is it an Exception? " + (t instanceof Exception));
            System.out.println("is it an Error? " + (t instanceof Error));
        }
        depth = 0;
        dive2(0);
    }
    static void dive2(int n) {
        if (n == 5000) { System.out.println("5000 frames deep, fine"); return; }
        dive2(n + 1);
    }
}`, { note: '<p>The exact depth depends on the stack size and on how big each frame is (more locals, bigger frames, fewer calls), and even on whether the JIT has compiled the method yet, so it changes from run to run. That is why the program prints a comparison instead of the number. <code>StackOverflowError</code> is an <code>Error</code>, a sibling of <code>Exception</code> under <code>Throwable</code>. (Writing <code>e instanceof Exception</code> directly is a compile error: javac knows a StackOverflowError can never be an Exception, which is why the code goes through a <code>Throwable</code> variable.) Catching it is legal, but in real code it means a bug (usually a missing or unreachable base case), not something to recover from. Accidental infinite recursion often comes from a setter that calls itself (<code>void setName(String n) { setName(n); }</code>) or a <code>toString</code> that prints an object which prints the first one back.</p>' })}`
      },
      {
        id: 'recursion', title: 'Recursion: designing it, tracing it, and its cost',
        html: `<p>A recursive method solves a problem by calling itself on a <b>smaller</b> version of the same problem. Every correct recursive method has:</p>
<ol><li>one or more <b>base cases</b> that return without recursing;</li>
<li>a <b>recursive step</b> that moves strictly closer to a base case;</li>
<li>a way to <b>combine</b> the result of the smaller call into the answer.</li></ol>
${c(`static long factorial(int n) {
    if (n < 0) throw new IllegalArgumentException("n < 0");
    if (n <= 1) return 1;            // base case
    return n * factorial(n - 1);     // smaller problem, then combine
}
// factorial(4) = 4 * factorial(3)
//              = 4 * (3 * factorial(2))
//              = 4 * (3 * (2 * factorial(1)))
//              = 4 * (3 * (2 * 1)) = 24    <- the multiplications happen while the stack unwinds`)}
${predict('m4-trace', code`
public class Main {
    static void f(int n) {
        if (n == 0) return;
        System.out.print(n + " ");    // before the call: on the way down
        f(n - 1);
        System.out.print(n + " ");    // after the call: on the way back up
    }
    static int g(int n) {
        if (n <= 1) return n;
        return g(n - 1) + g(n - 2) + 1;
    }
    public static void main(String[] args) {
        f(3);
        System.out.println();
        System.out.println(g(4));
    }
}`, '<p>Work done <b>before</b> the recursive call happens in call order (3 2 1); work done <b>after</b> it happens in reverse order as the frames return (1 2 3). This is the key to tracing any recursion. For <code>g</code>, build the values bottom-up: g(0)=0, g(1)=1, g(2)=g(1)+g(0)+1=2, g(3)=g(2)+g(1)+1=4, g(4)=g(3)+g(2)+1=7.</p>')}
${run('m4-fib-cost', code`
import java.util.HashMap;
import java.util.Map;

public class Main {
    static long calls = 0;
    static long fibNaive(int n) {
        calls++;
        if (n < 2) return n;
        return fibNaive(n - 1) + fibNaive(n - 2);
    }
    static Map<Integer, Long> memo = new HashMap<>();
    static long fibMemo(int n) {
        calls++;
        if (n < 2) return n;
        Long cached = memo.get(n);
        if (cached != null) return cached;
        long v = fibMemo(n - 1) + fibMemo(n - 2);
        memo.put(n, v);
        return v;
    }
    static long fibLoop(int n) {
        long a = 0, b = 1;
        for (int i = 0; i < n; i++) { long t = a + b; a = b; b = t; }
        return a;
    }
    public static void main(String[] args) {
        System.out.println("naive fib(30) = " + fibNaive(30) + " with " + calls + " calls");
        calls = 0;
        System.out.println("memo  fib(30) = " + fibMemo(30) + " with " + calls + " calls");
        System.out.println("loop  fib(90) = " + fibLoop(90));
    }
}`, { note: '<p>The naive version recomputes the same subproblems again and again: the call tree has about 1.6<sup>n</sup> nodes (2,692,537 calls for n = 30, against 59 with the memo). Memoisation stores each answer the first time, turning it into O(n) calls. The loop is O(n) time and O(1) space with no risk of a deep stack. This is the bridge from recursion to dynamic programming, and a very common interview progression: “write it recursively, now make it fast, now remove the recursion”. Do not use <code>HashMap.computeIfAbsent</code> for recursive memoisation: modifying the map inside its own mapping function throws ConcurrentModificationException.</p>' })}
${note('Java does not optimise tail calls', `<p>A <b>tail call</b> is a recursive call that is the very last thing a method does (<code>return go(n - 1, acc * n);</code>). Some languages (Scheme, Scala with <code>@tailrec</code>, Kotlin with <code>tailrec</code>) turn those into loops. Javac and the HotSpot JIT do <b>not</b>, partly because the JVM security model and stack traces rely on real frames. So in Java, recursion depth is limited by the stack, typically to some thousands or tens of thousands of calls. For deep inputs (a linked list of a million nodes, a degenerate tree) write the loop, or use an explicit <code>Deque</code> as your own stack.</p>`)}
<div data-widget="quiz" data-id="jm4d"></div>
<div class="table-wrap"><table><tr><th>Recursion</th><th>Iteration</th></tr>
<tr><td>natural for trees, nested structures, divide-and-conquer, backtracking</td><td>natural for linear sequences</td></tr>
<tr><td>uses O(depth) stack memory</td><td>O(1) extra memory unless you keep a stack yourself</td></tr>
<tr><td>can overflow the stack on deep input</td><td>no stack limit</td></tr>
<tr><td>slower per step (a call per level)</td><td>faster per step</td></tr>
<tr><td>overlapping subproblems need memoisation</td><td>bottom-up DP is a loop</td></tr></table></div>
${tip('How to write any recursive method in an interview', `<ol><li>State in words what the method <b>returns</b> for an input (“returns the sum of the digits of n”).</li>
<li>Write the base case first: the smallest input whose answer you know.</li>
<li><b>Trust</b> the recursive call (the “leap of faith”): assume it already works for the smaller input, and only ask how to build your answer from it.</li>
<li>Check that every call makes the input smaller, and that negative or empty input reaches a base case.</li>
<li>Say the time and stack-space complexity: depth of the recursion × work per level.</li></ol>`)}`
      },
      {
        id: 'drills', title: '🎯 Predict-the-output drills',
        html: `${predict('m4-d1', code`
public class Main {
    static int x = 1;
    static int change(int x) {
        x = x + 10;
        return x;
    }
    public static void main(String[] args) {
        int y = change(x);
        System.out.println(x + " " + y);
        x = change(x);
        System.out.println(x);
    }
}`, '<p>The parameter <code>x</code> shadows the static field, and changing it does not touch the field. Only assigning the return value back changes the field.</p>')}
${predict('m4-d2', code`
public class Main {
    static void print(Object o)       { System.out.println("Object"); }
    static void print(String s)       { System.out.println("String"); }
    static void print(CharSequence c) { System.out.println("CharSequence"); }
    public static void main(String[] args) {
        print("hi");
        CharSequence cs = "hi";
        print(cs);
        print(new StringBuilder("hi"));
        print(null);
    }
}`, '<p>String implements CharSequence, which extends nothing but Object, so the chain is String ⊂ CharSequence ⊂ Object. The argument’s declared type picks the method: a String literal gets String, a CharSequence variable gets CharSequence (even though it holds a String), StringBuilder is a CharSequence but not a String. For null, the most specific of the three is String.</p>')}
${predict('m4-d3', code`
public class Main {
    static void reset(int[] a) { a = new int[]{0, 0, 0}; }
    static void fill(int[] a)  { for (int i = 0; i < a.length; i++) a[i] = 7; }
    public static void main(String[] args) {
        int[] data = {1, 2, 3};
        reset(data);
        System.out.println(data[0] + "" + data[1] + data[2]);
        fill(data);
        System.out.println(data[0] + "" + data[1] + data[2]);
    }
}`, '<p><code>reset</code> repoints its own copy of the reference, so data is untouched. <code>fill</code> writes through the shared reference. The <code>""</code> after <code>data[0]</code> forces string concatenation; without it, <code>data[0] + data[1] + data[2]</code> would add the numbers.</p>')}
${predict('m4-d4', code`
public class Main {
    static int sum(int n) {
        if (n == 0) return 0;
        return n % 10 + sum(n / 10);
    }
    static String rev(String s) {
        if (s.length() <= 1) return s;
        return rev(s.substring(1)) + s.charAt(0);
    }
    static int count(int n) {
        if (n <= 0) return 0;
        return 1 + count(n - 2);
    }
    public static void main(String[] args) {
        System.out.println(sum(9045));
        System.out.println(rev("stack"));
        System.out.println(count(7) + " " + count(8));
    }
}`, '<p>sum: 5 + 4 + 0 + 9 = 18. rev moves the first character to the end of the reversed rest. count subtracts 2 each time: 7, 5, 3, 1, then −1 hits the base case, so 4 calls add 1; 8, 6, 4, 2, then 0, also 4. Note the base case uses <code>&lt;= 0</code>; with <code>== 0</code>, count(7) would skip past 0 and recurse until the stack overflows.</p>')}
${predict('m4-d5', code`
public class Main {
    static void m(int x)    { System.out.println("int"); }
    static void m(long x)   { System.out.println("long"); }
    static void m(double x) { System.out.println("double"); }
    public static void main(String[] args) {
        byte b = 1; short s = 2; char c = 'c'; float f = 1f;
        m(b); m(s); m(c); m(5L); m(f); m(b + b);
    }
}`, '<p>byte, short and char all widen to int, the most specific applicable type. long matches exactly. float widens only to double. <code>b + b</code> is an int because of numeric promotion (Module 2).</p>')}
${predict('m4-d6', code`
public class Main {
    static String name = "static";
    String label = "instance";
    static String who() { return name; }
    String me() { return label + "/" + who(); }
    public static void main(String[] args) {
        Main a = new Main(), b = new Main();
        b.label = "changed";
        name = "shared";
        System.out.println(a.me());
        System.out.println(b.me());
        System.out.println(Main.who());
    }
}`, '<p>Each object has its own <code>label</code>, but there is only one <code>name</code>, shared by the class. Instance methods may call static methods directly; the reverse needs an object.</p>')}
${predict('m4-d7', code`
public class Main {
    static int calls = 0;
    static int power(int base, int exp) {
        calls++;
        if (exp == 0) return 1;
        int half = power(base, exp / 2);
        return exp % 2 == 0 ? half * half : half * half * base;
    }
    public static void main(String[] args) {
        System.out.println(power(2, 10) + " in " + calls + " calls");
        calls = 0;
        System.out.println(power(3, 13) + " in " + calls + " calls");
        System.out.println(power(2, 31));
    }
}`, '<p>Fast exponentiation halves the exponent each call: O(log n). 10 → 5 → 2 → 1 → 0 is 5 calls; 13 → 6 → 3 → 1 → 0 is also 5. 3<sup>13</sup> = 1,594,323. 2<sup>31</sup> does not fit in an int, so it wraps to Integer.MIN_VALUE, silently. Use long or <code>Math.multiplyExact</code> when the result can be large.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Is Java pass-by-value or pass-by-reference?', `<p>Always pass-by-value. Every argument’s value is copied into the parameter. For a primitive that value is the number; for an object it is the reference. So a method can mutate an object through its copy of the reference, and the caller sees that because there is one object. But a method can never make the caller’s variable refer to a different object: reassigning the parameter only changes the copy. Proof: a swap method on two references does nothing for the caller.</p>`, ['Then why does modifying a list inside a method affect the caller?', 'How do you return two values from a method?', 'Why can’t a method change a String argument?'])}
${iq('What is method overloading? How does the compiler choose?', `<p>Same name, different parameter lists, in one class. It is resolved at compile time from the declared types of the arguments, in three phases: (1) exact or widening, (2) with boxing/unboxing, (3) with varargs. The first phase that finds a candidate wins; among candidates the most specific is chosen; if none is most specific, it is an ambiguity error.</p>`, ['Can you overload by return type? (No.)', 'Can you overload main? (Yes; the JVM only calls the String[] version.)', 'What does m(null) do with m(String) and m(Object)? With m(String) and m(Integer)?', 'Overloading vs overriding?'])}
${iq('Overloading vs overriding?', `<div class="table-wrap"><table><tr><th></th><th>Overloading</th><th>Overriding</th></tr><tr><td>where</td><td>same class (or inherited)</td><td>subclass redefines a superclass method</td></tr><tr><td>signature</td><td>must differ</td><td>must be the same</td></tr><tr><td>chosen</td><td>compile time, from declared types</td><td>run time, from the actual object</td></tr><tr><td>return type</td><td>any</td><td>same or covariant (a subtype)</td></tr><tr><td>static methods</td><td>can be overloaded</td><td>cannot be overridden (they are hidden)</td></tr><tr><td>also called</td><td>static / compile-time polymorphism</td><td>dynamic / run-time polymorphism</td></tr></table></div>`, ['Can a private method be overridden?', 'Why can’t static methods be overridden?'])}
${iq('Explain the difference between stack and heap memory.', `<p>Each thread has a stack of frames, one per active method call, holding its parameters, local primitives and local references; it is private, small, and freed automatically when the method returns. The heap holds all objects and arrays, is shared by all threads, and is cleaned by the garbage collector when objects become unreachable. Running out gives StackOverflowError and OutOfMemoryError respectively. A reference variable on the stack points to an object on the heap.</p>`, ['Where do instance fields live? Static fields?', 'What is escape analysis?', 'Why is the heap the source of thread-safety problems?'])}
${iq('What causes StackOverflowError? How do you fix it?', `<p>The thread’s stack runs out of space for new frames, almost always because of infinite recursion (a missing or unreachable base case) or legitimately very deep recursion. Fix the base case; convert deep recursion into a loop or an explicit stack; as a last resort increase the stack size with <code>-Xss</code> or by giving a <code>Thread</code> a larger stack size in its constructor. It is an Error, so you should not normally catch it.</p>`, ['Does Java support tail-call optimisation? (No.)', 'StackOverflowError vs OutOfMemoryError?'])}
${iq('What are varargs? What are the rules?', `<p>A final parameter <code>Type... name</code> that accepts zero or more arguments; it is an array inside the method, and the compiler creates the array at the call site. One per method, last position, same signature as the array form, chosen only in the last phase of overload resolution. Watch out for null (a null array vs an array containing null) and for primitive arrays passed to <code>Object...</code>.</p>`, ['Why does Arrays.asList(new int[]{1,2,3}).size() return 1?', 'Why does List.of have 12 overloads?', 'What is @SafeVarargs? (Generic varargs: Module 12.)'])}
${iq('Can a static method call an instance method? Can it use this?', `<p>Not directly: a static method has no <code>this</code>, because it is not running on any object. It must create or receive an object and call the method on it. An instance method can call static methods freely. Static methods can be called through a reference, even a null one, because the call is bound to the declared class at compile time.</p>`)}
${iq('Recursion vs iteration: when would you choose each?', `<p>Recursion when the problem is recursive by nature: trees, graphs (DFS), divide-and-conquer (merge sort, quicksort), backtracking (permutations, N-queens), and when the depth is small (log n or bounded). Iteration for linear processing or when depth could be large, because Java has no tail-call optimisation and the stack is limited. Any recursion can be converted to iteration with an explicit stack.</p>`, ['Convert recursive factorial or DFS to a loop.', 'What is memoisation? How is it related to DP?'])}
${iq('What happens, step by step, when a method is called?', `<p>The caller evaluates the arguments left to right and pushes them (and the receiver, for instance methods) onto its operand stack. The JVM resolves which method to run (fixed at compile time for static, private and constructor calls; looked up on the object’s class for virtual calls), creates a new frame with a local variable array of the size javac computed, copies the arguments into the first slots (<code>this</code> in slot 0), and jumps to the method’s first instruction. On return, the result is pushed onto the caller’s operand stack and the frame is discarded.</p>`, ['Which bytecode instructions call methods? (invokestatic, invokevirtual, invokespecial, invokeinterface, invokedynamic.)'])}
${iq('Why is it better for methods to be small and to avoid side effects?', `<p>Small methods with one job are easier to name, test and reuse, and the JIT inlines small methods (by default bytecode under 35 bytes, or larger if they are hot), so there is no performance penalty for splitting. Methods that only depend on their parameters and return a result (no hidden changes to fields or arguments) are easier to reason about and are thread-safe by construction. When a method must mutate an argument, make that obvious from its name (<code>sortInPlace</code>, <code>fill</code>).</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m4-p-minmax', 'Return two values from one method', `<p>Write <code>minMax(int[] a)</code> that returns both the minimum and maximum in one pass. Show three approaches: a <code>record</code>, an <code>int[2]</code>, and a mutable “out” parameter. Throw an exception for an empty or null array. Then write a <code>swapFirstLast</code> that really does change the caller’s array, and explain why it works when a two-variable swap cannot.</p>`, code`
import java.util.Arrays;

public class Main {
    record MinMax(int min, int max) { }

    static MinMax minMax(int[] a) {
        if (a == null || a.length == 0) throw new IllegalArgumentException("empty array");
        int min = a[0], max = a[0];
        for (int i = 1; i < a.length; i++) {
            if (a[i] < min) min = a[i];
            else if (a[i] > max) max = a[i];
        }
        return new MinMax(min, max);
    }
    static int[] minMaxArray(int[] a) {
        MinMax m = minMax(a);
        return new int[]{m.min(), m.max()};
    }
    static void minMaxInto(int[] a, int[] out) {   // caller supplies the holder
        MinMax m = minMax(a);
        out[0] = m.min();
        out[1] = m.max();
    }
    static void swapFirstLast(int[] a) {
        int t = a[0];
        a[0] = a[a.length - 1];
        a[a.length - 1] = t;
    }
    public static void main(String[] args) {
        int[] data = {7, -3, 12, 0, 5};
        System.out.println(minMax(data));
        System.out.println(Arrays.toString(minMaxArray(data)));
        int[] out = new int[2];
        minMaxInto(data, out);
        System.out.println(out[0] + " " + out[1]);
        swapFirstLast(data);
        System.out.println(Arrays.toString(data));
        try {
            minMax(new int[0]);
        } catch (IllegalArgumentException e) {
            System.out.println("rejected: " + e.getMessage());
        }
    }
}`, { num: 'P1', sub: 'pass-by-value, records, mutating shared objects', level: 'basic', explain: '<p>The record is the modern, self-documenting answer and what interviewers want to hear. The array and holder versions work because the method mutates an object that the caller also references, not the caller’s variable. The <code>else if</code> saves a comparison when an element is a new minimum (it cannot also be a new maximum, since max ≥ min).</p>' })}
${prob('m4-p-power', 'Fast power and modular power', `<p>Write <code>pow(long base, int exp)</code> in O(log exp) both recursively and iteratively, and <code>modPow(base, exp, mod)</code> that never overflows for mod up to about 3 × 10<sup>9</sup>. Check against <code>Math.pow</code> and <code>BigInteger.modPow</code>.</p>`, code`
import java.math.BigInteger;

public class Main {
    static long powRec(long base, int exp) {
        if (exp == 0) return 1;
        long half = powRec(base, exp / 2);
        return (exp % 2 == 0) ? half * half : half * half * base;
    }
    static long powIter(long base, int exp) {
        long result = 1;
        while (exp > 0) {
            if ((exp & 1) == 1) result *= base;   // this bit of exp is set
            base *= base;
            exp >>= 1;
        }
        return result;
    }
    static long modPow(long base, long exp, long mod) {
        long result = 1;
        base %= mod;
        while (exp > 0) {
            if ((exp & 1) == 1) result = result * base % mod;
            base = base * base % mod;              // stays below mod^2 < Long.MAX_VALUE
            exp >>= 1;
        }
        return result;
    }
    public static void main(String[] args) {
        System.out.println(powRec(3, 13) + " " + powIter(3, 13) + " " + (long) Math.pow(3, 13));
        System.out.println(powRec(2, 62) + " " + powIter(2, 62));
        long mod = 1_000_000_007L;
        System.out.println(modPow(2, 1_000_000, mod));
        System.out.println(BigInteger.TWO.modPow(BigInteger.valueOf(1_000_000), BigInteger.valueOf(mod)));
    }
}`, { num: 'P2', sub: 'divide and conquer, recursion → loop', level: 'medium', hint: '<p>x<sup>n</sup> = (x<sup>n/2</sup>)<sup>2</sup> when n is even, and x · (x<sup>n/2</sup>)<sup>2</sup> when it is odd. The iterative version reads the bits of n from lowest to highest.</p>', explain: '<p>Computing <code>half</code> once and squaring it is essential: writing <code>powRec(b, e/2) * powRec(b, e/2)</code> makes two calls per level and brings the cost back to O(n). The loop version is the same idea driven by the binary digits of the exponent, with no recursion depth at all. In modPow, reducing after every multiplication keeps each product below mod², which fits in a long for mod &lt; 3.03 × 10<sup>9</sup>.</p>' })}
${prob('m4-p-hanoi', 'Tower of Hanoi', `<p>Print the moves to move n disks from peg A to peg C using B, never placing a larger disk on a smaller one. Print the moves for n = 3, and the move count for n = 10 and n = 20. What is the formula, and what is the recursion depth?</p>`, code`
public class Main {
    static long moves = 0;
    static void hanoi(int n, char from, char via, char to, boolean print) {
        if (n == 0) return;
        hanoi(n - 1, from, to, via, print);        // clear the n-1 smaller disks out of the way
        moves++;
        if (print) System.out.println("disk " + n + ": " + from + " -> " + to);
        hanoi(n - 1, via, from, to, print);        // put them back on top of disk n
    }
    public static void main(String[] args) {
        hanoi(3, 'A', 'B', 'C', true);
        System.out.println("moves for 3: " + moves);
        for (int n : new int[]{10, 20}) {
            moves = 0;
            hanoi(n, 'A', 'B', 'C', false);
            System.out.println("moves for " + n + ": " + moves + " (2^n - 1 = " + ((1L << n) - 1) + ")");
        }
    }
}`, { num: 'P3', sub: 'leap of faith, exponential recursion', level: 'medium', hint: '<p>Trust that you can already move n − 1 disks. To move n: move n − 1 to the spare peg, move the biggest disk, move the n − 1 back on top of it.</p>', explain: '<p>T(n) = 2T(n − 1) + 1 gives 2<sup>n</sup> − 1 moves: exponential time. But the recursion depth is only n, so the stack is never a problem; time is. This is a good example of separating “how many calls” from “how deep”.</p>' })}
${prob('m4-p-palindrome', 'Recursive string problems without copying', `<p>Write recursive <code>isPalindrome(s)</code> that ignores case and non-letters, and <code>reverse(s)</code>, both using index parameters in a private helper instead of <code>substring</code> (which copies the string at every level). Test on “Never odd or even”.</p>`, code`
public class Main {
    static boolean isPalindrome(String s) {
        return isPal(s, 0, s.length() - 1);
    }
    private static boolean isPal(String s, int lo, int hi) {
        while (lo < hi && !Character.isLetter(s.charAt(lo))) lo++;
        while (lo < hi && !Character.isLetter(s.charAt(hi))) hi--;
        if (lo >= hi) return true;                       // base case: 0 or 1 letters left
        if (Character.toLowerCase(s.charAt(lo)) != Character.toLowerCase(s.charAt(hi))) return false;
        return isPal(s, lo + 1, hi - 1);
    }
    static String reverse(String s) {
        char[] chars = s.toCharArray();
        rev(chars, 0, chars.length - 1);
        return new String(chars);
    }
    private static void rev(char[] c, int lo, int hi) {
        if (lo >= hi) return;
        char t = c[lo]; c[lo] = c[hi]; c[hi] = t;
        rev(c, lo + 1, hi - 1);
    }
    public static void main(String[] args) {
        System.out.println(isPalindrome("Never odd or even"));
        System.out.println(isPalindrome("A man, a plan, a canal: Panama!"));
        System.out.println(isPalindrome("recursion"));
        System.out.println(isPalindrome(""));
        System.out.println(reverse("stack frame"));
    }
}`, { num: 'P4', sub: 'helper with indices, base cases', level: 'basic', explain: '<p>The public method has the clean signature; the private helper carries the extra state (lo, hi). This “wrapper + helper” shape appears in almost every recursive interview answer. Using indices makes each level O(1) instead of O(n) for a substring copy, so the whole palindrome check is O(n) time with O(n) stack depth. Reversing works on a <code>char[]</code> because arrays are mutable and shared with the helper; a String could not be changed in place.</p>' })}
${prob('m4-p-subsets', 'Backtracking: subsets and permutations', `<p>Print every subset of {1, 2, 3} and every permutation of “abc” using recursion and backtracking (choose, explore, un-choose). Count the results for larger inputs and state the complexity.</p>`, code`
import java.util.ArrayList;
import java.util.List;

public class Main {
    static void subsets(int[] nums, int i, List<Integer> current, List<List<Integer>> out) {
        if (i == nums.length) { out.add(new ArrayList<>(current)); return; }  // copy!
        subsets(nums, i + 1, current, out);          // skip nums[i]
        current.add(nums[i]);                        // choose
        subsets(nums, i + 1, current, out);          // explore
        current.remove(current.size() - 1);          // un-choose
    }
    static void permutations(char[] c, int k, List<String> out) {
        if (k == c.length) { out.add(new String(c)); return; }
        for (int i = k; i < c.length; i++) {
            swap(c, k, i);                           // put c[i] in position k
            permutations(c, k + 1, out);
            swap(c, k, i);                           // undo
        }
    }
    static void swap(char[] c, int a, int b) { char t = c[a]; c[a] = c[b]; c[b] = t; }

    public static void main(String[] args) {
        List<List<Integer>> subs = new ArrayList<>();
        subsets(new int[]{1, 2, 3}, 0, new ArrayList<>(), subs);
        System.out.println(subs);
        List<String> perms = new ArrayList<>();
        permutations("abc".toCharArray(), 0, perms);
        System.out.println(perms);
        List<List<Integer>> big = new ArrayList<>();
        subsets(new int[]{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}, 0, new ArrayList<>(), big);
        List<String> p6 = new ArrayList<>();
        permutations("abcdef".toCharArray(), 0, p6);
        System.out.println(big.size() + " subsets of 10, " + p6.size() + " permutations of 6");
    }
}`, { num: 'P5', sub: 'backtracking, pass-by-value of a shared list', level: 'advanced', hint: '<p>All calls share one <code>current</code> list (one object, copied references). That is why you must undo each change after exploring, and why you must store a <b>copy</b> of it as a result.</p>', explain: '<p>This problem tests pass-by-value directly. If you wrote <code>out.add(current)</code> instead of a copy, every entry in <code>out</code> would be the same list object, which is empty at the end, so you would print eight empty lists. Subsets: 2<sup>n</sup> results, O(n · 2<sup>n</sup>) time. Permutations: n! results, O(n · n!) time. Depth is n in both, so the stack is never the limit.</p>' })}
${prob('m4-p-binsearch', 'Binary search: recursive and iterative', `<p>Implement binary search on a sorted array both ways, returning the index or <code>-(insertionPoint) - 1</code> when the key is missing (the same contract as <code>Arrays.binarySearch</code>). Avoid the overflowing midpoint.</p>`, code`
import java.util.Arrays;

public class Main {
    static int searchRec(int[] a, int key, int lo, int hi) {
        if (lo > hi) return -(lo + 1);                // not found: lo is the insertion point
        int mid = lo + (hi - lo) / 2;                 // not (lo + hi) / 2
        if (a[mid] == key) return mid;
        return a[mid] < key ? searchRec(a, key, mid + 1, hi) : searchRec(a, key, lo, mid - 1);
    }
    static int searchIter(int[] a, int key) {
        int lo = 0, hi = a.length - 1;
        while (lo <= hi) {
            int mid = (lo + hi) >>> 1;                // also overflow-safe
            if (a[mid] == key) return mid;
            if (a[mid] < key) lo = mid + 1; else hi = mid - 1;
        }
        return -(lo + 1);
    }
    public static void main(String[] args) {
        int[] a = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
        for (int key : new int[]{23, 2, 91, 1, 50, 100}) {
            System.out.println(key + ": " + searchRec(a, key, 0, a.length - 1) + " "
                + searchIter(a, key) + " " + Arrays.binarySearch(a, key));
        }
    }
}`, { num: 'P6', sub: 'tail recursion, loop conversion, edge cases', level: 'medium', explain: '<p>The recursive version is tail-recursive (the call is the last action), which is exactly the shape that converts mechanically into the while loop: the parameters become loop variables. Java will not do that conversion for you. Returning <code>-(lo + 1)</code> encodes where the key would go and is always negative, even for insertion point 0. <code>(lo + hi) / 2</code> overflows for arrays longer than about a billion elements (the midpoint bug from Module 2); both forms used here are safe.</p>' })}
${prob('m4-p-overload-util', 'Design an overloaded utility', `<p>Write a <code>Stats</code> class with overloaded <code>max</code> methods: <code>max(int, int)</code>, <code>max(int first, int... rest)</code> (so that calling with no arguments is a compile error), <code>max(double...)</code>, and <code>max(List&lt;Integer&gt;)</code>. Predict which overload each call in <code>main</code> uses before running it.</p>`, code`
import java.util.List;

public class Main {
    static String max(int a, int b)           { return "max(int,int) = " + Math.max(a, b); }
    static String max(int first, int... rest) {
        int m = first;
        for (int r : rest) m = Math.max(m, r);
        return "max(int, int...) = " + m;
    }
    static String max(double... xs) {
        if (xs.length == 0) throw new IllegalArgumentException("no values");
        double m = xs[0];
        for (double x : xs) m = Math.max(m, x);
        return "max(double...) = " + m;
    }
    static String max(List<Integer> xs) {
        int m = Integer.MIN_VALUE;
        for (int x : xs) m = Math.max(m, x);    // unboxing each element
        return "max(List) = " + m;
    }
    public static void main(String[] args) {
        System.out.println(max(3, 9));          // fixed arity beats varargs (phase 1)
        System.out.println(max(3));             // phase 3: int first + empty rest beats double...
        System.out.println(max(3, 9, 4));
        System.out.println(max(3, 9.5));        // only double... accepts a double
        System.out.println(max(2.5));
        System.out.println(max(List.of(4, 8, 1)));
    }
}`, { num: 'P7', sub: 'overload resolution in practice', level: 'medium', explain: '<p><code>max(3, 9)</code> is found in phase 1, so the varargs methods are never considered. <code>max(3)</code> needs varargs either way, and in phase 3 <code>(int, int...)</code> is more specific than <code>(double...)</code> because int widens to double, not the reverse. <code>max(3, 9.5)</code> has a double, which no int overload can take. Calling <code>max()</code> with no arguments would pick <code>max(double...)</code> and throw at run time, which is a reason to prefer the <code>(first, rest...)</code> shape for “at least one” APIs.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Say exactly what is and is not part of a method signature, and why return-type overloading is impossible.</li>
<li>Explain why a static method cannot use <code>this</code>, and show with javap that <code>this</code> is local slot 0.</li>
<li>Prove that Java is pass-by-value with the swap example, and explain mutation through a copied reference, including Strings and wrappers.</li>
<li>Resolve any overloaded call using the three phases (widening, boxing, varargs) and “most specific”, including <code>null</code> arguments, and spot the ambiguity errors.</li>
<li>Explain what varargs compile to, and predict <code>Object...</code> calls with arrays and nulls.</li>
<li>Explain scope, field shadowing with <code>this</code>, and why a local cannot shadow a local.</li>
<li>Draw the stack and heap for a small program, and say what lives where (including fields and statics).</li>
<li>Write recursive solutions with clear base cases, trace them, analyse depth vs number of calls, and convert them to loops when the depth could be large.</li></ul>
${J.doneButton('jm-04')}`
      }
    ]
  });
})();

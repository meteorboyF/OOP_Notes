// Java Mastery · Module 3: Control flow and loops.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm3a = { q: '<p>Which of these can <b>not</b> be the selector of a classic <code>switch</code> in Java 21?</p>', opts: ['<code>char</code>', '<code>String</code>', '<code>long</code>', 'an <code>enum</code>'], ans: 2, why: '<p>Allowed: <code>byte, short, char, int</code>, their wrappers, <code>String</code>, enums, and (with pattern matching, Java 21) any reference type. Not allowed: <code>long, float, double, boolean</code>. The bytecode instructions <code>tableswitch</code>/<code>lookupswitch</code> work on int keys, and floating equality is unreliable anyway.</p>' };
  Qz.jm3b = { q: '<p>Which statement is a <b>compile error</b>?</p>', opts: ['<code>if (false) { x = 1; }</code>', '<code>while (false) { x = 1; }</code>', '<code>do { x = 1; } while (false);</code>', '<code>for (;;) { break; }</code>'], ans: 1, why: '<p>The body of <code>while (false)</code> can never run, and Java treats unreachable statements as errors. <code>if (false)</code> is deliberately exempt, so you can switch code off with a constant flag (<code>if (DEBUG)</code>). A do-while body always runs once, so it is reachable.</p>' };
  Qz.jm3c = { q: '<p>In a switch <b>expression</b> with arrow labels, what does <code>yield</code> do?</p>', opts: ['Pauses the thread', 'Returns from the method', 'Produces the value of the switch from inside a block <code>{ }</code>', 'Falls through to the next case'], ans: 2, why: '<p><code>case X -&gt; expr;</code> gives a value directly. When a case needs several statements, use a block and finish it with <code>yield value;</code>. A <code>return</code> inside a switch expression is a compile error, because it would jump out of an expression half-way through.</p>' };

  page('jm-03', {
    title: 'Module 3 · Control flow and loops',
    intro: `<p>Control flow looks easy. The questions about it are not about <code>if</code>. They test fall-through, what a switch accepts, unreachable code, where <code>break</code> jumps to, what for-each hides from you, and loops that never end because of a type. This module covers each of those rules, how <code>switch</code> compiles, and the modern switch expressions that interviewers now expect you to know.</p>
${note('By the end you can explain', `<ul><li>the dangling-else rule and why braces matter</li><li>classic switch: fall-through, allowed types, constant labels, scope, and how it compiles (<code>tableswitch</code>, <code>lookupswitch</code>, String hashing)</li><li>switch <b>expressions</b>: arrows, <code>yield</code>, exhaustiveness, pattern matching with guards</li><li>every loop form, what for-each desugars to, and when it throws</li><li>labeled <code>break</code>/<code>continue</code>, and Java’s unreachable-code rules</li><li>the loop bugs that cause infinite loops or off-by-one errors</li></ul>`)}`,
    sections: [
      {
        id: 'if', title: 'if, else-if ladders and the dangling else',
        html: `${c(`if (score >= 90) grade = 'A';
else if (score >= 80) grade = 'B';     // checked only if the first was false
else if (score >= 70) grade = 'C';
else grade = 'F';`)}
<ul><li>The condition must be a <b>boolean</b>. <code>if (x)</code> with an int does not compile (Module 2).</li>
<li>In a ladder, <b>order matters</b>: the first true branch wins and the rest are skipped. Put the most specific condition first. <code>if (score &gt;= 70) … else if (score &gt;= 90)</code> can never reach the second branch.</li>
<li>There is no <code>elif</code>/<code>elseif</code> keyword: <code>else if</code> is just an <code>else</code> whose single statement is another <code>if</code>.</li></ul>
${predict('m3-dangling', code`
public class Main {
    public static void main(String[] args) {
        int a = 5, b = -1;
        if (a > 0)
            if (b > 0)
                System.out.println("both positive");
        else
            System.out.println("a is not positive?");
        System.out.println("done");

        if (a < 0);
        {
            System.out.println("this always prints");
        }
    }
}`, '<p><b>Dangling else:</b> an <code>else</code> belongs to the <b>nearest</b> unmatched <code>if</code>, whatever the indentation says. Here it pairs with <code>if (b &gt; 0)</code>, so it runs because b is negative, and the message is misleading. Second trap: the <code>;</code> after <code>if (a &lt; 0)</code> is an empty statement, so the <code>if</code> controls nothing and the block after it always runs. Both bugs disappear if you <b>always use braces</b>, which every style guide requires.</p>')}
${tip('Guard clauses beat deep nesting', `${c(`// nested: hard to read
if (user != null) {
    if (user.isActive()) {
        if (user.hasRole("ADMIN")) { grantAccess(); }
    }
}
// guard clauses: return early, keep the happy path flat
if (user == null) return;
if (!user.isActive()) return;
if (!user.hasRole("ADMIN")) return;
grantAccess();`)}<p>Interviewers notice this in live coding. Early returns or <code>continue</code> for the special cases keep the main logic at one indentation level.</p>`)}`
      },
      {
        id: 'switch', title: 'The classic switch statement',
        html: `${c(`switch (day) {
    case 1:
    case 7:
        System.out.println("weekend");
        break;
    case 2: case 3: case 4: case 5: case 6:
        System.out.println("weekday");
        break;
    default:
        System.out.println("invalid");
}`)}
<ul><li>Execution <b>jumps</b> to the matching label, then runs downward through every later case until a <code>break</code> (or <code>return</code>/<code>throw</code>/<code>continue</code>) or the end. That is <b>fall-through</b>.</li>
<li><code>default</code> runs when nothing matches. It can be placed anywhere, even first; it is still only chosen when no case matches, but if it is not last, fall-through continues from it into the cases below.</li>
<li>Case labels must be <b>compile-time constants</b> (literals, <code>final</code> constant variables, enum names) and must be <b>unique</b>.</li>
<li>Allowed selector types: <code>byte, short, char, int</code>, <code>Byte, Short, Character, Integer</code>, <code>String</code> (Java 7), enums (write <code>case MONDAY</code>, not <code>case Day.MONDAY</code>, before Java 21), and from Java 21 any reference type with patterns.</li></ul>
<div data-widget="quiz" data-id="jm3a"></div>
${predict('m3-fallthrough', code`
public class Main {
    public static void main(String[] args) {
        int x = 2;
        switch (x) {
            case 1: System.out.print("one ");
            case 2: System.out.print("two ");
            case 3: System.out.print("three ");
            default: System.out.print("other ");
            case 4: System.out.print("four ");
        }
        System.out.println();
        int y = 9;
        switch (y) {
            default: System.out.print("default ");
            case 1: System.out.print("one ");
                break;
            case 2: System.out.print("two ");
        }
        System.out.println();
    }
}`, '<p>x = 2 jumps to <code>case 2</code> and, with no breaks, falls through every label below it, including <code>default</code> and <code>case 4</code>. y = 9 matches nothing, so control jumps to <code>default</code>, which sits <b>first</b>, and falls into <code>case 1</code> until the break. Label order in the source decides fall-through; it has nothing to do with matching.</p>')}
${predict('m3-switch-scope', code`
public class Main {
    public static void main(String[] args) {
        int k = 2;
        switch (k) {
            case 1:
                int msg = 10;
                System.out.println("one " + msg);
                break;
            case 2:
                msg = 20;
                System.out.println("two " + msg);
                break;
        }
    }
}`, '<p>It compiles and prints “two 20”. The whole switch body is <b>one block</b>, so <code>msg</code>, declared under <code>case 1</code>, is in scope for all the labels below it. Jumping to <code>case 2</code> skips the <i>initialiser</i> but not the declaration, so <code>msg</code> must be assigned before it is read, which it is. Declaring <code>int msg</code> again in case 2 would be a “variable already defined” error. Fix: give each case its own braces <code>case 1: { … }</code>, or use arrow labels, where each case has its own scope.</p>')}
${predict('m3-switch-null', code`
public class Main {
    public static void main(String[] args) {
        String cmd = null;
        try {
            switch (cmd) {
                case "start": System.out.println("starting"); break;
                default: System.out.println("unknown");
            }
        } catch (NullPointerException e) {
            System.out.println("NPE: classic switch does not accept null");
        }
        switch (cmd) {
            case null -> System.out.println("null handled (Java 21)");
            case "start" -> System.out.println("starting");
            default -> System.out.println("unknown");
        }
    }
}`, '<p>A classic switch on a <code>String</code>, enum or wrapper calls a method on the selector first (<code>hashCode()</code>, <code>ordinal()</code> or <code>intValue()</code>), so a null selector throws NullPointerException, and <code>default</code> does <b>not</b> catch it. From Java 21 you can write <code>case null</code>; without one, null still throws.</p>')}
${predict('m3-switch-errors', code`
public class Main {
    public static void main(String[] args) {
        int limit = 5;
        long big = 3L;
        int n = 1;
        switch (n) {
            case 1: System.out.println("one"); break;
            case limit: System.out.println("limit"); break;
            case 1: System.out.println("again"); break;
        }
        switch (big) {
            case 3: System.out.println("three");
        }
    }
}`, '<p>Three separate errors. <code>case limit</code>: <code>limit</code> is not <code>final</code>, so it is not a constant (<code>final int limit = 5;</code> would work). The second <code>case 1</code> is a duplicate label. And a <code>long</code> selector is not allowed.</p>', { ce: true })}
${note('How switch compiles (real javap output)', `<p>A switch on dense int values compiles to a <b>tableswitch</b>, a jump table indexed by value: O(1).</p>
<pre class="out">static String dense(int);           // case 1, 2, 3
   0: iload_0
   1: tableswitch   { // 1 to 3
             1: 28
             2: 31
             3: 34
       default: 37 }</pre>
<p>Sparse values (200, 404, 500) compile to a <b>lookupswitch</b>: sorted keys searched in O(log n), still no chain of comparisons.</p>
<pre class="out">static String sparse(int);
   1: lookupswitch  { // 3
           200: 36
           404: 39
           500: 42
       default: 45 }</pre>
<p>A <b>String</b> switch is two switches. First <code>s.hashCode()</code> picks a candidate through a lookupswitch, then <code>equals</code> confirms it (hash codes can collide), setting an index; a second switch on that index runs your code. That is why a null String throws: <code>hashCode()</code> is called on it.</p>
<pre class="out">   5: invokevirtual #21   // String.hashCode()
   8: lookupswitch  { // 2
          3304: 36        // "go".hashCode()
       3540994: 50        // "stop".hashCode()
       default: 61 }
  36: aload_1
  37: ldc           #27   // String go
  39: invokevirtual #29   // String.equals(Object)</pre>
<p>An enum switch uses <code>ordinal()</code> through a generated mapping array. All of this is why only types that reduce to an <code>int</code> key were allowed before patterns.</p>`)}`
      },
      {
        id: 'switch-expr', title: 'Switch expressions and arrow labels (Java 14)',
        html: `${run('m3-switch-expr', code`
public class Main {
    enum Day { MON, TUE, WED, THU, FRI, SAT, SUN }

    static int letters(Day d) {
        return switch (d) {
            case MON, FRI, SUN -> 6;
            case TUE -> 7;
            case THU, SAT -> 8;
            case WED -> 9;
        };                                   // exhaustive: no default needed
    }

    static String classify(int code) {
        return switch (code / 100) {
            case 2 -> "success";
            case 4 -> {
                String kind = code == 404 ? "not found" : "client error";
                yield kind;                   // a block yields its value
            }
            case 5 -> "server error";
            default -> "other";
        };
    }

    public static void main(String[] args) {
        System.out.println(letters(Day.WED) + " " + letters(Day.SUN));
        System.out.println(classify(200) + ", " + classify(404) + ", " + classify(418) + ", " + classify(503));
        int x = 3;
        switch (x) {                          // arrow form as a statement
            case 1, 2 -> System.out.println("small");
            case 3 -> System.out.println("three");
            default -> System.out.println("big");
        }
    }
}`)}
<ul><li><b>Arrow labels never fall through.</b> Exactly one case runs. Each case is either an expression, a block, or a <code>throw</code>.</li>
<li>Several labels share a case with commas: <code>case MON, FRI -&gt;</code>.</li>
<li>A <b>switch expression</b> produces a value and must be <b>exhaustive</b>: every possible input needs a case. For int and String that means a <code>default</code>; for an enum, listing every constant is enough (the compiler adds a hidden default that throws if a new constant appears later without recompiling).</li>
<li>Inside a block, <code>yield value;</code> produces the result. <code>return</code>, <code>break</code> or <code>continue</code> cannot jump out of a switch expression.</li>
<li>You cannot mix <code>:</code> and <code>-&gt;</code> labels in one switch. A switch expression with colon labels must use <code>yield</code> in every branch (fall-through still applies there).</li>
<li>An arrow-form <b>statement</b> (no value) need not be exhaustive, except when it uses patterns or <code>case null</code>.</li></ul>
<div data-widget="quiz" data-id="jm3c"></div>
${predict('m3-switch-exhaustive', code`
public class Main {
    public static void main(String[] args) {
        int n = 2;
        String s = switch (n) {
            case 1 -> "one";
            case 2 -> "two";
        };
        System.out.println(s);
    }
}`, '<p>An int has billions of possible values and only two are covered, so the switch expression is not exhaustive: compile error. Add <code>default -&gt; "many";</code>.</p>', { ce: true })}
<h3>Pattern matching for switch (Java 21)</h3>
${run('m3-pattern-switch', code`
public class Main {
    record Circle(double r) {}
    record Rect(double w, double h) {}

    static String describe(Object o) {
        return switch (o) {
            case null -> "null!";
            case Integer i when i > 100 -> "big int " + i;
            case Integer i -> "int " + i;
            case String s when s.isBlank() -> "blank string";
            case String s -> "string of length " + s.length();
            case Circle c -> String.format("circle, area %.1f", Math.PI * c.r() * c.r());
            case Rect(double w, double h) -> "rect " + w + "x" + h;   // record pattern
            default -> "something else: " + o.getClass().getSimpleName();
        };
    }

    public static void main(String[] args) {
        Object[] things = {7, 500, "  ", "hello", new Circle(1), new Rect(2, 3), 4.5, null};
        for (Object t : things) System.out.println(describe(t));
    }
}`, { note: '<p>Cases are tried <b>top to bottom</b>. A type pattern <code>case Integer i</code> tests the type and binds a variable; <code>when</code> adds a guard; a record pattern takes the record apart. The compiler rejects a case that can never match because an earlier one <b>dominates</b> it, such as <code>case Integer i</code> before <code>case Integer i when i &gt; 100</code>, or <code>case CharSequence cs</code> before <code>case String s</code>. With sealed types (Module 18) the compiler can prove a switch exhaustive without a default.</p>' })}
${predict('m3-dominance', code`
public class Main {
    static String f(Object o) {
        return switch (o) {
            case CharSequence cs -> "char sequence";
            case String s -> "string";
            default -> "other";
        };
    }
    public static void main(String[] args) {
        System.out.println(f("hi"));
    }
}`, '<p>Every String is a CharSequence, so <code>case String s</code> can never be reached: “this case label is dominated by a preceding case label”. Put the more specific type first.</p>', { ce: true })}`
      },
      {
        id: 'ternary', title: 'The ternary operator as control flow',
        html: `<p><code>cond ? a : b</code> is an <b>expression</b>, not a statement. Use it to choose a <i>value</i>; use <code>if</code> to choose an <i>action</i>.</p>
${predict('m3-ternary-stmt', code`
public class Main {
    static void a() { System.out.println("a"); }
    static void b() { System.out.println("b"); }
    public static void main(String[] args) {
        boolean flag = true;
        flag ? a() : b();
    }
}`, '<p>A ternary on its own is “not a statement” (only assignments, calls, <code>++</code>/<code>--</code> and <code>new</code> can stand alone as statements). It also could not work here: <code>void</code> methods produce no value to choose between. Use <code>if (flag) a(); else b();</code>.</p>', { ce: true })}
<ul><li>Only one of the two branches is evaluated, so <code>x != 0 ? 10 / x : 0</code> is safe.</li>
<li>The result type follows the promotion rules from Module 2: <code>true ? 1 : 2.0</code> is <code>1.0</code>, and mixing a wrapper with a primitive unboxes (and can throw NPE).</li>
<li>Nested ternaries associate to the right. One level is fine; two levels belong in an if/else or a switch expression.</li></ul>`
      },
      {
        id: 'loops', title: 'for, while and do-while',
        html: `${c(`for (init; condition; update) body      // init once; test before each pass; update after each pass
while (condition) body                  // test before each pass: may run 0 times
do body while (condition);              // test after each pass: runs at least once (note the ;)`)}
${run('m3-loops', code`
public class Main {
    public static void main(String[] args) {
        for (int i = 0, j = 10; i < j; i += 3, j -= 3)       // two variables, comma updates
            System.out.print("(" + i + "," + j + ") ");
        System.out.println();

        int n = 0;
        while (n > 0) System.out.println("while body");     // never runs
        do System.out.println("do-while body runs once"); while (n > 0);

        int digits = 0, value = 90210;
        do { digits++; value /= 10; } while (value != 0);  // also correct for 0
        System.out.println("digits = " + digits);

        int i;
        for (i = 0; i < 3; i++);                             // note the semicolon
        {
            System.out.println("i = " + i);
        }
        int k = 0;
        for (;;) {                                           // every part is optional
            if (++k == 4) break;
        }
        System.out.println("k = " + k);
    }
}`, { note: '<ul><li>The init part can declare several variables <b>of one type</b> (<code>int i = 0, j = 10</code>); the update part takes a comma-separated list of expressions.</li><li>A variable declared in the init part exists only inside the loop. Declare it before the loop if you need its final value.</li><li>do-while is the natural loop for “run, then decide”: counting the digits of 0 needs one pass, which a while loop would skip.</li><li><code>for (i = 0; i &lt; 3; i++);</code> has an empty body. The loop runs to completion, then the block runs once with i = 3. Same bug as <code>if (…);</code>.</li></ul>' })}
<h3>Choosing the right loop</h3>
<div class="table-wrap"><table><tr><th>Situation</th><th>Loop</th></tr>
<tr><td>Known number of steps, or you need the index</td><td><code>for</code></td></tr>
<tr><td>Visit every element, no index needed, no removal</td><td>enhanced <code>for</code></td></tr>
<tr><td>Repeat until a condition changes (unknown count)</td><td><code>while</code></td></tr>
<tr><td>The body must run once before testing (menus, input validation)</td><td><code>do-while</code></td></tr>
<tr><td>Removing elements while iterating</td><td>an explicit <code>Iterator</code>, or <code>removeIf</code></td></tr>
<tr><td>Transform/filter/aggregate a collection</td><td>a stream (Module 17), if it reads more clearly</td></tr></table></div>`
      },
      {
        id: 'foreach', title: 'The enhanced for loop and what it hides',
        html: `<p>The compiler rewrites the enhanced for loop into one of two forms:</p>
${c(`// for (int x : arr) body;           →  for an ARRAY
int[] $a = arr;                       // the array reference is copied once
for (int $i = 0; $i < $a.length; $i++) { int x = $a[$i]; body; }

// for (String s : list) body;        →  for an ITERABLE
for (Iterator<String> $it = list.iterator(); $it.hasNext(); ) { String s = $it.next(); body; }`)}
<p>Every limitation follows from those two rewrites:</p>
<ul><li>The loop variable is a <b>copy</b>. Assigning to it does not change the array or list.</li>
<li>No index is available, so you cannot compare neighbours or know your position without a counter.</li>
<li>Reassigning the array variable inside the loop has no effect, because the loop uses the copied reference.</li>
<li>A <code>null</code> array or collection throws NullPointerException immediately.</li>
<li>Adding to or removing from the collection directly (not through the iterator) usually throws <code>ConcurrentModificationException</code>.</li></ul>
${predict('m3-foreach-copy', code`
public class Main {
    public static void main(String[] args) {
        int[] arr = {1, 2, 3};
        for (int x : arr) x = x * 10;
        System.out.println(arr[0] + " " + arr[1] + " " + arr[2]);

        StringBuilder[] sbs = {new StringBuilder("a"), new StringBuilder("b")};
        for (StringBuilder sb : sbs) sb.append("!");
        System.out.println(sbs[0] + " " + sbs[1]);

        int[] nums = {1, 2, 3};
        for (int v : nums) {
            System.out.print(v + " ");
            nums = new int[]{7, 8, 9, 10};
        }
        System.out.println("| nums now has " + nums.length);
    }
}`, '<ul><li><code>x</code> is a copy of each int, so the array is unchanged.</li><li><code>sb</code> is a copy of each <b>reference</b>, but it points at the real object, so <code>append</code> changes the real StringBuilders. Same rule as pass-by-value in Module 4.</li><li>The loop captured the original array once, so reassigning <code>nums</code> does not change what is being iterated.</li></ul>')}
${predict('m3-cme', code`
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> a = new ArrayList<>(List.of("x", "y", "z", "w"));
        try {
            for (String s : a) if (s.equals("y")) a.remove(s);
        } catch (java.util.ConcurrentModificationException e) {
            System.out.println("CME, list = " + a);
        }

        List<String> b = new ArrayList<>(List.of("x", "y", "z"));
        for (String s : b) if (s.equals("y")) b.remove(s);
        System.out.println("no exception?! list = " + b);

        List<String> c = new ArrayList<>(List.of("x", "y", "z", "y"));
        for (Iterator<String> it = c.iterator(); it.hasNext(); )
            if (it.next().equals("y")) it.remove();
        System.out.println("iterator.remove: " + c);

        List<String> d = new ArrayList<>(List.of("x", "y", "z", "y"));
        d.removeIf(s -> s.equals("y"));
        System.out.println("removeIf: " + d);
    }
}`, '<p>The iterator remembers the list’s modification count, and <code>next()</code> throws when the list was changed behind its back (“fail-fast”). Removing “y” from <code>[x, y, z]</code> is the famous exception to the rule: after the removal the list has size 2 and the cursor is at 2, so <code>hasNext()</code> returns false, the loop ends, <code>next()</code> is never called, and no exception is thrown. “z” is silently never visited. Fail-fast is best-effort, not a guarantee. Remove through <code>Iterator.remove()</code> or use <code>removeIf</code>. Module 13 covers this in depth.</p>')}`
      },
      {
        id: 'jumps', title: 'break, continue and labels',
        html: `<ul><li><code>break</code> exits the innermost <b>loop or switch</b>. It does not exit an <code>if</code>.</li>
<li><code>continue</code> skips to the next iteration of the innermost loop. In a <code>for</code> loop the update part still runs; in a <code>while</code> loop it jumps straight to the condition, so an increment at the bottom of the body gets skipped. That is a classic infinite loop.</li>
<li>A <b>label</b> (<code>outer:</code>) names a statement. <code>break outer;</code> exits the labeled statement; <code>continue outer;</code> starts the next iteration of the labeled <b>loop</b>.</li></ul>
${run('m3-labels', code`
public class Main {
    public static void main(String[] args) {
        int[][] grid = {{1, 2, 3}, {4, -5, 6}, {7, 8, 9}};
        int target = -5;
        int foundRow = -1, foundCol = -1;
        search:
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[r].length; c++) {
                if (grid[r][c] == target) {
                    foundRow = r; foundCol = c;
                    break search;                   // leaves BOTH loops
                }
            }
        }
        System.out.println("found at " + foundRow + "," + foundCol);

        rows:
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[r].length; c++) {
                if (grid[r][c] < 0) {
                    System.out.println("row " + r + " has a negative, skipping the rest of it");
                    continue rows;                  // next row, not next column
                }
            }
            System.out.println("row " + r + " is all positive");
        }

        block: {
            System.out.println("in block");
            if (target < 0) break block;            // labels work on any block
            System.out.println("not printed");
        }
        System.out.println("after block");
    }
}`, { note: '<p>Labeled break is <b>not</b> goto: it can only jump <b>out</b> of an enclosing statement, to the point just after it. You cannot jump backwards, sideways or into a block. (<code>goto</code> is a reserved word in Java that does nothing.) <code>continue</code> with a label must name a loop. In real code, a labeled break is often better written as a small method that returns, but in an interview it is the cleanest way to stop a nested search.</p>' })}
${predict('m3-continue-while', code`
public class Main {
    public static void main(String[] args) {
        int i = 0, guard = 0;
        while (i < 5) {
            if (++guard > 20) { System.out.println("stuck at i = " + i); break; }
            if (i == 2) continue;
            System.out.print(i + " ");
            i++;
        }
        System.out.println();
        for (int j = 0; j < 5; j++) {
            if (j == 2) continue;
            System.out.print(j + " ");
        }
        System.out.println();
    }
}`, '<p>In the while loop, <code>continue</code> at i == 2 jumps to the condition and skips <code>i++</code>, so i stays 2 forever (the guard stops it). In the for loop, <code>continue</code> still runs the update <code>j++</code>, so it just skips 2. When you convert a for loop into a while loop, check every continue.</p>')}`
      },
      {
        id: 'unreachable', title: 'Unreachable code and infinite loops',
        html: `<p>Java rejects statements the compiler can prove will never run. The rules are deliberately simple, so the results can surprise you:</p>
<div class="table-wrap"><table><tr><th>Code</th><th>Compiles?</th><th>Why</th></tr>
<tr><td><code>while (false) { … }</code></td><td>❌</td><td>the body is unreachable</td></tr>
<tr><td><code>for (;false;) { … }</code></td><td>❌</td><td>same</td></tr>
<tr><td><code>if (false) { … }</code></td><td>✅</td><td>special exemption, so constant flags like <code>if (DEBUG)</code> can switch code off</td></tr>
<tr><td><code>while (true) { … }</code> with no break, then more code</td><td>❌</td><td>the code after the loop is unreachable</td></tr>
<tr><td><code>while (true) { … break; }</code>, then more code</td><td>✅</td><td>a break makes the end reachable</td></tr>
<tr><td>a statement after <code>return</code>, <code>break</code>, <code>continue</code>, <code>throw</code> in the same block</td><td>❌</td><td>unreachable</td></tr>
<tr><td><code>final boolean F = false; while (F) {}</code></td><td>❌</td><td>a final constant counts as a constant expression</td></tr>
<tr><td><code>boolean f = false; while (f) {}</code></td><td>✅</td><td>not a constant, so the compiler does not reason about its value</td></tr></table></div>
<div data-widget="quiz" data-id="jm3b"></div>
${predict('m3-unreachable', code`
public class Main {
    static int f() {
        while (true) {
            System.out.println("working");
        }
        return 1;
    }
    public static void main(String[] args) {
        System.out.println(f());
    }
}`, '<p><code>while (true)</code> with no <code>break</code> can never finish, so <code>return 1;</code> is unreachable: compile error. Delete the return and it compiles: a method whose end cannot be reached does not need a return statement, even though it declares <code>int</code>.</p>', { ce: true })}
${run('m3-no-return-needed', code`
public class Main {
    static int firstEven(int[] a) {
        for (int i = 0; ; i++) {                 // no condition: runs until return or exception
            if (a[i] % 2 == 0) return a[i];
        }
    }                                            // no return needed: the end is unreachable
    static int sign(int x) {
        if (x > 0) return 1;
        else if (x < 0) return -1;
        else return 0;
    }
    public static void main(String[] args) {
        System.out.println(firstEven(new int[]{3, 7, 8, 5}));
        System.out.println(sign(-9));
        try {
            firstEven(new int[]{1, 3});
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println(e.getMessage());
        }
    }
}`, { note: '<p>A non-void method needs every path to end in <code>return</code> or <code>throw</code>. An infinite loop counts as an ending. But <code>if (x &gt; 0) return 1; if (x &lt;= 0) return 0;</code> does <b>not</b> compile: the compiler does not check that two conditions cover all cases, so it sees a path that falls off the end.</p>' })}`
      },
      {
        id: 'bugs', title: 'Common loop bugs',
        html: `${predict('m3-byte-loop', code`
public class Main {
    public static void main(String[] args) {
        int passes = 0;
        for (byte b = 0; b < 128; b++) {
            if (++passes > 300) { System.out.println("infinite! b = " + b); break; }
        }
        int count = 0;
        for (int i = Integer.MAX_VALUE - 2; i <= Integer.MAX_VALUE; i++) {
            if (++count > 5) { System.out.println("infinite! i = " + i); break; }
        }
        int steps = 0;
        for (int i = 10; i >= 0; i -= 3) steps++;
        System.out.println("steps = " + steps);
        int n = 5, total = 0;
        for (int i = 1; i < n; i++) total += i;
        System.out.println("1..n-1 = " + total + " (wanted 1..n = 15)");
    }
}`, '<ul><li>A byte can never reach 128: after 127, <code>b++</code> wraps to -128 and the condition is true forever. (<code>b &lt; 128</code> compiles because b is promoted to int.)</li><li>Every int is <code>&lt;= Integer.MAX_VALUE</code>, so that condition is always true, and <code>i++</code> wraps to MIN_VALUE. Any loop up to and including the maximum of its type never ends. Use <code>&lt;</code> with a wider type, or a do-while that tests before incrementing.</li><li>10, 7, 4, 1 = 4 steps. A step that skips past the end needs <code>&gt;=</code>/<code>&lt;=</code>, never <code>!=</code> (<code>i != 0</code> here would pass 1, -2, … forever).</li><li>Off-by-one: <code>&lt; n</code> vs <code>&lt;= n</code>. Decide whether your range is inclusive before writing the loop.</li></ul>')}
<div class="table-wrap"><table><tr><th>Bug</th><th>Symptom</th><th>Fix</th></tr>
<tr><td><code>;</code> after <code>for(…)</code>, <code>while(…)</code>, <code>if(…)</code></td><td>body runs once, or the loop hangs</td><td>always use braces; most IDEs warn</td></tr>
<tr><td><code>i &lt;= arr.length</code></td><td>ArrayIndexOutOfBoundsException on the last pass</td><td><code>i &lt; arr.length</code></td></tr>
<tr><td>floating-point counter with <code>!=</code></td><td>never hits the exact value (Module 2)</td><td>count with an int, compute the double</td></tr>
<tr><td>loop up to MAX_VALUE of its type, or a byte/short counter</td><td>infinite loop through wrap-around</td><td>wider type, or a different condition</td></tr>
<tr><td><code>continue</code> before the increment in a while loop</td><td>infinite loop</td><td>increment first, or use a for loop</td></tr>
<tr><td>changing the loop variable inside a for body</td><td>skipped or repeated elements</td><td>leave the counter to the update part</td></tr>
<tr><td>removing from a list in for-each</td><td>ConcurrentModificationException, or silently skipped elements</td><td><code>Iterator.remove()</code>, <code>removeIf</code>, or loop backwards by index</td></tr>
<tr><td>removing by index going forwards</td><td>the element after each removal is skipped</td><td>loop from the end: <code>for (int i = list.size() - 1; i &gt;= 0; i--)</code></td></tr>
<tr><td>calling an expensive method in the condition</td><td>slow: <code>i &lt; list.size()</code> is fine, <code>i &lt; computeLimit()</code> may not be</td><td>store the limit in a local first</td></tr>
<tr><td><code>s = s + x</code> inside a loop</td><td>O(n²) string building</td><td><code>StringBuilder</code> (Module 6)</td></tr></table></div>`
      },
      {
        id: 'drills', title: 'More predict-the-output drills',
        html: `${predict('m3-d-switch-char', code`
public class Main {
    public static void main(String[] args) {
        String word = "Java21!";
        int vowels = 0, digits = 0, other = 0;
        for (char ch : word.toLowerCase().toCharArray()) {
            switch (ch) {
                case 'a', 'e', 'i', 'o', 'u' -> vowels++;
                case '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' -> digits++;
                default -> other++;
            }
        }
        System.out.println(vowels + " " + digits + " " + other);
        char grade = 'B';
        switch (grade) {
            case 'A': System.out.print("Excellent ");
            case 'B': System.out.print("Good ");
            case 'C': System.out.print("Pass "); break;
            case 'D': System.out.print("Fail ");
        }
        System.out.println();
    }
}`, '<p>j, v are “other”; the two a’s are vowels; 2 and 1 are digits; ! is other: 2 vowels, 2 digits, 3 other. The second switch uses colon labels with fall-through: B prints “Good”, falls into C (“Pass”), and stops at the break.</p>')}
${predict('m3-d-nested', code`
public class Main {
    public static void main(String[] args) {
        int count = 0;
        for (int i = 0; i < 4; i++)
            for (int j = i; j < 4; j++)
                count++;
        System.out.println(count);
        outer:
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= 3; j++) {
                if (j == 2) continue outer;
                if (i == 3) break outer;
                System.out.print(i + "" + j + " ");
            }
        }
        System.out.println();
    }
}`, '<p>The inner loop runs 4 + 3 + 2 + 1 = 10 times: the triangle pattern behind every “all pairs” loop (n(n+1)/2). In the labeled loops, j == 2 jumps to the next i, so each row prints only its j = 1 entry, and at i = 3 the break ends everything before printing.</p>')}
${predict('m3-d-dowhile', code`
public class Main {
    public static void main(String[] args) {
        int x = 10;
        do {
            System.out.print(x + " ");
            x -= 4;
        } while (x > 0);
        System.out.println("| x = " + x);
        int y = 10;
        while (y-- > 7) System.out.print(y + " ");
        System.out.println("| y = " + y);
        int z = 0;
        while (++z < 3);
        System.out.println("z = " + z);
    }
}`, '<ul><li>do-while: prints 10, 6, 2, then x = -2 fails the test.</li><li><code>y-- &gt; 7</code> compares the <b>old</b> value, then decrements: compare 10 (y = 9, print 9), 9 (print 8), 8 (print 7), then compare 7, which fails, but y still decrements to 6.</li><li><code>while (++z &lt; 3);</code> is a loop with an empty body; it does all its work in the condition and stops at z = 3.</li></ul>')}
${predict('m3-d-yield', code`
public class Main {
    public static void main(String[] args) {
        for (int m = 1; m <= 12; m += 4) {
            int days = switch (m) {
                case 2:
                    yield 28;
                case 4: case 6: case 9: case 11:
                    yield 30;
                default:
                    System.out.print("(31) ");
                    yield 31;
            };
            System.out.println("month " + m + ": " + days);
        }
    }
}`, '<p>A switch <b>expression</b> can also use colon labels; then every branch must end with <code>yield</code>. m runs 1, 5, 9: months 1 and 5 hit <code>default</code> (31, and the print), month 9 yields 30.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Which types can you switch on? Why not long?', `<p>Classic switch: <code>byte, short, char, int</code>, their wrappers, <code>String</code> and enums. From Java 21, pattern matching allows any reference type. Not <code>long, float, double, boolean</code> (primitive patterns are only in preview up to Java 25). The reason is the bytecode: <code>tableswitch</code> and <code>lookupswitch</code> take 32-bit int keys. Strings reduce to an int with <code>hashCode()</code>, enums with <code>ordinal()</code>, and floating-point equality is unreliable anyway.</p>`, ['How does a String switch work internally? (hashCode lookupswitch, then equals, then a second switch.)', 'What happens if the selector is null?'])}
${iq('What is fall-through? When is it useful?', `<p>In a colon-style switch, execution continues from the matched case into the following cases until a break. It is useful for grouping labels (<code>case 1: case 7: weekend</code>), and occasionally for cumulative actions (each level adds more). It is mostly a source of bugs, so modern code uses arrow labels, which never fall through and accept comma-separated labels.</p>`)}
${iq('Switch statement vs switch expression?', `<p>A statement performs actions and need not cover every value. An expression produces a value (<code>int x = switch …</code>), must be exhaustive (default, all enum constants, or a sealed hierarchy), uses <code>-&gt;</code> or <code>yield</code> to produce the value, and cannot be left with return/break/continue. Arrow labels give no fall-through and a separate scope for each case.</p>`, ['What is yield? Is it a keyword? (A contextual keyword: still usable as a variable name.)', 'Why doesn’t an enum switch expression need a default?'])}
${iq('Is switch faster than if-else?', `<p>Often, for many cases: a dense switch compiles to a <code>tableswitch</code> (O(1) jump) and a sparse one to a <code>lookupswitch</code> (O(log n)), while an if-else chain is O(n) comparisons. In practice the JIT optimises both, so choose for readability. Use switch for one value against many constants, and if-else for ranges and unrelated conditions.</p>`)}
${iq('Difference between while and do-while?', `<p>while tests before each pass, so its body can run zero times. do-while tests after, so its body runs at least once; it ends with a semicolon. Use do-while for “run, then decide” logic, like showing a menu until the user quits, or retrying input until it is valid.</p>`)}
${iq('What are the limitations of the enhanced for loop?', `<p>It works on arrays and any <code>Iterable</code>. You have no index; the loop variable is a copy, so assigning to it changes nothing; you cannot iterate backwards or two collections in step; and structurally modifying the collection during the loop throws ConcurrentModificationException (best-effort). It desugars to an indexed loop for arrays and an Iterator loop for collections.</p>`, ['How do you safely remove while iterating? (Iterator.remove, removeIf, or iterate a copy.)', 'Why does removing the second-to-last element not throw?'])}
${iq('What does a labeled break do? Does Java have goto?', `<p>A label names a statement; <code>break label</code> exits that statement and <code>continue label</code> starts the next iteration of that loop. The typical use is leaving nested loops in one step. <code>goto</code> is reserved but unused. Labeled break only jumps forward, out of a block, so it keeps structured control flow, unlike goto.</p>`)}
${iq('Why does while(false) fail to compile when if(false) is fine?', `<p>The language rejects provably unreachable statements, and the body of <code>while (false)</code> is unreachable. <code>if</code> is exempted on purpose so that constant flags (<code>static final boolean DEBUG = false; if (DEBUG) …</code>) can switch code off; javac simply leaves that code out. Similarly, code after <code>while (true)</code> without a break is unreachable.</p>`)}
${iq('Write three infinite loops. How do you stop one safely?', `<p><code>for (;;) {}</code>, <code>while (true) {}</code>, <code>do {} while (true);</code>, plus accidental ones: <code>for (byte b = 0; b &lt; 128; b++)</code>, <code>i &lt;= Integer.MAX_VALUE</code>, a <code>continue</code> before the increment. Intentional infinite loops (servers, worker threads) exit through <code>break</code>/<code>return</code> on a condition, or by checking <code>Thread.currentThread().isInterrupted()</code> (or a <code>volatile</code> flag) so another thread can stop them (Module 19).</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m3-p-fizzbuzz', 'FizzBuzz, then the version interviewers actually want', `<p>Print 1 to 15, replacing multiples of 3 with Fizz, of 5 with Buzz, of both with FizzBuzz. Then write a second version where the rules (3 → Fizz, 5 → Buzz, 7 → Bazz) come from arrays, so adding a rule needs no new <code>if</code>.</p>`, code`
public class Main {
    static String classic(int i) {
        return switch ((i % 3 == 0 ? 1 : 0) + (i % 5 == 0 ? 2 : 0)) {
            case 1 -> "Fizz";
            case 2 -> "Buzz";
            case 3 -> "FizzBuzz";
            default -> String.valueOf(i);
        };
    }
    static String general(int i, int[] divisors, String[] words) {
        StringBuilder sb = new StringBuilder();
        for (int k = 0; k < divisors.length; k++)
            if (i % divisors[k] == 0) sb.append(words[k]);
        return sb.length() == 0 ? String.valueOf(i) : sb.toString();
    }
    public static void main(String[] args) {
        StringBuilder line = new StringBuilder();
        for (int i = 1; i <= 15; i++) line.append(classic(i)).append(i < 15 ? " " : "");
        System.out.println(line);
        int[] d = {3, 5, 7};
        String[] w = {"Fizz", "Buzz", "Bazz"};
        for (int i : new int[]{21, 35, 105, 11}) System.out.print(general(i, d, w) + " ");
        System.out.println();
    }
}`, { num: 'P1', sub: '%, switch expression, data-driven rules', level: 'basic', explain: '<p>The classic trap is checking 3 and 5 before 15, so 15 prints “Fizz”. Encoding both tests as bits (1 + 2) and switching on the sum avoids ordering entirely. The general version appends a word for each matching rule, which is the extensible design interviewers ask for as a follow-up.</p>' })}
${prob('m3-p-primes', 'Prime check and the sieve', `<p>Write <code>isPrime(n)</code> that only tries divisors up to √n and skips even numbers, and <code>primesUpTo(n)</code> using the Sieve of Eratosthenes. Print the primes up to 50 and the number of primes below 1,000,000.</p>`, code`
public class Main {
    static boolean isPrime(int n) {
        if (n < 2) return false;
        if (n < 4) return true;             // 2 and 3
        if (n % 2 == 0) return false;
        for (int d = 3; (long) d * d <= n; d += 2)
            if (n % d == 0) return false;
        return true;
    }
    static boolean[] sieve(int n) {
        boolean[] composite = new boolean[n + 1];
        for (int p = 2; (long) p * p <= n; p++)
            if (!composite[p])
                for (int m = p * p; m <= n; m += p) composite[m] = true;
        return composite;
    }
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i <= 50; i++) if (isPrime(i)) sb.append(i).append(' ');
        System.out.println(sb.toString().trim());
        boolean[] comp = sieve(1_000_000);
        int count = 0;
        for (int i = 2; i < 1_000_000; i++) if (!comp[i]) count++;
        System.out.println("primes below 1,000,000: " + count);
        System.out.println(isPrime(2147483647));
    }
}`, { num: 'P2', sub: 'loop bounds, √n, nested loops', level: 'medium', hint: '<p>If n = a × b, one factor is at most √n, so stop at <code>d * d &lt;= n</code>. Write <code>(long) d * d</code> so that it cannot overflow near MAX_VALUE.</p>', explain: '<p>Trial division up to √n is O(√n) per number. The sieve marks multiples of each prime starting at p² (smaller multiples were marked by smaller primes) and runs in O(n log log n). 2147483647 (MAX_VALUE) is prime, and checking it would overflow <code>d * d</code> in int arithmetic: d reaches 46341, whose square is over MAX_VALUE.</p>' })}
${prob('m3-p-fib', 'Fibonacci until it overflows', `<p>Print Fibonacci numbers 0, 1, 1, 2, 3, … using a loop with two variables (no array, no recursion), and stop at the last value that fits in a <code>long</code>. Report how many terms that is, without catching an exception.</p>`, code`
public class Main {
    public static void main(String[] args) {
        long a = 0, b = 1;
        int index = 0;
        StringBuilder first = new StringBuilder();
        while (true) {
            if (index < 12) first.append(a).append(' ');
            if (a > Long.MAX_VALUE - b) break;     // a + b would overflow
            long next = a + b;
            a = b;
            b = next;
            index++;
        }
        System.out.println(first.toString().trim());
        System.out.println("F(" + index + ") = " + a);
        System.out.println("F(" + (index + 1) + ") = " + b + " (b still fits)");
        System.out.println("F(" + (index + 2) + ") would overflow: " + (a + b));
    }
}`, { num: 'P3', sub: 'while(true) + break, overflow pre-check', level: 'basic', explain: '<p>The check <code>a &gt; Long.MAX_VALUE - b</code> is <code>a + b &gt; MAX</code> rearranged so that it cannot itself overflow. The loop stops with F(91) in a and F(92) in b, the largest Fibonacci number a long can hold; F(93) wraps to a negative number. Using <code>Math.addExact</code> and catching the exception also works, but checking first avoids using exceptions for normal control flow.</p>' })}
${prob('m3-p-gcd', 'GCD and LCM (Euclid)', `<p>Write <code>gcd(a, b)</code> with a loop (Euclid: gcd(a, b) = gcd(b, a % b)), and <code>lcm(a, b)</code> that does not overflow for large inputs. Handle zero and negative numbers.</p>`, code`
public class Main {
    static long gcd(long a, long b) {
        a = Math.abs(a); b = Math.abs(b);
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;                         // gcd(x, 0) = |x|
    }
    static long lcm(long a, long b) {
        if (a == 0 || b == 0) return 0;
        return Math.abs(a / gcd(a, b) * b);   // divide first to keep it small
    }
    public static void main(String[] args) {
        System.out.println(gcd(48, 18) + " " + gcd(-48, 18) + " " + gcd(0, 7) + " " + gcd(17, 5));
        System.out.println(lcm(4, 6) + " " + lcm(21, 6) + " " + lcm(0, 5));
        long a = 3_000_000_000L, b = 2_000_000_000L;
        System.out.println("naive a*b/gcd: " + (a * b / gcd(a, b)));
        System.out.println("safe a/gcd*b:  " + lcm(a, b));
    }
}`, { num: 'P4', sub: 'while loop, %, overflow-aware formula', level: 'basic', explain: '<p>Euclid’s loop shrinks quickly: O(log min(a, b)) steps. In the naive LCM, <code>a * b</code> = 6 × 10<sup>18</sup> fits, but slightly larger inputs would overflow before the division. Dividing first (<code>a / gcd * b</code>) keeps the intermediate value as small as the answer.</p>' })}
${prob('m3-p-pyramid', 'Patterns with nested loops', `<p>Print a centred pyramid of height 4, then a diamond of height 5, using only nested loops and <code>System.out.print</code>. Work out the formula for spaces and stars on row i before coding.</p>`, code`
public class Main {
    static void pyramid(int h) {
        for (int i = 1; i <= h; i++) {
            for (int s = 0; s < h - i; s++) System.out.print(' ');
            for (int k = 0; k < 2 * i - 1; k++) System.out.print('*');
            System.out.println();
        }
    }
    static void diamond(int h) {                 // h must be odd
        int mid = h / 2;
        for (int i = 0; i < h; i++) {
            int dist = Math.abs(mid - i);        // 2,1,0,1,2 for h = 5
            System.out.println(" ".repeat(dist) + "*".repeat(2 * (mid - dist) + 1));
        }
    }
    public static void main(String[] args) {
        pyramid(4);
        System.out.println();
        diamond(5);
    }
}`, { num: 'P5', sub: 'nested loops, formulas per row', level: 'basic', explain: '<p>Row i (from 1) of a pyramid of height h has <code>h - i</code> spaces and <code>2i - 1</code> stars. The diamond uses the distance from the middle row, so one loop draws both halves. <code>String.repeat</code> (Java 11) replaces the inner loops when you are allowed to use it.</p>' })}
${prob('m3-p-menu', 'Menu loop with Scanner (do-while + switch)', `<p>Write a bank menu: 1 = deposit, 2 = withdraw, 3 = balance, 0 = quit. Keep showing the menu until 0. Reject invalid options and withdrawals larger than the balance. Read input with <code>Scanner</code>.</p>`, code`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        double balance = 0;
        int choice;
        do {
            System.out.print("1) deposit 2) withdraw 3) balance 0) quit: ");
            choice = in.nextInt();
            switch (choice) {
                case 1 -> {
                    double amt = in.nextDouble();
                    if (amt <= 0) System.out.println("amount must be positive");
                    else { balance += amt; System.out.println("deposited " + amt); }
                }
                case 2 -> {
                    double amt = in.nextDouble();
                    if (amt > balance) System.out.println("insufficient funds");
                    else { balance -= amt; System.out.println("withdrew " + amt); }
                }
                case 3 -> System.out.println("balance: " + balance);
                case 0 -> System.out.println("bye");
                default -> System.out.println("invalid option " + choice);
            }
        } while (choice != 0);
    }
}`, { num: 'P6', sub: 'do-while, arrow switch, Scanner', level: 'basic', stdin: '1 500\n2 800\n2 120.5\n7\n3\n0', explain: '<p>do-while fits because the menu must appear at least once. Arrow cases with blocks keep each option’s local variables separate (both cases can declare <code>amt</code>, which a colon-style switch would reject as a duplicate). The prompts appear without line breaks in the output because the typed input is not echoed.</p>' })}
${prob('m3-p-matrix-search', 'Search a sorted matrix (labeled break vs a smarter loop)', `<p>A matrix has every row and every column sorted ascending. Find a target (a) with nested loops and a labeled break, then (b) in O(rows + cols) by starting at the top-right corner. Count the cells each version inspects.</p>`, code`
public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {1, 4, 7, 11},
            {2, 5, 8, 12},
            {3, 6, 9, 16},
            {10, 13, 14, 17}};
        int target = 14;

        int checks = 0, fr = -1, fc = -1;
        find:
        for (int r = 0; r < m.length; r++)
            for (int c = 0; c < m[r].length; c++) {
                checks++;
                if (m[r][c] == target) { fr = r; fc = c; break find; }
            }
        System.out.println("brute force: (" + fr + "," + fc + ") after " + checks + " checks");

        int r = 0, c = m[0].length - 1;
        checks = 0;
        while (r < m.length && c >= 0) {
            checks++;
            if (m[r][c] == target) break;
            if (m[r][c] > target) c--;      // everything below in this column is bigger
            else r++;                       // everything left in this row is smaller
        }
        System.out.println("staircase:   (" + r + "," + c + ") after " + checks + " checks");
    }
}`, { num: 'P7', sub: 'labeled break, while with two pointers', level: 'medium', explain: '<p>From the top-right corner, each comparison rules out a whole row or column: too big, move left; too small, move down. At most rows + cols steps. The labeled break is the clean way to stop the brute-force version; without a label you would need a boolean flag checked by the outer loop.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Explain the dangling-else rule and the <code>if (…);</code> bug.</li>
<li>Trace any fall-through switch, including one with <code>default</code> in the middle.</li>
<li>List the allowed switch selector types, explain why long is excluded, and describe tableswitch, lookupswitch and the String hashCode/equals trick.</li>
<li>Write switch expressions with arrows, multiple labels, blocks with <code>yield</code>, and patterns with <code>when</code> guards; explain exhaustiveness and dominance.</li>
<li>Explain what for-each compiles to, and predict its behaviour when you assign the loop variable or modify the collection.</li>
<li>Use labeled break and continue, and explain why that is not goto.</li>
<li>Say which unreachable-code cases fail to compile, and why <code>if (false)</code> is allowed.</li>
<li>Spot the byte-counter, MAX_VALUE, while-continue and off-by-one infinite-loop bugs at a glance.</li></ul>
${J.doneButton('jm-03')}`
      }
    ]
  });
})();

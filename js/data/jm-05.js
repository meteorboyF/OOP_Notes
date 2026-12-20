// Java Mastery · Module 5: Arrays.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm5a = { q: '<p>After <code>int[] a, b[];</code> what are the types of <code>a</code> and <code>b</code>?</p>', opts: ['both <code>int[]</code>', '<code>a</code> is <code>int[]</code>, <code>b</code> is <code>int[][]</code>', '<code>a</code> is <code>int</code>, <code>b</code> is <code>int[]</code>', 'compile error'], ans: 1, why: '<p><code>int[]</code> before the names applies to every variable in the declaration, and brackets after a name add another dimension for that variable only. So b gets <code>int[]</code> + <code>[]</code> = <code>int[][]</code>. In <code>int a[], b;</code>, a is <code>int[]</code> and b is a plain <code>int</code>. Always write <code>int[] a</code> and one variable per line.</p>' };
  Qz.jm5b = { q: '<p><code>String[] names = new String[3];</code> What does <code>names[0].length()</code> do?</p>', opts: ['returns 0', 'returns 3', 'throws <code>NullPointerException</code>', 'compile error: names[0] is not initialised'], ans: 2, why: '<p>Array elements always get default values: 0, 0.0, false, <code>\\u0000</code>, or <b>null</b> for references. So the array exists, with three null slots, and calling a method on null throws. The compiler cannot check array elements the way it checks local variables (definite assignment).</p>' };
  Qz.jm5c = { q: '<p><code>int[][] a = {{1, 2}, {3}};</code> <code>int[][] b = a.clone();</code> <code>b[0][0] = 99;</code> What is <code>a[0][0]</code>?</p>', opts: ['1', '99', 'compile error', '<code>ArrayIndexOutOfBoundsException</code>'], ans: 1, why: '<p><code>clone()</code> on an array is <b>shallow</b>: it copies the outer array, whose elements are references to the same row arrays. So <code>b[0]</code> and <code>a[0]</code> are the same row. A deep copy clones each row: <code>for (int i…) b[i] = a[i].clone();</code></p>' };
  Qz.jm5d = { q: '<p>Which <code>Arrays.sort</code> is guaranteed to be <b>stable</b> (equal elements keep their order)?</p>', opts: ['<code>Arrays.sort(int[])</code> only', '<code>Arrays.sort(Object[])</code> and <code>Arrays.sort(T[], Comparator)</code>', 'Neither', 'Both, always'], ans: 1, why: '<p>Object arrays are sorted with TimSort (a merge sort / insertion sort hybrid), which the API guarantees to be stable. Primitive arrays use Dual-Pivot Quicksort, which is not stable, but for primitives nobody can tell the difference: two equal ints are indistinguishable.</p>' };

  page('jm-05', {
    title: 'Module 5 · Arrays',
    intro: `<p>Arrays are the simplest data structure in Java and the base of almost every collection (ArrayList, HashMap and ArrayDeque are all built on arrays). Interviews use them in two ways: <b>language questions</b> (declaration oddities, default values, covariance, shallow copies, <code>Arrays.asList</code>) and <b>coding problems</b> (two pointers, prefix sums, Kadane, matrix rotation, intervals). This module covers both.</p>
${note('By the end you can explain', `<ul><li>every way to declare, create and initialise an array, and the confusing forms</li><li>what an array is to the JVM: an object with a fixed length and a runtime type</li><li>default values, bounds checks, and the exceptions arrays throw</li><li>2D and jagged arrays as arrays of arrays, with a memory picture</li><li>aliasing, <code>clone</code>, <code>copyOf</code>, <code>arraycopy</code>, and shallow vs deep copies</li><li>the <code>Arrays</code> class: printing, comparing, filling, sorting, searching, <code>asList</code></li><li>sorting with comparators, and the subtraction-comparator bug</li><li>the core array patterns interviewers test</li></ul>`)}`,
    sections: [
      {
        id: 'basics', title: 'Declaring, creating and initialising',
        html: `${c(`int[] a;                       // declaration only: a is a reference, no array yet
a = new int[5];                // creation: 5 ints, all 0
int[] b = new int[]{1, 2, 3};  // creation with values (length comes from the values)
int[] c = {1, 2, 3};           // initialiser shorthand, ONLY allowed in a declaration
int n = 4;
double[] d = new double[n];    // the size can be any int expression, decided at run time
int[] empty = new int[0];      // a real array with length 0 (not null)
sum(new int[]{4, 5});          // "anonymous array" passed straight to a method`)}
<ul><li>The size is fixed when the array is created. <code>length</code> is a <b>final field</b>, not a method: <code>a.length</code>, unlike <code>s.length()</code> for Strings and <code>list.size()</code> for collections. You cannot resize an array; you create a bigger one and copy (which is what ArrayList does internally).</li>
<li>Indexes run from <code>0</code> to <code>length - 1</code>. Every access is <b>bounds-checked</b> at run time: a bad index throws <code>ArrayIndexOutOfBoundsException</code> instead of reading random memory as C would.</li>
<li>A negative size throws <code>NegativeArraySizeException</code> at run time. A size that is a <code>long</code> is a compile error (sizes and indexes are ints, so an array holds at most about 2<sup>31</sup> elements).</li>
<li><code>int a[]</code> (C style) is legal but discouraged: the brackets belong with the type.</li></ul>
<div data-widget="quiz" data-id="jm5a"></div>
${run('m5-basics', code`
public class Main {
    public static void main(String[] args) {
        int[] ints = new int[2];
        double[] doubles = new double[2];
        boolean[] flags = new boolean[2];
        char[] chars = new char[2];
        String[] strs = new String[2];
        System.out.println(ints[0] + " " + doubles[0] + " " + flags[0] + " " + (int) chars[0] + " " + strs[0]);

        int[] trailing = {1, 2, 3,};          // a trailing comma is allowed
        System.out.println("length " + trailing.length);
        System.out.println("args is never null: length " + args.length);

        try {
            System.out.println(trailing[3]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println(e.getMessage());
        }
        try {
            int size = -1;
            int[] bad = new int[size];
        } catch (NegativeArraySizeException e) {
            System.out.println("NegativeArraySizeException: " + e.getMessage());
        }
        final int[] fixed = {1, 2};
        fixed[0] = 100;                       // final freezes the reference, not the contents
        System.out.println(fixed[0]);
    }
}`, { note: '<p>Default values are 0 for numeric types, <code>false</code> for boolean, the character with code 0 (<code>\\u0000</code>, printed here as its number because it is invisible) for char, and <code>null</code> for references. That is true for array elements and fields, never for local variables. A <code>final</code> array variable cannot be repointed, but its elements can change: the same rule as any final reference.</p>' })}
<div data-widget="quiz" data-id="jm5b"></div>
${predict('m5-init-later', code`
public class Main {
    public static void main(String[] args) {
        int[] a;
        a = {1, 2, 3};
        System.out.println(a.length);
    }
}`, '<p>The <code>{…}</code> shorthand is only allowed in a declaration (<code>int[] a = {1, 2, 3};</code>). For a later assignment, or a method argument, or a return value, you need <code>new int[]{1, 2, 3}</code>.</p>', { ce: true })}
${predict('m5-length-final', code`
public class Main {
    public static void main(String[] args) {
        int[] a = new int[3];
        a.length = 5;
    }
}`, '<p>“cannot assign a value to final variable length”. To grow an array, make a new one: <code>a = Arrays.copyOf(a, 5);</code>. The variable then points to a new, longer array; the old one is garbage.</p>', { ce: true })}`
      },
      {
        id: 'object', title: 'Arrays are objects: what the JVM sees',
        html: `<ul><li>Every array is an <b>object on the heap</b>, even <code>int[]</code>. An array variable holds a reference, so <code>int[] b = a;</code> makes two names for one array (aliasing).</li>
<li>Each array type is a real class created by the JVM, with a name like <code>[I</code> (int[]), <code>[[D</code> (double[][]) or <code>[Ljava.lang.String;</code> (String[]). Its superclass is <code>Object</code>, and it implements <code>Cloneable</code> and <code>Serializable</code>.</li>
<li>In memory: an object header, the length, then the elements stored <b>contiguously</b>. Element i is at address <code>base + i × elementSize</code>, which is why access by index is O(1), and why indexes start at 0 (index = offset from the start).</li>
<li>An array of objects stores <b>references</b>, not the objects themselves. <code>new Point[1000]</code> creates one array of 1000 nulls and no Points.</li>
<li>Arrays do <b>not</b> override <code>equals</code>, <code>hashCode</code> or <code>toString</code>. So <code>a.equals(b)</code> means <code>a == b</code>, and printing an array shows its type and hash code (<code>[I@6d06d69c</code>). Use <code>Arrays.equals</code>, <code>Arrays.hashCode</code> and <code>Arrays.toString</code>.</li></ul>
${run('m5-object', code`
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] b = {1, 2, 3};
        int[] alias = a;
        System.out.println(a == b);
        System.out.println(a.equals(b));
        System.out.println(Arrays.equals(a, b));
        alias[0] = 42;
        System.out.println(Arrays.toString(a));

        System.out.println(a.getClass().getName() + " " + new String[0].getClass().getName()
            + " " + new double[0][0].getClass().getName());
        System.out.println(a.getClass().getSimpleName() + ", superclass " + a.getClass().getSuperclass().getSimpleName());
        Object o = a;
        System.out.println((o instanceof Cloneable) + " " + (o instanceof java.io.Serializable));

        char[] word = {'h', 'i'};
        System.out.println(word);                         // println(char[]) prints the characters
        System.out.println(("" + word).startsWith("[C@")); // concatenation calls Object.toString
        System.out.println(String.valueOf(word) + " " + new String(word));
    }
}`, { note: '<p>The char[] pair is a classic trap. <code>PrintStream</code> has a special <code>println(char[])</code> overload that prints the characters, but <code>"" + word</code> uses the array’s inherited <code>toString()</code>, giving <code>[C@</code> plus a hash code. Any other array type passed to <code>println</code> goes to <code>println(Object)</code> and prints the type-and-hash form.</p>' })}
${note('Arrays are covariant, and that is a hole in the type system', `<p>Because <code>String</code> is a subtype of <code>Object</code>, Java also treats <code>String[]</code> as a subtype of <code>Object[]</code>. That is called <b>covariance</b>. It lets you write <code>Object[] objs = new String[2];</code>, which means the compiler cannot stop you storing an Integer in it. So the JVM checks every store into an object array at run time, and throws <code>ArrayStoreException</code> when the element’s class does not fit the array’s real type. Generics were designed later to be <b>invariant</b> (<code>List&lt;String&gt;</code> is not a <code>List&lt;Object&gt;</code>) precisely so these errors happen at compile time instead (Module 12).</p>`)}
${predict('m5-store', code`
public class Main {
    public static void main(String[] args) {
        Object[] objs = new String[2];
        objs[0] = "fine";
        System.out.println("stored a String");
        try {
            objs[1] = 42;
        } catch (ArrayStoreException e) {
            System.out.println("ArrayStoreException: " + e.getMessage());
        }
        Number[] nums = new Integer[1];
        nums[0] = 1;
        System.out.println("stored " + nums[0]);
        try {
            nums[0] = 1.5;
        } catch (ArrayStoreException e) {
            System.out.println("ArrayStoreException: " + e.getMessage());
        }
    }
}`, '<p>Every line compiles: the declared types (Object[] and Number[]) accept a String, an Integer and a Double. The JVM knows the array’s real type (String[], Integer[]) and rejects elements that do not fit. The exception message is the class that was refused.</p>')}
${predict('m5-generic-array', code`
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String>[] lists = new List<String>[3];
        System.out.println(lists.length);
    }
}`, '<p>“generic array creation”. Arrays check element types at run time, but generic type arguments are erased at run time (Module 12), so an array of <code>List&lt;String&gt;</code> could not check anything. Java forbids creating it. Use <code>List&lt;List&lt;String&gt;&gt;</code> instead, or (with an unchecked warning) <code>new List[3]</code>. The same rule is why you cannot write <code>new T[n]</code> inside a generic class.</p>', { ce: true })}`
      },
      {
        id: 'multi', title: '2D and jagged arrays',
        html: `<p>Java has no true 2D arrays. <code>int[][]</code> is an <b>array of references to int[] rows</b>. Each row is a separate object, so rows can have different lengths (“jagged”), can be null, and can be swapped or shared.</p>
${c(`int[][] grid = new int[3][4];     // 3 rows, each a new int[4] of zeros
int[][] jag  = new int[3][];      // 3 rows, all null: create each one yourself
jag[0] = new int[1];
jag[1] = new int[]{1, 2, 3};
jag[2] = new int[0];
int[][] lit = {{1, 2}, {3, 4, 5}, {}};   // jagged literal
// new int[][4]  -> compile error: the first dimension is required`)}
<pre class="out diagram">int[][] m = {{1, 2, 3}, {4, 5}};

 m ──► [ @r0 | @r1 ]            the outer array: length 2, holds references
          │      │
          │      └──► [ 4 | 5 ]         m[1], length 2
          └─────────► [ 1 | 2 | 3 ]     m[0], length 3

 m.length = 2 (rows)   m[0].length = 3   m[1].length = 2</pre>
<ul><li><code>m.length</code> is the number of rows. <code>m[i].length</code> is the length of row i. In loops, always use <code>m[i].length</code> for the inner bound, never <code>m[0].length</code>, so jagged arrays work.</li>
<li><code>new int[3][4]</code> creates 4 objects (1 outer + 3 rows). <code>new int[1000][2]</code> creates 1001 objects; <code>new int[2][1000]</code> creates 3. Same number of ints, very different overhead.</li>
<li>Elements of a row are contiguous, but the rows are separate objects anywhere on the heap. Looping <b>row by row</b> (outer loop over rows, inner over columns) reads memory in order and is much faster for large arrays than looping column by column, because of the CPU cache.</li>
<li>Swapping two rows is O(1): swap the two references.</li></ul>
${run('m5-jagged', code`
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[][] tri = new int[5][];
        for (int i = 0; i < tri.length; i++) {
            tri[i] = new int[i + 1];
            tri[i][0] = tri[i][i] = 1;
            for (int j = 1; j < i; j++) tri[i][j] = tri[i - 1][j - 1] + tri[i - 1][j];
        }
        for (int[] row : tri) System.out.println(Arrays.toString(row));

        int[][] holes = new int[2][];
        System.out.println(holes[0]);
        try {
            holes[0][0] = 1;
        } catch (NullPointerException e) {
            System.out.println("NPE: the row was never created");
        }

        int[][] g = {{1, 2}, {3, 4}};
        int[] t = g[0]; g[0] = g[1]; g[1] = t;           // swap rows in O(1)
        System.out.println(Arrays.deepToString(g));
        g[1] = g[0];                                      // now both rows are the SAME array
        g[0][0] = 99;
        System.out.println(Arrays.deepToString(g));
    }
}`, { note: '<p>Pascal’s triangle is the classic jagged array: row i has i + 1 elements, so no space is wasted. A row that was never created is null, and indexing into it throws NullPointerException (not ArrayIndexOutOfBounds). The last lines show that rows are just references: after <code>g[1] = g[0]</code> one write shows up in both rows.</p>' })}
${predict('m5-first-dim', code`
public class Main {
    public static void main(String[] args) {
        int[][] ok = new int[3][];
        int[][] bad = new int[][3];
    }
}`, '<p>You must give the dimensions from the left: you can leave out trailing sizes (rows created later) but not leading ones. <code>new int[][3]</code> would mean “an unknown number of rows, each of length 3”, and Java cannot create rows without knowing how many there are. The grammar does not even allow it, so javac reports a syntax error (“&#39;]&#39; expected”) rather than a type error.</p>', { ce: true })}`
      },
      {
        id: 'copy', title: 'Copying: alias, clone, copyOf, arraycopy, deep copy',
        html: `<div class="table-wrap"><table><tr><th>Way</th><th>What you get</th><th>Notes</th></tr>
<tr><td><code>b = a</code></td><td>no copy: two names for one array</td><td>changes through b show in a</td></tr>
<tr><td><code>a.clone()</code></td><td>new array, same length, elements copied</td><td>returns <code>int[]</code> directly (no cast needed since Java 5)</td></tr>
<tr><td><code>Arrays.copyOf(a, n)</code></td><td>new array of length n</td><td>truncates, or pads with default values; the standard way to grow</td></tr>
<tr><td><code>Arrays.copyOfRange(a, from, to)</code></td><td>elements from..to−1</td><td>to may be past the end (padded)</td></tr>
<tr><td><code>System.arraycopy(src, sp, dst, dp, n)</code></td><td>copies into an <b>existing</b> array</td><td>native and fastest; handles overlapping ranges in the same array correctly</td></tr>
<tr><td>a loop / <code>Arrays.stream(a).toArray()</code></td><td>new array</td><td>slower, but you can transform on the way</td></tr></table></div>
<p>All of these are <b>shallow</b>: they copy the elements as they are. For primitives that is a full copy. For object arrays, and for 2D arrays (whose elements are row references), the copy shares the objects or rows with the original. A <b>deep copy</b> also copies what the elements point to.</p>
<div data-widget="quiz" data-id="jm5c"></div>
${run('m5-copy', code`
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3, 4, 5};
        int[] grown = Arrays.copyOf(a, 7);
        int[] cut = Arrays.copyOf(a, 2);
        int[] mid = Arrays.copyOfRange(a, 1, 4);
        System.out.println(Arrays.toString(grown) + " " + Arrays.toString(cut) + " " + Arrays.toString(mid));

        int[] shift = {1, 2, 3, 4, 5};
        System.arraycopy(shift, 0, shift, 1, 4);         // overlapping: shift right by one
        System.out.println(Arrays.toString(shift));

        int[][] grid = {{1, 2}, {3, 4}};
        int[][] shallow = grid.clone();
        int[][] deep = new int[grid.length][];
        for (int i = 0; i < grid.length; i++) deep[i] = grid[i].clone();
        grid[0][0] = 99;
        System.out.println("shallow " + Arrays.deepToString(shallow));
        System.out.println("deep    " + Arrays.deepToString(deep));
        System.out.println(shallow[0] == grid[0]);
        System.out.println(shallow == grid);

        StringBuilder[] sbs = {new StringBuilder("x")};
        StringBuilder[] copy = Arrays.copyOf(sbs, 1);
        copy[0].append("y");
        System.out.println(sbs[0]);
    }
}`, { note: '<p><code>System.arraycopy</code> behaves as if the source range were first copied to a temporary buffer, so overlapping copies work in both directions (like C’s <code>memmove</code>). A hand-written forward loop doing the same shift would smear the first value across the array. The shallow 2D copy is a new outer array (<code>shallow == grid</code> is false) whose rows are the original rows (<code>shallow[0] == grid[0]</code> is true). The StringBuilder line shows the same thing for an object array.</p>' })}
${trap('Shallow-copy bugs that show up in real code', `<ul><li>Copying a board or matrix with <code>clone()</code> in a game or a backtracking search, then modifying the copy and corrupting the original.</li>
<li><code>Arrays.fill(grid, new int[3])</code> or <code>Arrays.fill(rows, row)</code>: every row becomes the <b>same</b> array (see the drills).</li>
<li>A class that stores an array it was given, or returns its internal array from a getter: callers can change the object’s state. Copy on the way in and out (<code>this.data = data.clone()</code>, <code>return data.clone()</code>).</li>
<li>For objects, a deep copy needs each element copied too: a copy constructor or copy method on the element class (Module 9 discusses why <code>clone()</code> on your own classes is best avoided).</li></ul>`)}`
      },
      {
        id: 'arrays-class', title: 'The java.util.Arrays toolbox',
        html: `<div class="table-wrap"><table><tr><th>Method</th><th>Does</th><th>Watch out</th></tr>
<tr><td><code>toString(a)</code> / <code>deepToString(a)</code></td><td><code>[1, 2, 3]</code></td><td>use deepToString for 2D, or rows print as <code>[I@…</code></td></tr>
<tr><td><code>equals(a, b)</code> / <code>deepEquals(a, b)</code></td><td>element-by-element comparison</td><td>equals on 2D compares row <b>references</b></td></tr>
<tr><td><code>hashCode(a)</code> / <code>deepHashCode(a)</code></td><td>content-based hash</td><td>needed if you use arrays in a set or as map keys (better: wrap them, or use a List)</td></tr>
<tr><td><code>fill(a, v)</code>, <code>fill(a, from, to, v)</code></td><td>sets every element</td><td>with an object value, every slot gets the <b>same</b> object</td></tr>
<tr><td><code>setAll(a, i -&gt; …)</code></td><td>computes each element from its index</td><td>a fresh object per slot if the lambda creates one</td></tr>
<tr><td><code>sort(a)</code>, <code>sort(a, from, to)</code>, <code>sort(T[], cmp)</code></td><td>ascending, or by comparator</td><td>no comparator for primitive arrays</td></tr>
<tr><td><code>parallelSort(a)</code></td><td>uses the fork/join pool</td><td>only faster for large arrays (tens of thousands of elements and up)</td></tr>
<tr><td><code>binarySearch(a, key)</code></td><td>O(log n) index, or <code>-(insertion point) - 1</code></td><td>the array <b>must</b> be sorted (by the same comparator); otherwise the result is undefined</td></tr>
<tr><td><code>asList(T...)</code></td><td>a fixed-size List <b>view</b> of the array</td><td>no add/remove; writes go through to the array; <code>int[]</code> becomes one element</td></tr>
<tr><td><code>stream(a)</code></td><td>IntStream / Stream over the array</td><td>for sum, max, filter, map (Module 17)</td></tr>
<tr><td><code>mismatch(a, b)</code>, <code>compare(a, b)</code> (Java 9)</td><td>first differing index; lexicographic order</td><td>handy for comparing arrays as keys</td></tr></table></div>
${run('m5-arrays-class', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[][] a = {{1, 2}, {3}};
        int[][] b = {{1, 2}, {3}};
        System.out.println(Arrays.equals(a, b) + " " + Arrays.deepEquals(a, b));

        int[] sq = new int[6];
        Arrays.setAll(sq, i -> i * i);
        System.out.println(Arrays.toString(sq));
        System.out.println("index of 16: " + Arrays.binarySearch(sq, 16) + ", of 10: " + Arrays.binarySearch(sq, 10));
        System.out.println("sum " + Arrays.stream(sq).sum() + ", max " + Arrays.stream(sq).max().getAsInt());
        System.out.println("mismatch " + Arrays.mismatch(new int[]{1, 2, 3}, new int[]{1, 9, 3})
            + ", compare " + Arrays.compare(new int[]{1, 2}, new int[]{1, 3}));

        String[] arr = {"b", "a", "c"};
        List<String> view = Arrays.asList(arr);
        view.set(0, "z");                            // writes through to the array
        System.out.println(Arrays.toString(arr));
        arr[2] = "q";                                // and the other way
        System.out.println(view);
        try {
            view.add("d");
        } catch (UnsupportedOperationException e) {
            System.out.println("asList is fixed-size: add throws " + e.getClass().getSimpleName());
        }
        List<String> real = new ArrayList<>(Arrays.asList(arr));   // a real, resizable copy
        real.add("d");
        System.out.println(real);

        int[] prim = {1, 2, 3};
        System.out.println(Arrays.asList(prim).size() + " vs " + Arrays.asList(1, 2, 3).size());
        System.out.println(Arrays.asList(1, 2, 3).contains(2) + " " + Arrays.asList(prim).contains(2));
    }
}`, { note: '<p><code>Arrays.asList</code> returns a private <code>Arrays$ArrayList</code> class (not <code>java.util.ArrayList</code>) that wraps your array directly, which is why writes go both ways and the size cannot change. With an <code>int[]</code>, the varargs parameter <code>T...</code> cannot be <code>int</code> (generics need reference types), so T becomes <code>int[]</code> and you get a list containing <b>one array</b>; <code>contains(2)</code> is false. <code>List.of(…)</code> differs again: it is fully immutable (even <code>set</code> throws) and rejects nulls.</p>' })}`
      },
      {
        id: 'sorting', title: 'Sorting, comparators and stability',
        html: `<ul><li><code>Arrays.sort(int[])</code> (and other primitives) uses <b>Dual-Pivot Quicksort</b>: O(n log n) on average, in place, not stable (irrelevant for primitives).</li>
<li><code>Arrays.sort(Object[])</code> and <code>Arrays.sort(T[], Comparator)</code> use <b>TimSort</b>: O(n log n) worst case, close to O(n) on nearly sorted data, <b>stable</b>, but needs up to n/2 extra space.</li>
<li>Objects are sorted by their <b>natural order</b> (<code>Comparable.compareTo</code>: numbers ascending, Strings by UTF-16 code, so <code>"Z" &lt; "a"</code>) unless you pass a <code>Comparator</code>. Sorting objects that are not Comparable without a comparator throws <code>ClassCastException</code>.</li>
<li>There is <b>no</b> way to pass a comparator for <code>int[]</code>. To sort ints descending: sort ascending and reverse, or box into <code>Integer[]</code> and use <code>Collections.reverseOrder()</code>, or use streams.</li></ul>
${c(`Integer[] boxed = {5, 1, 4};
Arrays.sort(boxed, Collections.reverseOrder());                // [5, 4, 1]
String[] words = {"pear", "fig", "apple", "kiwi"};
Arrays.sort(words, Comparator.comparing(String::length)        // by length...
                             .thenComparing(Comparator.naturalOrder()));  // ...then alphabetically
int[][] pts = {{3, 1}, {1, 2}, {1, 1}};
Arrays.sort(pts, (p, q) -> p[0] != q[0] ? Integer.compare(p[0], q[0]) : Integer.compare(p[1], q[1]));
Arrays.sort(pts, Comparator.<int[]>comparingInt(p -> p[0]).thenComparingInt(p -> p[1]));  // same`)}
${run('m5-sort', code`
import java.util.*;

public class Main {
    record Student(String name, int grade) { }
    public static void main(String[] args) {
        int[] nums = {5, 3, 9, 1};
        Arrays.sort(nums);
        for (int i = 0, j = nums.length - 1; i < j; i++, j--) { int t = nums[i]; nums[i] = nums[j]; nums[j] = t; }
        System.out.println("descending ints " + Arrays.toString(nums));

        String[] words = {"pear", "Fig", "apple", "kiwi", "date"};
        String[] natural = words.clone();
        Arrays.sort(natural);
        System.out.println("natural " + Arrays.toString(natural));
        Arrays.sort(words, String.CASE_INSENSITIVE_ORDER);
        System.out.println("ignore case " + Arrays.toString(words));
        Arrays.sort(words, Comparator.comparing(String::length).thenComparing(Comparator.reverseOrder()));
        System.out.println("length, then reverse " + Arrays.toString(words));

        Student[] s = {new Student("Ana", 90), new Student("Bo", 85), new Student("Cy", 90), new Student("Di", 85)};
        Arrays.sort(s, Comparator.comparingInt(Student::grade).reversed());
        System.out.println("stable by grade desc: " + Arrays.toString(s));

        int[][] intervals = {{5, 8}, {1, 3}, {2, 6}, {1, 2}};
        Arrays.sort(intervals, (p, q) -> p[0] != q[0] ? Integer.compare(p[0], q[0]) : Integer.compare(p[1], q[1]));
        System.out.println(Arrays.deepToString(intervals));

        int[] part = {9, 8, 7, 6, 5};
        Arrays.sort(part, 1, 4);                                  // only indexes 1..3
        System.out.println("range sort " + Arrays.toString(part));
    }
}`, { note: '<p>Natural String order puts “Fig” first because uppercase letters have smaller codes than lowercase. In the grades sort, Ana stays ahead of Cy and Bo ahead of Di: the sort is stable, so ties keep their original order. That is what makes multi-pass sorting work (sort by name, then stably by grade, gives “grade, then name”), though <code>thenComparing</code> is clearer.</p>' })}
${predict('m5-subtract-cmp', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Integer[] a = {Integer.MIN_VALUE, 5, -3, Integer.MAX_VALUE, 0};
        Integer[] b = a.clone();
        Arrays.sort(a, (x, y) -> x - y);                  // the classic buggy comparator
        Arrays.sort(b, (x, y) -> Integer.compare(x, y));
        System.out.println(Arrays.toString(a));
        System.out.println(Arrays.toString(b));
        System.out.println(Integer.MIN_VALUE - 5);
    }
}`, '<p><code>x - y</code> overflows when the values are far apart: MIN_VALUE − 5 wraps to a large <b>positive</b> number, so the comparator claims MIN_VALUE is bigger than 5. The sort trusts the comparator and produces a wrong order (it can even throw “Comparison method violates its general contract!”). Always use <code>Integer.compare</code>, <code>Comparator.comparingInt</code>, or <code>Long.compare</code>. Interviewers love this one.</p>')}
${tip('Comparator rules worth saying out loud', `<ul><li><code>compare(a, b)</code> returns negative if a comes first, zero if equal, positive if b comes first. Only the sign matters.</li>
<li>It must be consistent: if a &lt; b then b &gt; a, and transitive. A broken comparator can make TimSort throw <code>IllegalArgumentException: Comparison method violates its general contract!</code></li>
<li>Build them from parts: <code>comparing</code>, <code>comparingInt</code>, <code>thenComparing</code>, <code>reversed()</code>, <code>nullsFirst</code>, <code>naturalOrder()</code>, <code>reverseOrder()</code>. Careful: <code>reversed()</code> reverses the <b>whole</b> chain built so far.</li>
<li>Comparable vs Comparator in depth (and consistency with equals) is in Module 15.</li></ul>`)}
<div data-widget="quiz" data-id="jm5d"></div>`
      },
      {
        id: 'patterns', title: 'Array patterns interviewers test',
        html: `<div class="table-wrap"><table><tr><th>Pattern</th><th>Idea</th><th>Typical problems</th><th>Cost</th></tr>
<tr><td><b>Two pointers (opposite ends)</b></td><td>i from the left, j from the right, move one each step</td><td>reverse, palindrome, pair sum in a sorted array, container with most water</td><td>O(n), O(1) space</td></tr>
<tr><td><b>Two pointers (read/write)</b></td><td>a fast reader and a slow writer in the same array</td><td>remove duplicates in place, move zeros, filter in place</td><td>O(n), O(1)</td></tr>
<tr><td><b>Prefix sums</b></td><td><code>pre[i+1] = pre[i] + a[i]</code>, so any range sum is <code>pre[r+1] - pre[l]</code></td><td>range queries, equilibrium index, subarray sum = k (with a map)</td><td>O(n) build, O(1) per query</td></tr>
<tr><td><b>Sliding window</b></td><td>keep a window [l, r], extend r, shrink l when invalid</td><td>max sum of k elements, longest subarray with a property</td><td>O(n)</td></tr>
<tr><td><b>Kadane</b></td><td>best sum ending here = max(a[i], best ending before + a[i])</td><td>maximum subarray sum</td><td>O(n), O(1)</td></tr>
<tr><td><b>Counting array</b></td><td>use the value as an index into a count array</td><td>frequencies of small-range values, anagrams, counting sort</td><td>O(n + range)</td></tr>
<tr><td><b>Reversal tricks</b></td><td>reverse parts, then the whole</td><td>rotate by k in place</td><td>O(n), O(1)</td></tr>
<tr><td><b>Sort first</b></td><td>sorting makes neighbours meaningful</td><td>merge intervals, closest pair, duplicates, 3-sum</td><td>O(n log n)</td></tr>
<tr><td><b>Index as hash</b></td><td>for values 1..n, mark seen values by negating <code>a[v-1]</code>, or use sum/XOR</td><td>missing number, duplicate number</td><td>O(n), O(1)</td></tr></table></div>
${tip('Edge cases to test out loud', `<p>Before you say “done”: empty array, one element, all equal, all negative, already sorted, reverse sorted, duplicates, the target at index 0 and at the last index, and values near <code>Integer.MAX_VALUE</code> (sums overflow: use long). Saying these out loud earns points even before you run the code.</p>`)}`
      },
      {
        id: 'drills', title: '🎯 Predict-the-output drills',
        html: `${predict('m5-d1', code`
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[][] grid = new int[3][];
        Arrays.fill(grid, new int[2]);
        grid[0][0] = 7;
        System.out.println(Arrays.deepToString(grid));
        int[][] good = new int[3][2];
        good[0][0] = 7;
        System.out.println(Arrays.deepToString(good));
    }
}`, '<p><code>Arrays.fill</code> evaluates <code>new int[2]</code> <b>once</b> and stores that same reference in all three slots, so writing to one row writes to “all” of them. <code>new int[3][2]</code> creates three separate rows. Use <code>Arrays.setAll(grid, i -&gt; new int[2])</code> if you need fill-like code.</p>')}
${predict('m5-d2', code`
public class Main {
    static void grow(int[] a) { a = new int[10]; a[0] = 1; }
    static int[] grow2(int[] a) { int[] b = java.util.Arrays.copyOf(a, 10); b[0] = 1; return b; }
    public static void main(String[] args) {
        int[] x = new int[3];
        grow(x);
        System.out.println(x.length + " " + x[0]);
        x = grow2(x);
        System.out.println(x.length + " " + x[0]);
    }
}`, '<p>Pass-by-value again (Module 4): <code>grow</code> repoints its own copy of the reference. The caller only gets the bigger array if the method returns it and the caller assigns it. That is exactly the shape of <code>ArrayList.grow</code>, which assigns the new array to its own field.</p>')}
${predict('m5-d3', code`
public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3, 4};
        int i = 0;
        a[i] = i = 3;
        System.out.println(java.util.Arrays.toString(a) + " i=" + i);
        int[] b = {10, 20, 30};
        int j = 0;
        b[j++] = b[j] + 1;
        System.out.println(java.util.Arrays.toString(b) + " j=" + j);
    }
}`, '<p>Java evaluates the array reference and the index on the left <b>before</b> the right-hand side. In the first statement the index is taken while i is still 0, then i becomes 3, and 3 is stored in a[0]. In the second, <code>j++</code> picks index 0 and makes j 1, then <code>b[j]</code> reads b[1] = 20, so b[0] = 21.</p>')}
${predict('m5-d4', code`
public class Main {
    public static void main(String[] args) {
        int[][] m = {{1, 2, 3}, {4, 5}, {6}};
        int total = 0, cells = 0;
        for (int[] row : m)
            for (int v : row) { total += v; cells++; }
        System.out.println(total + " in " + cells + " cells, rows " + m.length);
        try {
            for (int r = 0; r < m.length; r++)
                for (int c = 0; c < m[0].length; c++) System.out.print(m[r][c] + " ");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("| " + e.getMessage());
        }
    }
}`, '<p>For-each handles jagged arrays naturally. The indexed version uses <code>m[0].length</code> (3) for every row, so row 1, which has only 2 elements, fails at index 2. Use <code>m[r].length</code>.</p>')}
${predict('m5-d5', code`
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        char[] c = {'d', 'a', 'c', 'b'};
        Arrays.sort(c);
        System.out.println(c);
        System.out.println("sorted: " + String.valueOf(c));
        int[] counts = new int[26];
        for (char ch : "banana".toCharArray()) counts[ch - 'a']++;
        System.out.println("a=" + counts[0] + " b=" + counts[1] + " n=" + counts['n' - 'a']);
        System.out.println(Arrays.binarySearch(new int[]{1, 3, 5, 7}, 4));
    }
}`, '<p>Sorting a char[] and printing it is a quick way to make an anagram “signature”. <code>ch - \'a\'</code> turns a letter into 0..25, the counting-array pattern. binarySearch for a missing 4 returns −(insertion point) − 1: 4 would go at index 2, so −3.</p>')}
${predict('m5-d6', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Integer[] boxed = {3, 1, 2};
        List<Integer> list = Arrays.asList(boxed);
        Collections.reverse(list);
        System.out.println(Arrays.toString(boxed));
        Collections.sort(list);
        System.out.println(Arrays.toString(boxed));
        Object[] back = list.toArray();
        Integer[] typed = list.toArray(new Integer[0]);
        System.out.println(back.length + " " + typed.getClass().getSimpleName());
    }
}`, '<p>Because <code>asList</code> is a view, <code>Collections</code> algorithms on the list rearrange the original array. Converting back: <code>toArray()</code> returns <code>Object[]</code>; <code>toArray(new Integer[0])</code> returns a correctly typed array (passing a zero-length array is the recommended idiom).</p>')}
${predict('m5-d7', code`
public class Main {
    public static void main(String[] args) {
        int[] a = new int[5];
        for (int i = 0; i < a.length; i++) a[i] = a.length - i;
        int[] b = a;
        for (int i = 0; i < b.length / 2; i++) {
            int t = b[i]; b[i] = b[b.length - 1 - i]; b[b.length - 1 - i] = t;
        }
        System.out.println(a[0] + " " + a[4] + " " + (a == b));
        long sum = 0;
        int[] big = {Integer.MAX_VALUE, Integer.MAX_VALUE};
        int bad = 0;
        for (int v : big) { sum += v; bad += v; }
        System.out.println(sum + " " + bad);
    }
}`, '<p>a starts as [5, 4, 3, 2, 1]. b is the same array, so reversing b reverses a: [1, 2, 3, 4, 5]. The second part is the reason to sum into a <code>long</code>: two MAX_VALUEs overflow an int to −2.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Array vs ArrayList?', `<div class="table-wrap"><table><tr><th></th><th>Array</th><th>ArrayList</th></tr><tr><td>size</td><td>fixed at creation</td><td>grows automatically (about 1.5× each time)</td></tr><tr><td>element types</td><td>primitives or references</td><td>references only (ints are boxed)</td></tr><tr><td>type checking</td><td>covariant, checked at run time (ArrayStoreException)</td><td>generic, invariant, checked at compile time</td></tr><tr><td>length</td><td><code>.length</code> field</td><td><code>.size()</code></td></tr><tr><td>API</td><td>only indexing; helpers in <code>Arrays</code></td><td>add, remove, contains, iterator…</td></tr><tr><td>performance</td><td>fastest, compact for primitives</td><td>small overhead; boxing costs for numbers</td></tr><tr><td>multi-dimensional</td><td>built in</td><td>a list of lists</td></tr></table></div><p>Use arrays for fixed-size data, primitives in hot code, and matrices; ArrayList almost everywhere else.</p>`, ['How does ArrayList grow internally? (Module 14.)', 'Why can’t you write ArrayList<int>?'])}
${iq('What are the default values of array elements?', `<p>0 for byte, short, int and long; 0.0 for float and double; <code>false</code> for boolean; <code>\\u0000</code> for char; <code>null</code> for every reference type, including the rows of a 2D array created with <code>new int[3][]</code>. The JVM zeroes the memory when it allocates the array. Local variables, in contrast, have no default and must be assigned before use.</p>`)}
${iq('Why are arrays covariant but generics invariant?', `<p>Arrays were made covariant in Java 1.0, before generics, so that methods like <code>Arrays.sort(Object[])</code> could accept any array. The price is that type errors are only caught at run time with ArrayStoreException. Generics (Java 5) are invariant so the compiler catches them; flexibility comes from wildcards (<code>List&lt;? extends Number&gt;</code>). Because generic types are erased at run time, arrays of generic types cannot be created: the runtime check would be impossible.</p>`, ['What is ArrayStoreException?', 'Why can’t you write new T[10]?'])}
${iq('How do you copy an array? Shallow vs deep?', `<p><code>clone()</code>, <code>Arrays.copyOf</code>, <code>copyOfRange</code>, <code>System.arraycopy</code> or a loop. All copy the elements themselves, which for object arrays and 2D arrays are references: a shallow copy. A deep copy also copies each referenced object or row, for example <code>deep[i] = grid[i].clone()</code> for a 2D int array, or a copy constructor per element.</p>`, ['Which is fastest? (arraycopy / copyOf are intrinsics; clone is similar.)', 'Does arraycopy handle overlapping ranges? (Yes.)'])}
${iq('How do you compare two arrays? Print them?', `<p><code>==</code> and <code>equals</code> compare references (arrays do not override equals). Use <code>Arrays.equals</code> for content, <code>Arrays.deepEquals</code> for nested arrays. Print with <code>Arrays.toString</code> / <code>deepToString</code>; printing an array directly shows something like <code>[I@1b6d3586</code>, the type name and hash code. Exception: <code>println(char[])</code> prints the characters.</p>`)}
${iq('What does Arrays.asList return? What are its pitfalls?', `<p>A fixed-size List view backed by the array: set works and writes through, add and remove throw UnsupportedOperationException. Passing an <code>int[]</code> gives a List with one element (the array), because generics cannot hold primitives. For a resizable list use <code>new ArrayList&lt;&gt;(Arrays.asList(…))</code>; for an immutable one, <code>List.of(…)</code>, which also rejects nulls.</p>`)}
${iq('Which sorting algorithms does Arrays.sort use?', `<p>Dual-Pivot Quicksort for primitive arrays (fast, in place, not stable, O(n²) worst case made extremely unlikely, with fallbacks such as insertion sort for tiny ranges and heap sort if recursion gets too deep in recent JDKs). TimSort for object arrays: stable, O(n log n) worst case, adaptive to existing runs, uses extra memory. <code>parallelSort</code> splits the work across the common fork/join pool.</p>`, ['Why is stability important for objects but not primitives?', 'What happens with a comparator that violates its contract?'])}
${iq('How is a 2D array stored in Java? How is that different from C?', `<p>As an array of references to separate row arrays. Rows can differ in length, be null, or be shared. In C, <code>int m[3][4]</code> is one contiguous block in row-major order. Consequences in Java: more objects and memory overhead, rows are not adjacent in memory, row swapping is O(1), and row-by-row traversal is the cache-friendly order. For performance-critical matrices people sometimes use a 1D array with index <code>r * cols + c</code>.</p>`)}
${iq('Why does array indexing start at 0, and why is access O(1)?', `<p>The index is an offset: element i is at <code>start + i × size</code>, so the first element is at offset 0. Computing an address is one multiplication and addition, no matter how large the array, so access is O(1). Insertion or deletion in the middle needs shifting the rest, so it is O(n).</p>`)}
${iq('Find the second-largest element in one pass.', `<p>Keep <code>first</code> and <code>second</code>, both starting at <code>Integer.MIN_VALUE</code> (or use a boolean/Integer to mark “not found”). For each x: if x &gt; first, then second = first and first = x; else if x &lt; first and x &gt; second, then second = x. The <code>x &lt; first</code> check handles duplicates of the maximum. Mention the edge cases: fewer than two distinct values, and arrays that contain MIN_VALUE.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m5-p-rotate', 'Rotate an array by k in place', `<p>Rotate an array to the right by k steps using O(1) extra space. Handle k larger than the length, k = 0, negative k (rotate left), and an empty array.</p>`, code`
import java.util.Arrays;

public class Main {
    static void reverse(int[] a, int i, int j) {
        while (i < j) { int t = a[i]; a[i++] = a[j]; a[j--] = t; }
    }
    static void rotateRight(int[] a, int k) {
        int n = a.length;
        if (n == 0) return;
        k = ((k % n) + n) % n;          // normalise: k > n and negative k
        reverse(a, 0, n - 1);           // [7 6 5 4 3 2 1]
        reverse(a, 0, k - 1);           // [5 6 7 | 4 3 2 1]
        reverse(a, k, n - 1);           // [5 6 7 | 1 2 3 4]
    }
    public static void main(String[] args) {
        int[] a = {1, 2, 3, 4, 5, 6, 7};
        rotateRight(a, 3);
        System.out.println(Arrays.toString(a));
        int[] b = {1, 2, 3, 4, 5, 6, 7};
        rotateRight(b, 10);             // same as 3
        System.out.println(Arrays.toString(b));
        int[] c = {1, 2, 3, 4, 5, 6, 7};
        rotateRight(c, -2);             // left by 2
        System.out.println(Arrays.toString(c));
        int[] e = {};
        rotateRight(e, 5);
        System.out.println(Arrays.toString(e));
    }
}`, { num: 'P1', sub: 'reversal trick, modular normalisation', level: 'medium', hint: '<p>Rotating right by k moves the last k elements to the front. Reversing the whole array puts them at the front, but backwards. Reverse each part again.</p>', explain: '<p>Three reversals, O(n) time, O(1) space. <code>((k % n) + n) % n</code> handles both large and negative k, because Java’s <code>%</code> keeps the sign of the left operand (−2 % 7 is −2). The obvious alternatives are a second array (O(n) space) or rotating one step k times (O(n·k)), which you should mention and then improve on.</p>' })}
${prob('m5-p-kadane', 'Maximum subarray sum (Kadane) with its position', `<p>Return the largest sum of a contiguous, non-empty subarray, and its start and end index. It must work when every number is negative.</p>`, code`
public class Main {
    static int[] maxSubarray(int[] a) {
        int best = a[0], bestL = 0, bestR = 0;
        int cur = a[0], curL = 0;
        for (int i = 1; i < a.length; i++) {
            if (cur < 0) { cur = a[i]; curL = i; }    // a negative prefix only hurts: restart
            else cur += a[i];
            if (cur > best) { best = cur; bestL = curL; bestR = i; }
        }
        return new int[]{best, bestL, bestR};
    }
    public static void main(String[] args) {
        int[][] tests = {{-2, 1, -3, 4, -1, 2, 1, -5, 4}, {-3, -1, -2}, {5}, {2, -1, 2, -1, 2}};
        for (int[] t : tests) {
            int[] r = maxSubarray(t);
            System.out.println("sum " + r[0] + " from " + r[1] + " to " + r[2]);
        }
    }
}`, { num: 'P2', sub: 'dynamic programming in O(1) space', level: 'medium', explain: '<p>At each index, the best subarray ending here either extends the best one ending at the previous index or starts fresh; starting fresh is better exactly when the running sum is negative. Starting <code>best</code> at <code>a[0]</code> (not 0) makes the all-negative case return the largest single element (−1) rather than an empty subarray. O(n) time, O(1) space.</p>' })}
${prob('m5-p-prefix', 'Prefix sums: range queries and the equilibrium index', `<p>Build a prefix-sum array, answer range-sum queries in O(1), and find the first equilibrium index (where the sum to the left equals the sum to the right) in O(n).</p>`, code`
public class Main {
    static long[] prefix(int[] a) {
        long[] pre = new long[a.length + 1];          // pre[i] = sum of a[0..i-1]
        for (int i = 0; i < a.length; i++) pre[i + 1] = pre[i] + a[i];
        return pre;
    }
    static long rangeSum(long[] pre, int l, int r) {  // inclusive l..r
        return pre[r + 1] - pre[l];
    }
    static int equilibrium(int[] a) {
        long total = 0;
        for (int v : a) total += v;
        long left = 0;
        for (int i = 0; i < a.length; i++) {
            if (left == total - left - a[i]) return i;
            left += a[i];
        }
        return -1;
    }
    public static void main(String[] args) {
        int[] a = {3, -1, 4, 1, 5, 9, -2, 6};
        long[] pre = prefix(a);
        System.out.println(rangeSum(pre, 0, 7) + " " + rangeSum(pre, 2, 4) + " " + rangeSum(pre, 5, 5));
        System.out.println(equilibrium(new int[]{-7, 1, 5, 2, -4, 3, 0}));
        System.out.println(equilibrium(new int[]{1, 2, 3}));
    }
}`, { num: 'P3', sub: 'precomputation, off-by-one discipline', level: 'basic', explain: '<p>Making <code>pre</code> one longer than the array, with <code>pre[0] = 0</code>, removes every special case: the sum of l..r is always <code>pre[r+1] − pre[l]</code>. Sums are stored as long to avoid overflow. The equilibrium index only needs the total and a running left sum: right = total − left − a[i].</p>' })}
${prob('m5-p-twoptr', 'Two pointers: dedupe, move zeros, pair sum', `<p>On sorted input, remove duplicates in place and return the new length. Move all zeros to the end keeping the order of the other elements. In a sorted array, find two numbers that add up to a target. All in O(n) time and O(1) extra space.</p>`, code`
import java.util.Arrays;

public class Main {
    static int dedupe(int[] a) {                  // a is sorted
        if (a.length == 0) return 0;
        int w = 1;                                // next write position
        for (int r = 1; r < a.length; r++)
            if (a[r] != a[w - 1]) a[w++] = a[r];
        return w;
    }
    static void moveZeros(int[] a) {
        int w = 0;
        for (int r = 0; r < a.length; r++)
            if (a[r] != 0) a[w++] = a[r];
        while (w < a.length) a[w++] = 0;
    }
    static int[] pairSum(int[] a, int target) {   // a is sorted
        int i = 0, j = a.length - 1;
        while (i < j) {
            int s = a[i] + a[j];
            if (s == target) return new int[]{i, j};
            if (s < target) i++; else j--;
        }
        return new int[0];
    }
    public static void main(String[] args) {
        int[] a = {1, 1, 2, 3, 3, 3, 7, 7, 9};
        int n = dedupe(a);
        System.out.println(n + " " + Arrays.toString(Arrays.copyOf(a, n)));
        int[] z = {0, 4, 0, 0, 3, 12, 0, 5};
        moveZeros(z);
        System.out.println(Arrays.toString(z));
        int[] s = {1, 3, 4, 6, 8, 11};
        System.out.println(Arrays.toString(pairSum(s, 10)) + " " + Arrays.toString(pairSum(s, 100)));
    }
}`, { num: 'P4', sub: 'read/write pointers, converging pointers', level: 'basic', explain: '<p>The read/write pattern copies each element you want to keep to the next write position, so it never needs a second array. In pairSum, if the sum is too small the only way to grow it is to move i right; too big, move j left. Each step discards one element for good, so it is O(n). For unsorted input, the O(n) answer uses a HashMap of value → index instead (Module 16).</p>' })}
${prob('m5-p-merge', 'Merge two sorted arrays (including in place)', `<p>(a) Merge two sorted arrays into a new sorted array. (b) The LeetCode 88 version: <code>a</code> has length m + n with its last n slots empty; merge <code>b</code> into it in place without extra space.</p>`, code`
import java.util.Arrays;

public class Main {
    static int[] merge(int[] a, int[] b) {
        int[] out = new int[a.length + b.length];
        int i = 0, j = 0, k = 0;
        while (i < a.length && j < b.length) out[k++] = a[i] <= b[j] ? a[i++] : b[j++];
        while (i < a.length) out[k++] = a[i++];
        while (j < b.length) out[k++] = b[j++];
        return out;
    }
    static void mergeInPlace(int[] a, int m, int[] b, int n) {
        int i = m - 1, j = n - 1, k = m + n - 1;   // fill from the BACK
        while (j >= 0) {
            if (i >= 0 && a[i] > b[j]) a[k--] = a[i--];
            else a[k--] = b[j--];
        }
    }
    public static void main(String[] args) {
        System.out.println(Arrays.toString(merge(new int[]{1, 4, 7, 10}, new int[]{2, 3, 7, 12, 15})));
        int[] a = {1, 5, 9, 0, 0, 0};
        mergeInPlace(a, 3, new int[]{2, 5, 6}, 3);
        System.out.println(Arrays.toString(a));
        int[] c = {4, 5, 0, 0};
        mergeInPlace(c, 2, new int[]{1, 2}, 2);
        System.out.println(Arrays.toString(c));
    }
}`, { num: 'P5', sub: 'merge step of merge sort, fill from the back', level: 'medium', explain: '<p>The merge is the heart of merge sort: O(m + n). Using <code>&lt;=</code> takes from the left array on ties, which keeps the merge stable. In place, filling from the front would overwrite elements of a not yet merged; filling from the back writes only into empty slots or slots already consumed. The loop stops when b is used up, because whatever remains of a is already in place.</p>' })}
${prob('m5-p-matrix', 'Matrix: transpose, rotate 90° in place, spiral order', `<p>For a square matrix, write an in-place transpose and an in-place 90° clockwise rotation. For any rectangular matrix, return its elements in spiral order.</p>`, code`
import java.util.*;

public class Main {
    static void transpose(int[][] m) {
        for (int i = 0; i < m.length; i++)
            for (int j = i + 1; j < m.length; j++) {      // only above the diagonal
                int t = m[i][j]; m[i][j] = m[j][i]; m[j][i] = t;
            }
    }
    static void rotateClockwise(int[][] m) {
        transpose(m);
        for (int[] row : m)                               // then reverse each row
            for (int l = 0, r = row.length - 1; l < r; l++, r--) { int t = row[l]; row[l] = row[r]; row[r] = t; }
    }
    static List<Integer> spiral(int[][] m) {
        List<Integer> out = new ArrayList<>();
        if (m.length == 0) return out;
        int top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1;
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) out.add(m[top][c]);
            top++;
            for (int r = top; r <= bottom; r++) out.add(m[r][right]);
            right--;
            if (top <= bottom) { for (int c = right; c >= left; c--) out.add(m[bottom][c]); bottom--; }
            if (left <= right) { for (int r = bottom; r >= top; r--) out.add(m[r][left]); left++; }
        }
        return out;
    }
    public static void main(String[] args) {
        int[][] sq = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        rotateClockwise(sq);
        System.out.println(Arrays.deepToString(sq));
        System.out.println(spiral(new int[][]{{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}}));
        System.out.println(spiral(new int[][]{{1}, {2}, {3}}));
    }
}`, { num: 'P6', sub: '2D indexing, boundaries that shrink', level: 'medium', hint: '<p>Rotation: look at where row 0 ends up (it becomes the last column). Transpose turns row 0 into column 0; mirroring left-right moves it to the last column.</p>', explain: '<p>The transpose loop starts at <code>j = i + 1</code>; looping over the whole matrix would swap every pair twice and undo itself. Rotating counter-clockwise is transpose plus reversing each column (or reversing rows first). In spiral, the two <code>if</code> checks stop a single remaining row or column from being added twice: that is the bug in most first attempts.</p>' })}
${prob('m5-p-dutch', 'Dutch national flag: sort 0s, 1s and 2s in one pass', `<p>Sort an array containing only 0, 1 and 2 in one pass, in place, without counting. (This is the partition step behind 3-way quicksort.)</p>`, code`
import java.util.Arrays;

public class Main {
    static void sort012(int[] a) {
        int lo = 0, mid = 0, hi = a.length - 1;
        // invariant: [0, lo) = 0s, [lo, mid) = 1s, (hi, end] = 2s, [mid, hi] unknown
        while (mid <= hi) {
            switch (a[mid]) {
                case 0 -> { swap(a, lo++, mid++); }
                case 1 -> mid++;
                default -> swap(a, mid, hi--);    // do not advance mid: the swapped-in value is unknown
            }
        }
    }
    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }
    public static void main(String[] args) {
        int[] a = {2, 0, 2, 1, 1, 0, 0, 2, 1};
        sort012(a);
        System.out.println(Arrays.toString(a));
        int[] b = {2, 2, 0};
        sort012(b);
        System.out.println(Arrays.toString(b));
    }
}`, { num: 'P7', sub: 'loop invariants, three pointers', level: 'medium', explain: '<p>State the invariant out loud; it makes the code obvious. When a[mid] is 2, it is swapped with a[hi], but the value that comes back from hi has not been examined yet, so mid must stay where it is. When a[mid] is 0, the value coming back from lo is known to be 1 (or it is the same element), so both pointers advance.</p>' })}
${prob('m5-p-intervals', 'Merge overlapping intervals', `<p>Given intervals like <code>[[1,3],[8,10],[2,6],[15,18],[17,20]]</code>, merge all overlapping ones and return the result sorted. Intervals that only touch (<code>[1,4]</code> and <code>[4,5]</code>) count as overlapping.</p>`, code`
import java.util.*;

public class Main {
    static int[][] merge(int[][] intervals) {
        if (intervals.length == 0) return new int[0][];
        int[][] a = intervals.clone();                       // do not reorder the caller's array
        Arrays.sort(a, Comparator.comparingInt(iv -> iv[0]));
        List<int[]> out = new ArrayList<>();
        int[] cur = a[0].clone();
        for (int i = 1; i < a.length; i++) {
            if (a[i][0] <= cur[1]) cur[1] = Math.max(cur[1], a[i][1]);  // overlap: extend
            else { out.add(cur); cur = a[i].clone(); }
        }
        out.add(cur);
        return out.toArray(new int[0][]);
    }
    public static void main(String[] args) {
        int[][] in = {{1, 3}, {8, 10}, {2, 6}, {15, 18}, {17, 20}};
        System.out.println(Arrays.deepToString(merge(in)));
        System.out.println(Arrays.deepToString(in));
        System.out.println(Arrays.deepToString(merge(new int[][]{{1, 4}, {4, 5}, {2, 3}})));
    }
}`, { num: 'P8', sub: 'sort with a comparator, then one pass', level: 'medium', explain: '<p>After sorting by start, an interval can only overlap the one currently being built, so a single pass suffices: O(n log n) for the sort. <code>Math.max</code> matters for nested intervals ([1,4] contains [2,3]). The method clones the outer array and each interval it modifies, so the caller’s data stays unchanged, as the second line shows: the shallow-copy lesson put to use.</p>' })}
${prob('m5-p-missing', 'Find the missing and the duplicate number', `<p>(a) An array holds n − 1 distinct numbers from 1..n: find the missing one in O(n) time, O(1) space, without overflow. (b) An array of length n holds numbers 1..n−1 with exactly one repeated: find it without modifying the array.</p>`, code`
public class Main {
    static int missingXor(int[] a, int n) {
        int x = 0;
        for (int i = 1; i <= n; i++) x ^= i;     // x ^ x = 0, so pairs cancel
        for (int v : a) x ^= v;
        return x;
    }
    static long missingSum(int[] a, int n) {
        long expected = (long) n * (n + 1) / 2;  // long: n*(n+1) overflows int for n > 46340
        long actual = 0;
        for (int v : a) actual += v;
        return expected - actual;
    }
    static int duplicate(int[] a) {              // Floyd's cycle detection: i -> a[i]
        int slow = a[0], fast = a[0];
        do { slow = a[slow]; fast = a[a[fast]]; } while (slow != fast);
        slow = a[0];
        while (slow != fast) { slow = a[slow]; fast = a[fast]; }
        return slow;
    }
    public static void main(String[] args) {
        int[] a = {3, 7, 1, 2, 8, 4, 5};
        System.out.println(missingXor(a, 8) + " " + missingSum(a, 8));
        System.out.println(duplicate(new int[]{1, 3, 4, 2, 2}));
        System.out.println(duplicate(new int[]{3, 1, 3, 4, 2}));
    }
}`, { num: 'P9', sub: 'XOR, Gauss sum, index-as-pointer', level: 'advanced', hint: '<p>(b) Treat each value as a pointer to the index it names. Because some value appears twice, two indexes point to the same place, so following the pointers from index 0 must enter a cycle, and the cycle’s entrance is the duplicate.</p>', explain: '<p>XOR cancels every number that appears in both the full range and the array, leaving the missing one, with no overflow risk. The sum version needs long arithmetic. For the duplicate, Floyd’s tortoise-and-hare (the same algorithm as finding a cycle in a linked list) gives O(n) time and O(1) space without modifying the array. Simpler answers to mention first: a boolean “seen” array (O(n) space) or sorting (O(n log n), modifies the array).</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Read any declaration (<code>int[] a, b[]</code>, <code>int a[], b</code>) and say when the <code>{…}</code> shorthand is allowed.</li>
<li>State the default values, and the three exceptions arrays throw: ArrayIndexOutOfBounds, NegativeArraySize, ArrayStore.</li>
<li>Explain that arrays are objects with runtime types (<code>[I</code>), why printing them shows a hash, and the <code>char[]</code> exception.</li>
<li>Explain covariance, ArrayStoreException, and why generic arrays cannot be created.</li>
<li>Draw a jagged 2D array in memory and loop over it correctly.</li>
<li>Choose between clone, copyOf, copyOfRange and arraycopy, and write a deep copy of a 2D array.</li>
<li>Use the Arrays class confidently, including the asList and fill traps.</li>
<li>Sort with comparators (including descending ints and 2D arrays), explain stability, and spot the subtraction-comparator bug.</li>
<li>Recognise and code the main array patterns: two pointers, prefix sums, Kadane, reversal, merge, intervals, Dutch flag.</li></ul>
${J.doneButton('jm-05')}`
      }
    ]
  });
})();

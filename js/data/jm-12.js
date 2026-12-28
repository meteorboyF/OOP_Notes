// Java Mastery · Module 12: generics.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm12a = { q: '<p><code>List&lt;Integer&gt; ints = …;</code> Which line compiles?</p>', opts: ['<code>List&lt;Number&gt; a = ints;</code>', '<code>List&lt;Object&gt; b = ints;</code>', '<code>List&lt;? extends Number&gt; c = ints;</code>', '<code>List&lt;? super Number&gt; d = ints;</code>'], ans: 2, why: '<p>Generics are <b>invariant</b>: List&lt;Integer&gt; is not a List&lt;Number&gt;, although Integer is a Number. If it were, you could add a Double through the second name. A wildcard with <code>extends</code> is the safe, read-only way to say “a list of some kind of Number”.</p>' };
  Qz.jm12b = { q: '<p>A method only <b>adds</b> Integers to a list it receives. What is the best parameter type?</p>', opts: ['<code>List&lt;Integer&gt;</code>', '<code>List&lt;? extends Integer&gt;</code>', '<code>List&lt;? super Integer&gt;</code>', '<code>List&lt;?&gt;</code>'], ans: 2, why: '<p>The list <b>consumes</b> Integers, so <code>super</code> (PECS). It accepts List&lt;Integer&gt;, List&lt;Number&gt; and List&lt;Object&gt;, all of which can hold an Integer. With <code>extends</code> or <code>?</code> you cannot add anything except null.</p>' };
  Qz.jm12c = { q: '<p>At run time, what is <code>new ArrayList&lt;String&gt;().getClass() == new ArrayList&lt;Integer&gt;().getClass()</code>?</p>', opts: ['true', 'false', 'compile error', 'ClassCastException'], ans: 0, why: '<p>Type arguments are <b>erased</b>. There is one class, ArrayList, and one class file. That is also why <code>x instanceof List&lt;String&gt;</code> on an Object is not allowed.</p>' };

  page('jm-12', {
    title: 'Module 12 · Generics',
    intro: `<p>Generics let a class or method work with many types while the <b>compiler</b> still checks every use. You need them before collections: once you can read <code>static &lt;T extends Comparable&lt;? super T&gt;&gt; void sort(List&lt;T&gt; list)</code>, the whole library opens up.</p>
${note('By the end you can explain', `<ul><li>why generics exist, and what they replaced</li><li>generic classes, interfaces, methods and constructors</li><li>bounded types: <code>&lt;T extends Comparable&lt;T&gt;&gt;</code></li><li>wildcards, and the PECS rule</li><li>type erasure, bridge methods and heap pollution</li><li>everything erasure forbids, and the workarounds</li></ul>`)}`,
    sections: [
      {
        id: 'why', title: 'Why generics exist',
        html: `<p>Before Java 5 a list held <code>Object</code>s. Anything could go in, and every read needed a cast that could fail much later, far from the mistake.</p>
${run('m12-raw', code`
import java.util.*;

public class Main {
    @SuppressWarnings({"unchecked", "rawtypes"})
    public static void main(String[] args) {
        List raw = new ArrayList();          // a "raw type": no checking at all
        raw.add("one");
        raw.add(2);                          // the mistake is HERE...
        try {
            for (Object o : raw) { String s = (String) o; System.out.println(s); }
        } catch (ClassCastException e) {
            System.out.println("...but it fails here, at run time");
        }
        List<String> typed = new ArrayList<>();
        typed.add("one");
        // typed.add(2);                     // now it is a compile error, on the right line
        String s = typed.get(0);             // and no cast
        System.out.println(s);
    }
}`, { note: '<p>Two gains: errors move from run time to <b>compile time</b>, and casts disappear. Never use raw types in new code; they exist only so that old code still compiles.</p>' })}
<ul><li><code>List&lt;String&gt;</code>: <code>List</code> is the generic type, <code>String</code> the <b>type argument</b>. In <code>class Box&lt;T&gt;</code>, T is the <b>type parameter</b>.</li>
<li>Usual names: T type, E element, K key, V value, R result.</li>
<li>Type arguments must be reference types: <code>List&lt;Integer&gt;</code>, never <code>List&lt;int&gt;</code>.</li>
<li>The diamond <code>&lt;&gt;</code> lets the compiler work out the argument.</li></ul>`
      },
      {
        id: 'define', title: 'Generic classes and methods',
        html: `${run('m12-define', code`
import java.util.*;
import java.util.function.*;

class Pair<A, B> {
    private final A first; private final B second;
    Pair(A first, B second) { this.first = first; this.second = second; }
    A first() { return first; }
    B second() { return second; }
    Pair<B, A> swap() { return new Pair<>(second, first); }
    <C> Pair<A, C> withSecond(C c) { return new Pair<>(first, c); }     // the method has its own C
    static <T> Pair<T, T> twin(T t) { return new Pair<>(t, t); }        // static: cannot use A or B
    @Override public String toString() { return "(" + first + ", " + second + ")"; }
}
public class Main {
    static <T> T firstOr(List<T> list, T other) { return list.isEmpty() ? other : list.get(0); }
    static <T, R> List<R> map(List<T> in, Function<T, R> f) {
        List<R> out = new ArrayList<>();
        for (T t : in) out.add(f.apply(t));
        return out;
    }
    public static void main(String[] args) {
        Pair<String, Integer> p = new Pair<>("age", 21);
        int n = p.second() + 1;                     // no cast
        System.out.println(p + " " + p.swap() + " " + p.withSecond(true) + " " + Pair.twin("x") + " " + n);
        System.out.println(firstOr(List.of(), "none") + " " + Main.<Integer>firstOr(List.of(7), 0));
        System.out.println(map(List.of("a", "bbb"), String::length));
    }
}`, { note: '<p>The <code>&lt;T&gt;</code> <b>before the return type</b> is what makes a method generic. The compiler infers T from the arguments; <code>Main.&lt;Integer&gt;firstOr(…)</code> states it by hand, which is rarely needed. A static member cannot use the class’s own type parameters, because those belong to an object.</p>' })}`
      },
      {
        id: 'bounds', title: 'Bounded types',
        html: `<p>Inside a method with a plain <code>&lt;T&gt;</code>, you may only call methods of <code>Object</code> on a T. A <b>bound</b> promises more: <code>&lt;T extends Number&gt;</code> means T is Number or a subclass, so <code>t.doubleValue()</code> is allowed. <code>extends</code> is used for interfaces too.</p>
${run('m12-bounds', code`
import java.util.*;

public class Main {
    static <T extends Comparable<T>> T max(List<T> list) {
        if (list.isEmpty()) throw new NoSuchElementException();
        T best = list.get(0);
        for (T t : list) if (t.compareTo(best) > 0) best = t;
        return best;
    }
    static <N extends Number> double sum(List<N> list) {
        double s = 0;
        for (N n : list) s += n.doubleValue();
        return s;
    }
    // several bounds: at most one class, and it must come first
    static <T extends Number & Comparable<T>> boolean bigger(T a, T b) {
        return a.compareTo(b) > 0 && a.intValue() >= b.intValue();
    }
    public static void main(String[] args) {
        System.out.println(max(List.of(3, 9, 4)) + " " + max(List.of("pear", "apple")));
        System.out.println(sum(List.of(1, 2)) + " " + sum(List.of(1.5, 2.5)));
        System.out.println(bigger(5, 3) + " " + bigger(2.5, 7.0));
    }
}`)}
${predict('m12-nobound', code`
import java.util.*;

public class Main {
    static <T> T max(List<T> list) {
        T best = list.get(0);
        for (T t : list) if (t > best) best = t;
        return best;
    }
    public static void main(String[] args) { System.out.println(max(List.of(1, 2))); }
}`, '<p>“bad operand types for binary operator &#39;&gt;&#39;”. T could be anything, and <code>&gt;</code> works only on numbers. Even with <code>T extends Number</code> it would not compile, because Number has no ordering. Use <code>compareTo</code> with <code>T extends Comparable&lt;T&gt;</code>, or pass a <code>Comparator&lt;T&gt;</code>.</p>', { ce: true })}
${note('Why the library writes Comparable<? super T>', `<p>Suppose <code>class Animal implements Comparable&lt;Animal&gt;</code> and <code>class Dog extends Animal</code>. A Dog is comparable, but to <b>Animals</b>: it is a <code>Comparable&lt;Animal&gt;</code>, not a <code>Comparable&lt;Dog&gt;</code>. So a <code>List&lt;Dog&gt;</code> does not fit <code>&lt;T extends Comparable&lt;T&gt;&gt;</code> with T = Dog, but it does fit <code>&lt;T extends Comparable&lt;? super T&gt;&gt;</code>: “comparable with T or something above it”.</p>`)}`
      },
      {
        id: 'wild', title: 'Wildcards and PECS',
        html: `<div data-widget="quiz" data-id="jm12a"></div>
<div class="table-wrap"><table><tr><th>Type</th><th>Accepts</th><th>You can read</th><th>You can add</th></tr>
<tr><td><code>List&lt;Number&gt;</code></td><td>only List&lt;Number&gt;</td><td>Number</td><td>any Number</td></tr>
<tr><td><code>List&lt;? extends Number&gt;</code></td><td>List of Number, Integer, Double…</td><td>Number</td><td><b>nothing</b> (except null)</td></tr>
<tr><td><code>List&lt;? super Integer&gt;</code></td><td>List of Integer, Number, Object</td><td>only Object</td><td>Integer</td></tr>
<tr><td><code>List&lt;?&gt;</code></td><td>any List</td><td>Object</td><td>nothing (except null)</td></tr></table></div>
<p><b>PECS: Producer Extends, Consumer Super.</b> If the parameter <b>produces</b> values that you read, use <code>extends</code>. If it <b>consumes</b> values that you put in, use <code>super</code>. If it does both, use no wildcard.</p>
${run('m12-pecs', code`
import java.util.*;
import java.util.function.Predicate;

public class Main {
    static double total(Collection<? extends Number> producer) {
        double t = 0;
        for (Number n : producer) t += n.doubleValue();
        return t;
    }
    static void fill(Collection<? super Integer> consumer) { for (int i = 1; i <= 3; i++) consumer.add(i); }
    static <T> void copy(Collection<? extends T> from, Collection<? super T> to) { for (T t : from) to.add(t); }
    static <T> int count(List<T> list, Predicate<? super T> test) {   // a Predicate consumes T
        int c = 0;
        for (T t : list) if (test.test(t)) c++;
        return c;
    }
    public static void main(String[] args) {
        List<Integer> ints = new ArrayList<>();
        List<Object> objs = new ArrayList<>(List.of("start"));
        fill(ints); fill(objs);
        copy(ints, objs);
        System.out.println(total(ints) + " " + objs);
        Predicate<Object> longText = o -> o.toString().length() > 1;
        System.out.println(count(List.of("a", "bb", "ccc"), longText));
    }
}`, { note: '<p>The wildcards cost the author a few characters and make the method usable by far more callers. For the same reason, <b>do not</b> return wildcard types: the caller would have to deal with them.</p>' })}
<div data-widget="quiz" data-id="jm12b"></div>
${predict('m12-addext', code`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> ints = new ArrayList<>(List.of(1));
        List<? extends Number> nums = ints;
        Number n = nums.get(0);
        nums.add(2);
    }
}`, '<p>The compiler only knows “a list of <i>some</i> subtype of Number”. It might be a List&lt;Double&gt;, so adding an Integer cannot be proved safe. The error text talks about <code>CAP#1</code>: the compiler’s name for the unknown type.</p>', { ce: true })}
${tip('List<?> vs List<Object> vs List', `<p><code>List&lt;Object&gt;</code>: exactly that; you can add anything, but you cannot pass a List&lt;String&gt; to it. <code>List&lt;?&gt;</code>: a list of an unknown type; it accepts every list and is safe to read. Raw <code>List</code>: checking is switched off; avoid it.</p>`)}`
      },
      {
        id: 'erasure', title: 'Type erasure and its consequences',
        html: `<p>Generics exist only for the compiler. After checking, it <b>erases</b> them: <code>T</code> becomes <code>Object</code> (or its first bound), and casts are inserted where values are read. This kept Java 5 compatible with older class files.</p>
${c(`// you write                                  // what the JVM sees
class Box<T> { T v; T get() { return v; } }   class Box { Object v; Object get() { return v; } }
Box<String> b = new Box<>();                  Box b = new Box();
String s = b.get();                           String s = (String) b.get();   // cast added
<T extends Comparable<T>> T max(List<T> l)    Comparable max(List l)`)}
<div data-widget="quiz" data-id="jm12c"></div>
<div class="table-wrap"><table><tr><th>Not allowed</th><th>Why</th><th>Instead</th></tr>
<tr><td><code>new T()</code></td><td>T is unknown at run time</td><td>pass a <code>Supplier&lt;T&gt;</code>: <code>Foo::new</code></td></tr>
<tr><td><code>new T[10]</code></td><td>an array must know its element type</td><td><code>(T[]) new Object[10]</code> kept private, or a List</td></tr>
<tr><td><code>new List&lt;String&gt;[3]</code></td><td>the array could not check what is stored (Module 5)</td><td><code>List&lt;List&lt;String&gt;&gt;</code></td></tr>
<tr><td><code>obj instanceof T</code>, <code>obj instanceof List&lt;String&gt;</code></td><td>nothing left to check</td><td>pass <code>Class&lt;T&gt;</code>; <code>instanceof List&lt;?&gt;</code></td></tr>
<tr><td><code>List&lt;int&gt;</code></td><td>int is not an Object</td><td><code>List&lt;Integer&gt;</code>, or <code>int[]</code> for speed</td></tr>
<tr><td><code>static T x;</code></td><td>one static field for all Box&lt;…&gt; types</td><td>a generic static method</td></tr>
<tr><td><code>class E&lt;T&gt; extends Exception</code></td><td><code>catch</code> checks types at run time</td><td>a normal exception class</td></tr>
<tr><td><code>void f(List&lt;String&gt;)</code> and <code>void f(List&lt;Integer&gt;)</code></td><td>both become <code>f(List)</code></td><td>different names</td></tr></table></div>
${predict('m12-clash', code`
import java.util.*;

public class Main {
    static void show(List<String> s) { }
    static void show(List<Integer> i) { }
    public static void main(String[] args) { }
}`, '<p>“name clash: … have the same erasure”. After erasure both are <code>show(List)</code>.</p>', { ce: true })}
${predict('m12-pollute', code`
import java.util.*;

public class Main {
    @SuppressWarnings({"unchecked", "rawtypes"})
    public static void main(String[] args) {
        List<String> names = new ArrayList<>();
        List raw = names;
        raw.add(42);
        System.out.println(names.size() + " " + names);
        Object o = names.get(0);
        System.out.println(o);
        try { String s = names.get(0); }
        catch (ClassCastException e) { System.out.println("ClassCastException"); }
    }
}`, '<p>This is <b>heap pollution</b>: a List&lt;String&gt; holding an Integer. The list itself never notices. Reading it as an Object works, because no cast is needed. The hidden cast fails only where a String is wanted. So an exception on a line <b>without a visible cast</b> usually means an “unchecked” warning was ignored somewhere else. <code>Collections.checkedList</code> helps to find it.</p>')}
${note('Bridge methods', `<p><code>class Name implements Comparable&lt;Name&gt; { public int compareTo(Name n) }</code>. After erasure the interface method is <code>compareTo(Object)</code>, which this class does not have. So the compiler adds a hidden bridge method <code>compareTo(Object o) { return compareTo((Name) o); }</code>. Without it, polymorphism would break. You can see it with <code>javap</code> or reflection.</p>`)}
${run('m12-token', code`
import java.util.*;
import java.util.function.*;

class Name implements Comparable<Name> {
    public int compareTo(Name n) { return 0; }
}
public class Main {
    static <T> List<T> only(Class<T> type, Collection<?> in) {        // a "type token" survives erasure
        List<T> out = new ArrayList<>();
        for (Object o : in) if (type.isInstance(o)) out.add(type.cast(o));
        return out;
    }
    static <T> List<T> make(int n, Supplier<T> factory) {              // instead of new T()
        List<T> out = new ArrayList<>();
        for (int i = 0; i < n; i++) out.add(factory.get());
        return out;
    }
    public static void main(String[] args) throws Exception {
        System.out.println(only(String.class, Arrays.asList(1, "a", 2.0, "b", null)));
        System.out.println(make(2, StringBuilder::new).size());
        for (var m : Name.class.getDeclaredMethods())
            if (m.isBridge()) System.out.println("bridge: compareTo(" + m.getParameterTypes()[0].getSimpleName() + ")");
        System.out.println(Main.class.getDeclaredMethod("make", int.class, Supplier.class).getGenericReturnType());
    }
}`, { note: '<p>Erasure removes type arguments from <b>objects</b>. Declarations (fields, methods, superclasses) still record them in the class file, as the last line shows. JSON libraries use that trick with <code>new TypeReference&lt;List&lt;User&gt;&gt;() {}</code>.</p>' })}`
      },
      {
        id: 'drills', title: '🎯 Drills: does it compile, and what does it print?',
        html: `${predict('m12-d1', code`
import java.util.*;

public class Main {
    static <T> void type(T a, T b) { System.out.println(a.getClass().getSimpleName() + " " + b.getClass().getSimpleName()); }
    static String f(Object o) { return "Object"; }
    static String f(Integer i) { return "Integer"; }
    static <T> String g(T t) { return f(t); }
    public static void main(String[] args) {
        type(1, "one");
        System.out.println(f(5) + " " + g(5));
        List<Integer> l = new ArrayList<>(List.of(10, 20, 30));
        l.remove(1);
        l.remove(Integer.valueOf(10));
        System.out.println(l);
    }
}`, '<p><code>type(1, "one")</code> compiles: T is inferred as a common supertype of Integer and String. In g, overloads are chosen <b>once</b>, when g is compiled, and there T is just Object. Generics are not templates like in C++. <code>remove(int)</code> removes by index, <code>remove(Object)</code> by value.</p>')}
${predict('m12-d2', code`
import java.util.*;

public class Main {
    static void addAll(List<Object> l) { l.add("x"); }
    public static void main(String[] args) {
        List<String> s = new ArrayList<>();
        addAll(s);
    }
}`, '<p>“incompatible types: List&lt;String&gt; cannot be converted to List&lt;Object&gt;”. If it were allowed, <code>addAll</code> could put an Integer into a list of Strings. Compare arrays, which do allow it and pay with ArrayStoreException.</p>', { ce: true })}
${predict('m12-d3', code`
import java.util.*;

class Stack2<T> {
    private T[] data;
    private int n;
    @SuppressWarnings("unchecked") Stack2(int cap) { data = (T[]) new Object[cap]; }
    void push(T t) { data[n++] = t; }
    T pop() { T t = data[--n]; data[n] = null; return t; }
    T[] leak() { return data; }
}
public class Main {
    public static void main(String[] args) {
        Stack2<String> s = new Stack2<>(4);
        s.push("a"); s.push("b");
        System.out.println(s.pop() + s.pop());
        try { String[] arr = s.leak(); }
        catch (ClassCastException e) { System.out.println("leaked array is really Object[]"); }
    }
}`, '<p>The cast to <code>T[]</code> does nothing at run time. It is safe while the array stays private. Once it escapes as a <code>String[]</code>, the caller’s hidden cast fails. That is why ArrayList stores an <code>Object[]</code> and casts single elements. Setting <code>data[n] = null</code> lets the popped object be collected.</p>')}
${predict('m12-d4', code`
import java.util.*;

public class Main {
    static int size(Collection<?> c) { return c.size(); }
    static <T extends Comparable<? super T>> boolean sorted(List<T> l) {
        for (int i = 1; i < l.size(); i++) if (l.get(i - 1).compareTo(l.get(i)) > 0) return false;
        return true;
    }
    public static void main(String[] args) {
        System.out.println(size(Set.of(1, 2)) + " " + sorted(List.of(1, 2, 2)) + " " + sorted(List.of("b", "a")));
        List<? super Integer> l = new ArrayList<Number>(List.of(1.5));
        l.add(3);
        Object first = l.get(0);
        System.out.println(first + " " + l);
    }
}`, '<p>A <code>? super Integer</code> list accepts Integers but gives back only Objects, because it could be a List&lt;Object&gt;.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('What are generics and why are they useful?', `<p>Type parameters for classes and methods. They give compile-time type safety, remove casts, and let you write one algorithm for many types. They cost nothing at run time: no extra classes are made.</p>`)}
${iq('What is type erasure? Why did Java choose it?', `<p>The compiler checks generic types and then replaces them with their bounds or Object, adding casts and bridge methods. It was chosen for compatibility: old code without generics and new code could run together. The price: no <code>new T()</code>, no generic arrays, no <code>instanceof List&lt;String&gt;</code>, no primitives.</p>`, ['How does C++ differ? (It makes separate code for each type.)', 'How does Jackson know List&lt;User&gt;? (A subclass of TypeReference records it in the class file.)'])}
${iq('Explain PECS.', `<p>Producer Extends, Consumer Super. Reading Ts from a parameter: <code>? extends T</code>. Writing Ts into it: <code>? super T</code>. The model example is <code>Collections.copy(List&lt;? super T&gt; dest, List&lt;? extends T&gt; src)</code>. A <code>Comparator&lt;? super T&gt;</code> also consumes.</p>`)}
${iq('Why is List<Integer> not a List<Number>?', `<p>Generics are invariant for safety. If it were allowed, you could write <code>List&lt;Number&gt; n = ints; n.add(3.5);</code> and the list of Integers would hold a Double. Arrays allow the same mistake and check it at run time.</p>`)}
${iq('Difference between <T> and <?>?', `<p><code>&lt;T&gt;</code> declares a <b>name</b> you can use again: in the return type, or to say two parameters have the same type. <code>?</code> is an unknown type without a name. Use <code>?</code> when the type appears only once in the signature.</p>`)}
${iq('Can you create a generic array? Why not?', `<p>Not <code>new T[n]</code> or <code>new List&lt;String&gt;[n]</code>. An array checks each stored element against its runtime type, which generics have erased. Workarounds: a private <code>(T[]) new Object[n]</code>, <code>Array.newInstance(type, n)</code> with a Class object, or a List.</p>`)}
${iq('Can static methods be generic? Can they use the class’s T?', `<p>They can be generic with their <b>own</b> parameter: <code>static &lt;T&gt; Box&lt;T&gt; of(T t)</code>. They cannot use the class’s T, because it belongs to an instance, and static members are shared by all instantiations.</p>`)}
${iq('What is heap pollution? What does @SafeVarargs do?', `<p>When a variable of a generic type refers to an object holding the wrong type, usually through raw types or generic varargs. <code>@SafeVarargs</code> is the author’s promise that the method only reads the varargs array and does not leak it, which silences the callers’ warnings.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m12-p-list', 'Your own generic dynamic array', `<p>Write <code>MyList&lt;E&gt;</code> with <code>add</code>, <code>get</code>, <code>remove(index)</code>, automatic growth, iteration with for-each, and <code>addAll</code> that accepts any suitable collection.</p>`, code`
import java.util.*;

class MyList<E> implements Iterable<E> {
    private Object[] data = new Object[2];
    private int size;
    void add(E e) {
        if (size == data.length) data = Arrays.copyOf(data, size * 2);
        data[size++] = e;
    }
    void addAll(Iterable<? extends E> src) { for (E e : src) add(e); }       // producer: extends
    @SuppressWarnings("unchecked")                // safe: only add() writes, and it takes E
    E get(int i) { return (E) data[Objects.checkIndex(i, size)]; }
    E remove(int i) {
        E old = get(i);
        System.arraycopy(data, i + 1, data, i, size - i - 1);
        data[--size] = null;                      // let the GC have it
        return old;
    }
    int size() { return size; }
    @Override public Iterator<E> iterator() {
        return new Iterator<>() {
            int next = 0;
            @Override public boolean hasNext() { return next < size; }
            @Override public E next() { if (!hasNext()) throw new NoSuchElementException(); return get(next++); }
        };
    }
}
public class Main {
    public static void main(String[] args) {
        MyList<Number> l = new MyList<>();
        l.add(1.5);
        l.addAll(List.of(1, 2, 3));               // List<Integer> into MyList<Number>
        System.out.println("removed " + l.remove(1) + ", size " + l.size());
        for (Number n : l) System.out.print(n + " ");
        System.out.println();
        try { l.get(3); } catch (IndexOutOfBoundsException e) { System.out.println(e.getMessage()); }
    }
}`, { num: 'P1', sub: 'the core of ArrayList', level: 'medium', explain: '<p>One unchecked cast in one place, with a reason written next to it. Doubling the array makes <code>add</code> O(1) on average. Without the wildcard in <code>addAll</code>, a List&lt;Integer&gt; could not be added to a MyList&lt;Number&gt;.</p>' })}
${prob('m12-p-util', 'Generic utilities with correct bounds', `<p>Write <code>maxBy(list, comparator)</code>, <code>groupBy(list, keyFunction)</code>, and <code>swap(list, i, j)</code> that accepts <code>List&lt;?&gt;</code>. Use wildcards so they are as flexible as the JDK’s.</p>`, code`
import java.util.*;
import java.util.function.*;

public class Main {
    static <T> Optional<T> maxBy(Collection<? extends T> in, Comparator<? super T> cmp) {
        T best = null;
        for (T t : in) if (best == null || cmp.compare(t, best) > 0) best = t;
        return Optional.ofNullable(best);
    }
    static <T, K> Map<K, List<T>> groupBy(Collection<? extends T> in, Function<? super T, ? extends K> key) {
        Map<K, List<T>> out = new TreeMap<>();
        for (T t : in) out.computeIfAbsent(key.apply(t), k -> new ArrayList<>()).add(t);
        return out;
    }
    static void swap(List<?> l, int i, int j) { swapHelper(l, i, j); }
    private static <T> void swapHelper(List<T> l, int i, int j) {     // "capture": gives ? a name
        T t = l.get(i); l.set(i, l.get(j)); l.set(j, t);
    }
    public static void main(String[] args) {
        List<String> w = new ArrayList<>(List.of("kiwi", "fig", "banana", "plum"));
        Comparator<Object> byText = Comparator.comparing(Object::toString);
        System.out.println(maxBy(w, Comparator.comparing(String::length)).get() + " " + maxBy(w, byText).get());
        System.out.println(maxBy(List.<String>of(), byText).isPresent());
        System.out.println(groupBy(w, String::length));
        swap(w, 0, 3);
        System.out.println(w);
    }
}`, { num: 'P2', sub: 'PECS in practice, wildcard capture', level: 'advanced', explain: '<p>A Comparator and a Function’s input consume, so <code>super</code>. A collection and a Function’s output produce, so <code>extends</code>. In <code>swap</code>, the compiler refuses <code>l.set(i, l.get(j))</code> on a List&lt;?&gt;; the private helper gives the unknown type a name. <code>Collections.swap</code> has the same signature.</p>' })}
${prob('m12-p-cache', 'A type-safe container for different types', `<p>Write <code>Registry</code> so <code>put(String.class, "x")</code> and <code>put(Integer.class, 5)</code> work and <code>get(Integer.class)</code> returns an Integer without a cast in the caller’s code.</p>`, code`
import java.util.*;

class Registry {
    private final Map<Class<?>, Object> map = new HashMap<>();
    <T> void put(Class<T> type, T value) { map.put(Objects.requireNonNull(type), type.cast(value)); }
    <T> Optional<T> get(Class<T> type) { return Optional.ofNullable(type.cast(map.get(type))); }
}
public class Main {
    public static void main(String[] args) {
        Registry r = new Registry();
        r.put(String.class, "hello");
        r.put(Integer.class, 41);
        int next = r.get(Integer.class).orElse(0) + 1;
        System.out.println(next + " " + r.get(String.class).map(String::length).get() + " " + r.get(Double.class));
    }
}`, { num: 'P3', sub: 'type tokens', level: 'medium', explain: '<p>The key carries the type of its value. <code>type.cast</code> is a checked cast without a compiler warning, and it also catches misuse through raw types right at <code>put</code>. Dependency injection containers work like this.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Read <code>&lt;T extends Comparable&lt;? super T&gt;&gt; void sort(List&lt;T&gt;)</code> aloud in plain words.</li>
<li>Write a generic class, a generic method, and a method with two bounds.</li>
<li>Explain why generics are invariant, with the Double-in-a-list-of-Integers example.</li>
<li>Apply PECS without looking it up.</li>
<li>List five things erasure forbids, with a workaround for each.</li>
<li>Explain a ClassCastException on a line with no cast.</li>
<li>Write MyList from an empty file.</li></ul>
${J.doneButton('jm-12')}`
      }
    ]
  });
})();

// Java Mastery · Module 17: lambdas, functional interfaces, Optional, streams.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm17a = { q: '<p>Which interface fits a method that takes a String and returns a boolean?</p>', opts: ['<code>Function&lt;String, String&gt;</code>', '<code>Predicate&lt;String&gt;</code>', '<code>Supplier&lt;Boolean&gt;</code>', '<code>Consumer&lt;String&gt;</code>'], ans: 1, why: '<p>Predicate: T → boolean. Supplier takes nothing, Consumer returns nothing, and Function&lt;String, Boolean&gt; would work but boxes the result.</p>' };
  Qz.jm17b = { q: '<p><code>Stream.of(1, 2, 3).filter(x -&gt; { System.out.println(x); return true; });</code> What is printed?</p>', opts: ['1 2 3', '1', 'nothing', 'an exception'], ans: 2, why: '<p>There is no terminal operation. Intermediate operations only build a plan. Nothing runs until something like <code>toList()</code>, <code>count()</code> or <code>forEach</code> asks for results.</p>' };
  Qz.jm17c = { q: '<p>What is the difference between <code>opt.orElse(load())</code> and <code>opt.orElseGet(() -&gt; load())</code>?</p>', opts: ['none', '<code>orElse</code> always runs <code>load()</code>, even if a value is present', '<code>orElseGet</code> always runs it', '<code>orElse</code> throws if it is empty'], ans: 1, why: '<p>Java evaluates arguments before the call. So <code>orElse(load())</code> runs <code>load()</code> every time and may throw the result away. Use <code>orElseGet</code> when the default is expensive or has side effects.</p>' };

  page('jm-17', {
    title: 'Module 17 · Lambdas, functional interfaces and the Stream API',
    intro: `<p>Java 8 changed how Java is written. A lambda lets you pass <b>behaviour</b> as a value, and streams let you say <b>what</b> you want rather than how to loop. Almost every Java interview includes “solve this with streams”.</p>
${note('By the end you can explain', `<ul><li>functional interfaces and the built-in ones</li><li>lambda syntax, capturing, and what a lambda becomes in bytecode</li><li>the four kinds of method references</li><li>Optional, used well</li><li>streams: lazy, one use, intermediate vs terminal</li><li>collectors: groupingBy, partitioningBy, toMap and its trap</li><li>when streams, and parallel streams, are the wrong tool</li></ul>`)}`,
    sections: [
      {
        id: 'lambda', title: 'Lambdas and functional interfaces',
        html: `<p>A <b>functional interface</b> has exactly <b>one abstract method</b> (default, static and Object methods do not count). A <b>lambda</b> is a short way to write an object of such an interface.</p>
${c(`Comparator<String> c = (String a, String b) -> { return a.length() - b.length(); };  // full form
Comparator<String> c = (a, b) -> a.length() - b.length();   // types inferred, one expression
Predicate<String>  p = s -> s.isEmpty();                    // one parameter: no parentheses
Runnable           r = () -> System.out.println("hi");      // no parameters`)}
<div class="table-wrap"><table><tr><th>Interface</th><th>Method</th><th>Shape</th><th>Used by</th></tr>
<tr><td><code>Predicate&lt;T&gt;</code></td><td><code>test</code></td><td>T → boolean</td><td>filter, removeIf</td></tr>
<tr><td><code>Function&lt;T, R&gt;</code></td><td><code>apply</code></td><td>T → R</td><td>map, computeIfAbsent</td></tr>
<tr><td><code>Consumer&lt;T&gt;</code></td><td><code>accept</code></td><td>T → nothing</td><td>forEach</td></tr>
<tr><td><code>Supplier&lt;T&gt;</code></td><td><code>get</code></td><td>nothing → T</td><td>orElseGet, generate</td></tr>
<tr><td><code>UnaryOperator&lt;T&gt;</code></td><td><code>apply</code></td><td>T → T</td><td>replaceAll, iterate</td></tr>
<tr><td><code>BinaryOperator&lt;T&gt;</code></td><td><code>apply</code></td><td>(T, T) → T</td><td>reduce, merge</td></tr>
<tr><td><code>BiFunction</code>, <code>BiConsumer</code>, <code>BiPredicate</code></td><td></td><td>two inputs</td><td>Map.forEach, compute</td></tr>
<tr><td><code>IntPredicate</code>, <code>ToIntFunction</code>, <code>IntUnaryOperator</code>…</td><td></td><td>primitives, no boxing</td><td>IntStream</td></tr></table></div>
<div data-widget="quiz" data-id="jm17a"></div>
${run('m17-fi', code`
import java.util.*;
import java.util.function.*;

public class Main {
    static int parsed(String s) { return Integer.parseInt(s); }
    public static void main(String[] args) {
        Predicate<String> empty = String::isEmpty, longText = s -> s.length() > 3;
        System.out.println(empty.negate().and(longText).test("hello") + " " + Predicate.not(empty).or(longText).test(""));
        Function<Integer, Integer> twice = x -> x * 2, plus3 = x -> x + 3;
        System.out.println(twice.andThen(plus3).apply(5) + " " + twice.compose(plus3).apply(5));

        Function<String, Integer> f1 = Main::parsed;          // 1. static method
        String prefix = "Mr. ";
        UnaryOperator<String> f2 = prefix::concat;            // 2. method of one particular object
        Function<String, String> f3 = String::toUpperCase;    // 3. method of the argument itself
        Supplier<List<String>> f4 = ArrayList::new;           // 4. constructor
        System.out.println(f1.apply("42") + " " + f2.apply("Rafi") + " " + f3.apply("abc") + " " + f4.get());
        BiFunction<String, String, Boolean> eq = String::equalsIgnoreCase;   // form 3 with an extra argument
        System.out.println(eq.apply("Hi", "hI"));
    }
}`, { note: '<p><code>andThen</code>: this first, then the other. <code>compose</code>: the other first. So twice.andThen(plus3)(5) = 13 and twice.compose(plus3)(5) = 16.</p>' })}
${note('What a lambda becomes', `<p>Not an anonymous class. javac moves the body into a private method (<code>lambda$main$0</code>) and emits <code>invokedynamic</code>. At the first call, <code>LambdaMetafactory</code> creates a small implementation at run time. Consequences: no extra <code>.class</code> file, <code>this</code> means the surrounding object, and a lambda that captures nothing is usually created only once.</p>`)}
${predict('m17-capture', code`
import java.util.*;
import java.util.function.*;

public class Main {
    static int s = 0;
    public static void main(String[] args) {
        List<Supplier<Integer>> list = new ArrayList<>();
        for (int i = 0; i < 3; i++) { int copy = i; list.add(() -> copy * 10); }
        for (Supplier<Integer> x : list) System.out.print(x.get() + " ");
        System.out.println();
        int[] box = {0};
        Runnable r = () -> { box[0]++; s++; };
        r.run(); r.run();
        System.out.println(box[0] + " " + s);
        Supplier<Supplier<String>> nested = () -> () -> "deep";
        System.out.println(nested.get().get());
    }
}`, '<p>A captured local must be effectively final, so the loop variable i needs a copy per round. An array element or a field may change, because the captured thing (the array reference, or nothing) does not. The array trick compiles, but is a sign that you want a loop or a reduction. With several threads it is a bug.</p>')}`
      },
      {
        id: 'optional', title: 'Optional',
        html: `<p>An <code>Optional&lt;T&gt;</code> is a box with one value or none. As a <b>return type</b>, it tells the caller “there may be no result” in a way that cannot be overlooked.</p>
<div data-widget="quiz" data-id="jm17c"></div>
${run('m17-opt', code`
import java.util.*;

public class Main {
    record Address(String city) { }
    record User(String name, Address address) { }
    static final Map<Integer, User> DB = Map.of(1, new User("Rafi", new Address("Dhaka")), 2, new User("Mitu", null));
    static Optional<User> find(int id) { return Optional.ofNullable(DB.get(id)); }
    static String expensive() { System.out.println("  (expensive ran)"); return "?"; }
    public static void main(String[] args) {
        for (int id = 1; id <= 3; id++)
            System.out.println(find(id).map(User::address).map(Address::city).map(String::toUpperCase).orElse("no city"));
        find(1).map(User::name).orElse(expensive());
        find(1).map(User::name).orElseGet(Main::expensive);
        find(3).ifPresentOrElse(u -> System.out.println(u), () -> System.out.println("not found"));
        try { find(3).orElseThrow(() -> new NoSuchElementException("user 3")); }
        catch (NoSuchElementException e) { System.out.println(e.getMessage()); }
        try { Optional.of(null); } catch (NullPointerException e) { System.out.println("use ofNullable"); }
    }
}`, { note: '<p><code>map</code> skips everything after an empty step, which replaces nested null checks. If the function itself returns an Optional, use <code>flatMap</code>.</p>' })}
<ul><li><b>Do not</b> call <code>get()</code> without a check, or write <code>if (o.isPresent()) o.get()</code> everywhere: that is a null check with more typing.</li><li>Do not use Optional for fields, parameters or collection elements. Return an <b>empty list</b>, never an Optional list.</li><li>Never return <code>null</code> from a method whose type is Optional.</li></ul>`
      },
      {
        id: 'streams', title: 'Streams: how they work',
        html: `<p>A stream is a <b>pipeline</b> over a source: source → intermediate operations → one terminal operation. It stores nothing and does not change the source.</p>
<div class="table-wrap"><table><tr><th>Intermediate (lazy, return a Stream)</th><th>Terminal (start the work)</th></tr>
<tr><td><code>filter map flatMap mapToInt distinct sorted peek limit skip takeWhile dropWhile</code></td><td><code>forEach toList collect reduce count min max findFirst findAny anyMatch allMatch noneMatch sum average</code></td></tr></table></div>
<div data-widget="quiz" data-id="jm17b"></div>
${predict('m17-lazy', code`
import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        Optional<Integer> r = Stream.of(1, 2, 3, 4, 5)
            .filter(x -> { System.out.print("f" + x + " "); return x % 2 == 0; })
            .map(x -> { System.out.print("m" + x + " "); return x * 10; })
            .findFirst();
        System.out.println("-> " + r.get());
        List<Integer> sorted = Stream.of(3, 1, 2)
            .peek(x -> System.out.print("p" + x + " "))
            .sorted()
            .peek(x -> System.out.print("q" + x + " "))
            .limit(2).toList();
        System.out.println("-> " + sorted);
        Stream<Integer> s = Stream.of(1);
        s.count();
        try { s.count(); } catch (IllegalStateException e) { System.out.println("already used"); }
    }
}`, '<p>Elements travel <b>one at a time</b> through the whole pipeline, not stage by stage. <code>findFirst</code> stops everything at the first hit, so 3, 4 and 5 are never touched. <code>sorted</code> is the exception: it must see everything before it can pass anything on. A stream can be used only once.</p>')}
${run('m17-ops', code`
import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        System.out.println(IntStream.rangeClosed(1, 5).map(x -> x * x).boxed().toList());
        System.out.println(Stream.of(List.of(1, 2), List.of(3), List.<Integer>of()).flatMap(List::stream).toList());
        System.out.println(Stream.of("b", "a", "b", "c").distinct().sorted(Comparator.reverseOrder()).collect(Collectors.joining(", ", "[", "]")));
        System.out.println(Stream.iterate(1, x -> x * 2).limit(8).toList() + " " + Stream.iterate(1, x -> x < 50, x -> x * 3).toList());
        System.out.println(Stream.of(1, 2, 3, 4).reduce(0, Integer::sum) + " " + Stream.of(5, 9, 2).reduce(Integer::max).get());
        System.out.println(IntStream.of(4, 8, 6).summaryStatistics());
        System.out.println(Stream.of(1, 2, 5, 1).takeWhile(x -> x < 3).toList() + " " + Stream.<Integer>empty().allMatch(x -> x > 100));
        System.out.println("hello".chars().filter(ch -> ch == 'l').count() + " " + "abc".chars().mapToObj(ch -> (char) ch).toList());
    }
}`, { note: '<p><code>allMatch</code> on an empty stream is true: no element breaks the rule. <code>"abc".chars()</code> gives an IntStream of codes, hence the cast back to char.</p>' })}`
      },
      {
        id: 'collect', title: 'Collectors',
        html: `${run('m17-collect', code`
import java.util.*;
import java.util.stream.*;
import static java.util.stream.Collectors.*;

public class Main {
    record Emp(String name, String dept, int salary) { }
    public static void main(String[] args) {
        List<Emp> l = List.of(new Emp("Rafi", "IT", 900), new Emp("Mitu", "HR", 700), new Emp("Abir", "IT", 1200), new Emp("Tania", "HR", 650), new Emp("Nila", "Ops", 800));
        Map<String, List<String>> names = l.stream().collect(groupingBy(Emp::dept, TreeMap::new, mapping(Emp::name, toList())));
        Map<String, Long> count = l.stream().collect(groupingBy(Emp::dept, TreeMap::new, counting()));
        Map<String, Double> avg = l.stream().collect(groupingBy(Emp::dept, TreeMap::new, averagingInt(Emp::salary)));
        System.out.println(names + "\n" + count + "\n" + avg);
        Map<String, String> best = l.stream().collect(groupingBy(Emp::dept, TreeMap::new,
            collectingAndThen(maxBy(Comparator.comparingInt(Emp::salary)), o -> o.get().name())));
        System.out.println(best);
        System.out.println(l.stream().collect(partitioningBy(e -> e.salary() >= 800, mapping(Emp::name, joining("/")))));
        System.out.println(new TreeMap<>(l.stream().collect(toMap(Emp::name, Emp::salary))));
        try { l.stream().collect(toMap(Emp::dept, Emp::name)); }
        catch (IllegalStateException e) { System.out.println("toMap: duplicate key"); }
        Map<String, Integer> total = l.stream().collect(toMap(Emp::dept, Emp::salary, Integer::sum, TreeMap::new));
        System.out.println(total);
    }
}`, { note: '<p>Read <code>groupingBy(key, mapFactory, downstream)</code> as “one bucket per key, and collect each bucket with this”. <code>toMap</code> throws on duplicate keys unless you give it a merge function, and it does not accept null values. <code>partitioningBy</code> always has both keys, true and false.</p>' })}
${trap('A strange compile error inside println', `<p><code>System.out.println(stream.collect(groupingBy(f, TreeMap::new, counting())))</code> does not compile: “inference variable R has incompatible bounds”. <code>println</code> has many versions (String, char[], Object…), and the compiler cannot settle on one while also working out the type of <code>TreeMap::new</code>. Store the result in a variable with a declared type first. That is easier to read anyway.</p>`)}`
      },
      {
        id: 'when', title: 'When not to use them',
        html: `<ul><li><b>Simple loops</b> with an index, several results at once, or early <code>break</code> are often clearer as loops.</li>
<li><b>Side effects</b> such as <code>forEach(list::add)</code>: use <code>toList()</code> or <code>collect</code>.</li>
<li><b>Boxing:</b> use IntStream, LongStream and DoubleStream for numbers.</li>
<li><b>Checked exceptions</b> do not fit into lambdas.</li>
<li><b>peek</b> is for debugging. It may be skipped when the result does not need it.</li></ul>
<h3>Parallel streams</h3>
<p><code>list.parallelStream()</code> splits the work over the common fork/join pool (about one thread per core), which the <b>whole program shares</b>. It helps only with much CPU work per element or very many elements, a source that splits well (arrays, ArrayList, ranges; not LinkedList or <code>iterate</code>), and independent, side-effect-free operations. It hurts for small data and for waiting on the network or disk. Always measure.</p>
${run('m17-par', code`
import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        long a = LongStream.rangeClosed(1, 1_000_000).sum();
        long b = LongStream.rangeClosed(1, 1_000_000).parallel().sum();
        System.out.println(a + " " + (a == b));
        System.out.println(IntStream.range(0, 1000).parallel().boxed().collect(Collectors.toList()).size());   // correct: collect is safe
        int seq = Stream.of(1, 2, 3, 4).reduce(10, Integer::sum);
        System.out.println(seq + " (a parallel run could give up to " + (10 * 4 + 10) + ")");
        System.out.println(IntStream.rangeClosed(1, 8).parallel().boxed().map(String::valueOf).collect(Collectors.joining()));
    }
}`, { note: '<p>The first value of <code>reduce</code> must be neutral (0 for sum, 1 for product): in parallel it is used once per part. The function must be associative. <code>collect</code> and <code>toList</code> keep the order even in parallel; <code>forEach</code> does not (<code>forEachOrdered</code> does).</p>' })}`
      },
      {
        id: 'drills', title: '🎯 Drills: predict the output', html: `<p>Write the output on paper first. Then open the answer.</p>
${predict('m17-d1', code`
import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> l = new ArrayList<>(List.of(1, 2, 3));
        System.out.println(l.stream().peek(x -> System.out.print("p" + x + " ")).count());
        System.out.println(l.stream().filter(x -> x > 0).peek(x -> System.out.print("p" + x + " ")).count());
        Stream<Integer> s = l.stream();
        l.add(4);
        System.out.println(s.map(x -> x * 2).toList());
    }
}`, '<p>In the first line the size is known without looking at the elements, so since Java 9 the pipeline is skipped, and <code>peek</code> with it. A filter makes the size unknown, so everything runs. A stream looks at its source only when the terminal operation starts, so it sees the 4.</p>')}
${predict('m17-d2', code`
import java.util.*;
import java.util.function.*;

public class Main {
    static String name(String s) { System.out.print("<" + s + "> "); return s; }
    public static void main(String[] args) {
        String s = "abc";
        Supplier<Integer> now = s::length;
        s = "changed!";
        System.out.println(now.get());
        Supplier<Integer> once = name("xy")::length;
        Supplier<Integer> each = () -> name("xy").length();
        System.out.println(once.get() + once.get());
        System.out.println(each.get() + each.get());
    }
}`, '<p>In <code>expression::method</code> the expression is evaluated <b>once</b>, when the reference is created. In a lambda the body runs at every call. That is also why <code>s::length</code> compiles although s changes later; <code>() -&gt; s.length()</code> would not.</p>')}
${predict('m17-d3', code`
import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        System.out.println(Stream.of(5, 3, 1, 4).limit(2).sorted().toList() + " " + Stream.of(5, 3, 1, 4).sorted().limit(2).toList());
        System.out.println(Stream.of("a,b", "c").map(x -> x.split(",")).count() + " " + Stream.of("a,b", "c").flatMap(x -> Arrays.stream(x.split(","))).count());
        System.out.println(IntStream.range(0, 0).max().isPresent() + " " + IntStream.range(0, 0).sum() + " " + IntStream.empty().average());
        try { Stream.of(1, 2).toList().add(3); } catch (UnsupportedOperationException e) { System.out.println("toList is read-only"); }
        List<Integer> c = Stream.of(1, 2).collect(Collectors.toList());
        c.add(3);
        System.out.println(c);
    }
}`, '<p>The order of operations matters. The sum of nothing is 0, but there is no maximum or average of nothing, hence the Optional. <code>collect(toList())</code> gives an ArrayList today, though the documentation does not promise it; ask for <code>toCollection(ArrayList::new)</code> if you need to change the list.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('What is a functional interface? Is @FunctionalInterface required?', `<p>An interface with exactly one abstract method; it can have default and static methods. The annotation is optional and makes the compiler check it. Comparator qualifies although it also declares <code>equals</code>, because that is a method of Object.</p>`)}
${iq('Lambda vs anonymous class?', `<p>A lambda implements only functional interfaces, has no own <code>this</code> and no fields, and compiles to <code>invokedynamic</code>. An anonymous class creates a real class, can have state and several methods, and can extend a class.</p>`)}
${iq('Intermediate vs terminal operations? What does lazy mean?', `<p>Intermediate ones return a stream and only describe work. The terminal one starts it and produces the result. Lazy means elements are pulled one by one, so <code>findFirst</code> or <code>limit</code> can stop early, even on an infinite stream.</p>`)}
${iq('map vs flatMap?', `<p><code>map</code>: one input, one output. <code>flatMap</code>: one input, a stream of outputs, all joined into one. With <code>map</code> you would get a Stream&lt;List&lt;T&gt;&gt;; <code>flatMap</code> gives a Stream&lt;T&gt;.</p>`)}
${iq('Collection vs Stream?', `<p>A collection stores data and can be read many times. A stream computes over data, is lazy, can be infinite, is used once, and does not change its source.</p>`)}
${iq('findFirst vs findAny? count vs size?', `<p><code>findFirst</code> respects the order; <code>findAny</code> may return any match and can be faster in parallel. <code>list.size()</code> is a field; <code>stream().count()</code> may have to run the pipeline (since Java 9 it can skip <code>map</code> and <code>peek</code> steps when the size is known).</p>`)}
${iq('Why was Optional introduced? How is it misused?', `<p>To make a missing result visible in the return type. Misuse: calling <code>get()</code> blindly, using it for fields or parameters, wrapping collections, and <code>orElse</code> with an expensive call.</p>`)}
${iq('When should you use a parallel stream?', `<p>Large, CPU-heavy, independent work over a source that splits well, and only after measuring. Not for I/O, because it blocks the shared common pool, and not inside a web server without thought.</p>`)}
${iq('Second-highest salary, or the first repeated character, with streams?', `<p><code>emps.stream().map(Emp::salary).distinct().sorted(Comparator.reverseOrder()).skip(1).findFirst()</code>. And for the character, <code>Set&lt;Character&gt; seen = new HashSet&lt;&gt;(); s.chars().mapToObj(c -&gt; (char) c).filter(c -&gt; !seen.add(c)).findFirst()</code>. Mention that the second has a side effect and would be wrong in parallel.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m17-p-set', 'Ten stream one-liners interviewers ask', `<p>Write each as one pipeline: evens squared, word frequencies, second highest, first non-repeating character, longest word, flatten and deduplicate, primes up to n, sum of digits, group anagrams, comma-joined names.</p>`, code`
import java.util.*;
import java.util.function.Function;
import java.util.stream.*;
import static java.util.stream.Collectors.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> n = List.of(5, 2, 8, 8, 3, 6);
        List<String> w = List.of("tea", "code", "ate", "java", "tea", "banana");
        System.out.println("1  " + n.stream().filter(x -> x % 2 == 0).map(x -> x * x).toList());
        System.out.println("2  " + w.stream().collect(groupingBy(Function.identity(), TreeMap::new, counting())));
        System.out.println("3  " + n.stream().distinct().sorted(Comparator.reverseOrder()).skip(1).findFirst().orElseThrow());
        System.out.println("4  " + "swiss".chars().mapToObj(x -> (char) x)
            .collect(groupingBy(x -> x, LinkedHashMap::new, counting())).entrySet().stream()
            .filter(e -> e.getValue() == 1).map(Map.Entry::getKey).findFirst().orElse(null));
        System.out.println("5  " + w.stream().max(Comparator.comparingInt(String::length)).get());
        System.out.println("6  " + Stream.of(n, List.of(1, 2)).flatMap(List::stream).distinct().sorted().toList());
        System.out.println("7  " + IntStream.rangeClosed(2, 30).filter(p -> IntStream.rangeClosed(2, (int) Math.sqrt(p)).noneMatch(d -> p % d == 0)).boxed().toList());
        System.out.println("8  " + "90210".chars().map(Character::getNumericValue).sum());
        System.out.println("9  " + w.stream().distinct().collect(groupingBy(
            s -> s.chars().sorted().mapToObj(x -> "" + (char) x).collect(joining()), LinkedHashMap::new, toList())).values());
        System.out.println("10 " + w.stream().distinct().sorted().collect(joining(", ")));
    }
}`, { num: 'P1', sub: 'the standard set', level: 'medium', explain: '<p>Number 4 needs a <code>LinkedHashMap</code>, so that “first” means first in the text; a plain groupingBy gives a HashMap with no order. In 7, <code>noneMatch</code> stops at the first divisor.</p>' })}
${prob('m17-p-pipeline', 'Write a tiny lazy stream', `<p>Write <code>Lazy&lt;T&gt;</code> with <code>filter</code>, <code>map</code>, <code>limit</code> and <code>toList</code>, built on Iterator, so that an infinite source works.</p>`, code`
import java.util.*;
import java.util.function.*;

class Lazy<T> {
    private final Iterator<T> src;
    Lazy(Iterator<T> src) { this.src = src; }
    static <T> Lazy<T> iterate(T seed, UnaryOperator<T> f) {
        return new Lazy<>(new Iterator<>() {
            T next = seed;
            public boolean hasNext() { return true; }
            public T next() { T r = next; next = f.apply(next); return r; }
        });
    }
    <R> Lazy<R> map(Function<? super T, ? extends R> f) {
        return new Lazy<>(new Iterator<>() {
            public boolean hasNext() { return src.hasNext(); }
            public R next() { return f.apply(src.next()); }
        });
    }
    Lazy<T> filter(Predicate<? super T> p) {
        return new Lazy<>(new Iterator<>() {
            T ready; boolean has;
            public boolean hasNext() {                       // look ahead for the next match
                while (!has && src.hasNext()) { ready = src.next(); has = p.test(ready); }
                return has;
            }
            public T next() { if (!hasNext()) throw new NoSuchElementException(); has = false; return ready; }
        });
    }
    Lazy<T> limit(int n) {
        return new Lazy<>(new Iterator<>() {
            int left = n;
            public boolean hasNext() { return left > 0 && src.hasNext(); }    // check left first!
            public T next() { left--; return src.next(); }
        });
    }
    List<T> toList() { List<T> out = new ArrayList<>(); while (src.hasNext()) out.add(src.next()); return out; }
}
public class Main {
    public static void main(String[] args) {
        int[] calls = {0};
        System.out.println(Lazy.iterate(1, x -> x + 1).filter(x -> { calls[0]++; return x % 3 == 0; }).map(x -> "n" + x).limit(4).toList());
        System.out.println("filter ran " + calls[0] + " times on an infinite source");
    }
}`, { num: 'P2', sub: 'how laziness really works', level: 'advanced', explain: '<p>Each step wraps the one before and does nothing until it is asked for an element. The terminal operation pulls, and the pull travels back to the source. In <code>limit</code>, asking the source first would search forever for a fifth element.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Name the shape of Predicate, Function, Consumer, Supplier and the operators.</li>
<li>Write each kind of method reference.</li>
<li>Explain why captured locals must be effectively final.</li>
<li>Predict the order of prints in a pipeline with <code>findFirst</code>, and with <code>sorted</code>.</li>
<li>Use groupingBy with a downstream collector, and toMap with a merge function.</li>
<li>Explain <code>orElse</code> vs <code>orElseGet</code>.</li>
<li>Say when a parallel stream is wrong, and why.</li>
<li>Write all ten pipelines of P1 from memory.</li></ul>
${J.doneButton('jm-17')}`
      }
    ]
  });
})();

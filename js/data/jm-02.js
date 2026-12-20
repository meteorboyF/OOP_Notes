// Java Mastery · Module 2: Variables, data types and operators.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm2a = { q: '<p>Which line does <b>not</b> compile?</p>', opts: ['<code>byte b = 100;</code>', '<code>byte b = 10; b += 300;</code>', '<code>byte b = 10; b = b + 1;</code>', '<code>char c = \'A\' + 2;</code>'], ans: 2, why: '<p><code>b + 1</code> is an <b>int</b> (byte is promoted), and an int cannot go into a byte without a cast. <code>+=</code> hides a cast, so <code>b += 300</code> compiles (and silently wraps). <code>100</code> and <code>\'A\' + 2</code> are constants that fit, so the compiler narrows them for you.</p>' };
  Qz.jm2b = { q: '<p>What is <code>(int) 3.99</code> and <code>(int) -3.99</code>?</p>', opts: ['4 and -4', '3 and -3', '3 and -4', '4 and -3'], ans: 1, why: '<p>Casting a floating value to an integer type <b>truncates toward zero</b>; it never rounds. For rounding use <code>Math.round</code> (half up: <code>Math.round(-3.5)</code> is -3), for “down” use <code>Math.floor</code>.</p>' };
  Qz.jm2c = { q: '<p><code>Integer a = 127, b = 127, x = 128, y = 128;</code><br>What are <code>a == b</code> and <code>x == y</code>?</p>', opts: ['true, true', 'false, false', 'true, false', 'Compile error'], ans: 2, why: '<p>Autoboxing calls <code>Integer.valueOf</code>, which returns <b>cached</b> objects for -128..127. 127 gives the same object twice; 128 creates two different objects, and <code>==</code> compares references. Always compare wrappers with <code>equals</code> (or unbox first).</p>' };
  Qz.jm2d = { q: '<p>What does <code>1 + 2 + "3" + 4 + 5</code> evaluate to?</p>', opts: ['"15"', '"3345"', '"12345"', '"339"'], ans: 1, why: '<p><code>+</code> is left-associative. 1 + 2 = 3 (ints). 3 + "3" = "33" (String from now on). "33" + 4 = "334", + 5 = "3345". To add 4 + 5 first, use brackets: <code>"3" + (4 + 5)</code>.</p>' };

  page('jm-02', {
    title: 'Module 2 · Variables, data types and operators',
    intro: `<p>This is where most “predict the output” questions come from: integer division, silent overflow, sneaky casts, char arithmetic, the Integer cache, unboxing a null. Each one has a precise rule. Learn the rules and these questions become easy.</p>
${note('By the end you can explain', `<ul><li>every primitive’s size, range and default, and why the ranges are what they are (two’s complement, IEEE-754)</li><li>exactly when Java converts types for you, when you must cast, and what a cast does to the bits</li><li>why <code>10 / 3</code> is 3, why <code>Integer.MAX_VALUE + 1</code> is negative, why <code>0.1 + 0.2 != 0.3</code></li><li>autoboxing, the wrapper caches, and the three ways boxing throws NullPointerException</li><li>every operator, short-circuiting, shifts, and the precedence traps</li></ul>`)}`,
    sections: [
      {
        id: 'variables', title: 'Variables: kinds, defaults and definite assignment',
        html: `<p>A variable is a named, <b>typed</b> storage location. Java is statically typed: the type is fixed at compile time, and the compiler rejects anything that does not fit.</p>
<div class="table-wrap"><table><tr><th>Kind</th><th>Declared</th><th>Lives</th><th>Default value?</th></tr>
<tr><td>Local variable</td><td>inside a method or block</td><td>the method’s stack frame</td><td><b>No.</b> Must be assigned before it is read</td></tr>
<tr><td>Parameter</td><td>in the method header</td><td>stack frame</td><td>always given by the caller</td></tr>
<tr><td>Instance field</td><td>in the class, no <code>static</code></td><td>inside each object, on the heap</td><td>Yes: 0, 0.0, false, '\\u0000', null</td></tr>
<tr><td>Static field</td><td>in the class, <code>static</code></td><td>once per class (heap, with the class data)</td><td>Yes, same defaults</td></tr></table></div>
${predict('m2-local-unassigned', code`
public class Main {
    static int counter;          // field: defaults to 0
    public static void main(String[] args) {
        int x;                   // local: no default
        if (args.length > 5) x = 1;
        System.out.println(counter);
        System.out.println(x);
    }
}`, '<p>The compiler does <b>definite assignment</b> analysis. <code>x</code> is only assigned when the <code>if</code> is true, so on some path it is read unassigned: compile error. Fields are different; they always start at their default value, which is why <code>counter</code> alone would be fine. Fix: <code>int x = 0;</code> or add an <code>else</code>.</p>', { ce: true })}
${tip('Definite assignment works with final too', `<p>A <code>final</code> local can be declared first and assigned exactly once later, on every path:</p>${c(`final String level;
if (score >= 80) level = "high";
else level = "normal";      // assigned once on each path: OK`)}<p>Assigning it twice, or on no path, is a compile error. This is how you keep variables effectively immutable without awkward ternaries.</p>`)}
<h3><code>var</code>: local type inference (Java 10)</h3>
${c(`var count = 10;                    // int
var price = 9.99;                  // double
var name = "Java";                 // String
var list = new ArrayList<String>(); // ArrayList<String>
for (var s : list) { }             // in for-each and for loops too`)}
<ul><li>The type is still <b>static</b>: decided at compile time from the initializer and fixed forever. <code>var x = 10; x = "hi";</code> does not compile. This is not JavaScript’s <code>var</code>.</li>
<li>Only for <b>local variables with an initializer</b>. Not for fields, parameters or return types.</li>
<li>Not allowed: <code>var x;</code> (nothing to infer from), <code>var n = null;</code>, <code>var arr = {1, 2};</code>, <code>var a = 1, b = 2;</code>, <code>var f = () -> 1;</code> (a lambda needs a target type).</li>
<li>Trap: <code>var list = new ArrayList&lt;&gt;();</code> infers <code>ArrayList&lt;Object&gt;</code>, because the diamond has nothing to infer from.</li>
<li>Trap: <code>var b = (byte) 1; var s = b + b;</code> makes <code>s</code> an <b>int</b> (promotion still applies).</li></ul>`
      },
      {
        id: 'primitives', title: 'The 8 primitive types',
        html: `<div class="table-wrap"><table><tr><th>Type</th><th>Size</th><th>Range</th><th>Default</th><th>Wrapper</th></tr>
<tr><td><code>byte</code></td><td>8 bits</td><td>-128 to 127</td><td>0</td><td>Byte</td></tr>
<tr><td><code>short</code></td><td>16 bits</td><td>-32,768 to 32,767</td><td>0</td><td>Short</td></tr>
<tr><td><code>int</code></td><td>32 bits</td><td>-2,147,483,648 to 2,147,483,647 (about ±2.1 billion)</td><td>0</td><td>Integer</td></tr>
<tr><td><code>long</code></td><td>64 bits</td><td>about ±9.22 × 10<sup>18</sup></td><td>0L</td><td>Long</td></tr>
<tr><td><code>float</code></td><td>32 bits</td><td>about ±3.4 × 10<sup>38</sup>, ~7 significant digits</td><td>0.0f</td><td>Float</td></tr>
<tr><td><code>double</code></td><td>64 bits</td><td>about ±1.8 × 10<sup>308</sup>, ~15–16 significant digits</td><td>0.0d</td><td>Double</td></tr>
<tr><td><code>char</code></td><td>16 bits</td><td>'\\u0000' to '\\uffff' (0 to 65,535), <b>unsigned</b></td><td>'\\u0000'</td><td>Character</td></tr>
<tr><td><code>boolean</code></td><td>not specified</td><td><code>true</code> / <code>false</code> only</td><td>false</td><td>Boolean</td></tr></table></div>
<ul><li>Sizes are the <b>same on every platform</b> (unlike C, where <code>int</code> can be 16 or 32 bits). That is part of portability.</li>
<li><code>char</code> is the only unsigned type. It holds one UTF-16 <b>code unit</b>, not necessarily one character: emoji like 😀 need two chars (a surrogate pair). <code>"😀".length()</code> is 2.</li>
<li>The size of <code>boolean</code> is not defined by the JVM spec. In practice a boolean field takes 1 byte, and a <code>boolean[]</code> uses 1 byte per element.</li>
<li>Non-primitive (reference) types are everything else: classes, interfaces, arrays, enums, records. A reference variable holds an <b>address of an object</b> (or <code>null</code>); its default is <code>null</code>.</li></ul>
${run('m2-ranges', code`
public class Main {
    public static void main(String[] args) {
        System.out.println("byte  " + Byte.MIN_VALUE + " .. " + Byte.MAX_VALUE);
        System.out.println("short " + Short.MIN_VALUE + " .. " + Short.MAX_VALUE);
        System.out.println("int   " + Integer.MIN_VALUE + " .. " + Integer.MAX_VALUE);
        System.out.println("long  " + Long.MIN_VALUE + " .. " + Long.MAX_VALUE);
        System.out.println("char  " + (int) Character.MIN_VALUE + " .. " + (int) Character.MAX_VALUE);
        System.out.println("float max  " + Float.MAX_VALUE);
        System.out.println("double max " + Double.MAX_VALUE);
        System.out.println("Double.MIN_VALUE = " + Double.MIN_VALUE);
    }
}`, { note: '<p>Trap: <code>Double.MIN_VALUE</code> is the <b>smallest positive</b> double (about 4.9 × 10<sup>-324</sup>), not the most negative one. The most negative double is <code>-Double.MAX_VALUE</code>. For integers, <code>MIN_VALUE</code> really is the most negative.</p>' })}`
      },
      {
        id: 'literals', title: 'Literals: how you write values',
        html: `<div class="table-wrap"><table><tr><th>Literal</th><th>Type</th><th>Notes</th></tr>
<tr><td><code>42</code></td><td>int</td><td>Every whole-number literal is an <b>int</b> unless it ends in <code>L</code></td></tr>
<tr><td><code>42L</code></td><td>long</td><td>Use capital <code>L</code>; <code>42l</code> looks like 421</td></tr>
<tr><td><code>0x2A</code>, <code>0b101010</code>, <code>052</code></td><td>int</td><td>Hex, binary (Java 7), <b>octal: a leading 0</b>. All equal 42</td></tr>
<tr><td><code>1_000_000</code></td><td>int</td><td>Underscores between digits only: not at the start/end, not next to <code>.</code>, <code>L</code>, <code>0x</code></td></tr>
<tr><td><code>3.14</code>, <code>1e3</code>, <code>.5</code></td><td>double</td><td>Every decimal literal is a <b>double</b> unless it ends in <code>f</code></td></tr>
<tr><td><code>3.14f</code></td><td>float</td><td><code>float f = 3.14;</code> does not compile (double → float is narrowing)</td></tr>
<tr><td><code>'A'</code>, <code>'\\u0041'</code>, <code>'\\n'</code></td><td>char</td><td>Single quotes. <code>'AB'</code> and <code>''</code> are errors</td></tr>
<tr><td><code>"A"</code></td><td>String</td><td>Double quotes: a String object, not a char</td></tr>
<tr><td><code>true</code>, <code>false</code>, <code>null</code></td><td>boolean / null type</td><td>Not 1 and 0, and never convertible to numbers</td></tr></table></div>
<p>Escape sequences: <code>\\n</code> newline, <code>\\t</code> tab, <code>\\\\</code> backslash, <code>\\'</code>, <code>\\"</code>, <code>\\r</code>, <code>\\b</code>, <code>\\f</code>, <code>\\0</code> (octal), <code>\\s</code> (space, Java 15), <code>\\uXXXX</code> (handled before compilation: Module 1).</p>
${predict('m2-literals', code`
public class Main {
    public static void main(String[] args) {
        int a = 010;
        int b = 0x10;
        int c = 0b10;
        long big = 3_000_000_000L;
        System.out.println(a + " " + b + " " + c);
        System.out.println(big);
        System.out.println('A' + 1);
        System.out.println((char) ('A' + 1));
        System.out.println("A" + 1);
    }
}`, '<p><code>010</code> is <b>octal</b> (8), a real bug source when people pad numbers with zeros. <code>0x10</code> is 16, <code>0b10</code> is 2. Without the <code>L</code>, <code>3_000_000_000</code> does not compile: it is too big for an int. <code>\'A\' + 1</code> is char + int = <b>int</b> 66; cast back to char to get B. <code>"A" + 1</code> is String concatenation.</p>')}
${trap('<code>09</code> does not compile', `<p>A leading zero means octal, and 9 is not an octal digit, so <code>int month = 09;</code> is a compile error (“integer number too large” or similar). <code>08</code> fails too.</p>`)}`
      },
      {
        id: 'internals', title: 'Internals: two’s complement and IEEE-754',
        html: `<h3>Integers are two’s complement</h3>
<p>The top bit has a <b>negative</b> weight. For a byte: bit weights are -128, 64, 32, 16, 8, 4, 2, 1. So <code>1000 0000</code> = -128 and <code>0111 1111</code> = 127. That is why every signed range has one more negative value than positive.</p>
<ul><li>To negate: flip all bits, add 1. So <code>~x == -x - 1</code> always.</li>
<li>-1 is all ones: <code>1111 1111</code>.</li>
<li>Adding past the maximum just carries into the sign bit: 127 + 1 = <code>1000 0000</code> = -128. Nothing checks this: <b>integer overflow is silent</b> in Java.</li></ul>
${run('m2-bits', code`
public class Main {
    public static void main(String[] args) {
        System.out.println(Integer.toBinaryString(5));
        System.out.println(Integer.toBinaryString(-5));
        System.out.println(~5);
        System.out.println(Integer.MAX_VALUE + 1);
        System.out.println(Integer.MIN_VALUE == -Integer.MIN_VALUE);
        System.out.println(Math.abs(Integer.MIN_VALUE));
        System.out.println((byte) 200);
        System.out.println((byte) 128 + " " + (byte) 255 + " " + (byte) 256);
    }
}`, { note: '<p><code>-Integer.MIN_VALUE</code> overflows back to itself, so <code>Math.abs(Integer.MIN_VALUE)</code> is <b>negative</b>. This breaks code like <code>Math.abs(hash) % n</code> (used for bucket indexes), which can produce a negative index. Use <code>Math.floorMod(hash, n)</code> or <code>(hash &amp; 0x7fffffff) % n</code>. Casting to <code>byte</code> keeps only the low 8 bits: 200 is <code>1100 1000</code>, which as a signed byte is -56.</p>' })}
<h3>Floating point is IEEE-754 binary</h3>
<p>A double stores a sign, an exponent and a 52-bit fraction, in <b>base 2</b>. Numbers like 0.5 and 0.25 are exact; 0.1 is not (it repeats forever in binary, like 1/3 in decimal), so it is stored as the nearest representable value.</p>
${run('m2-float', code`
public class Main {
    public static void main(String[] args) {
        System.out.println(0.1 + 0.2);
        System.out.println(0.1 + 0.2 == 0.3);
        System.out.println(Math.abs((0.1 + 0.2) - 0.3) < 1e-9);
        System.out.println(1.0 / 0);
        System.out.println(-1.0 / 0);
        System.out.println(0.0 / 0);
        double nan = Double.NaN;
        System.out.println(nan == nan);
        System.out.println(Double.isNaN(nan));
        System.out.println(0.0 == -0.0);
        System.out.println(Double.valueOf(0.0).equals(-0.0));
        System.out.println(16777217f);
        System.out.println(100 * 1.1);
    }
}`, { note: '<ul><li>Compare doubles with a tolerance (epsilon), never with <code>==</code>.</li><li>Floating division by zero does <b>not</b> throw: it gives <code>Infinity</code>, <code>-Infinity</code> or <code>NaN</code> (“not a number”). Only <b>integer</b> division by zero throws ArithmeticException.</li><li><code>NaN</code> is not equal to anything, including itself. Use <code>Double.isNaN</code>. (<code>Double.equals</code> treats NaN as equal to NaN and 0.0 as different from -0.0, the opposite of <code>==</code>, so that doubles work as map keys.)</li><li>A float has only 24 bits of precision, so above 16,777,216 it cannot represent every integer: 16777217f rounds to 16777216.</li></ul>' })}
${tip('Money: use BigDecimal (built from a String) or long cents', `${run('m2-bigdecimal', code`
import java.math.BigDecimal;
import java.math.RoundingMode;

public class Main {
    public static void main(String[] args) {
        System.out.println(new BigDecimal(0.1));
        System.out.println(new BigDecimal("0.1"));
        BigDecimal price = new BigDecimal("19.99");
        BigDecimal total = price.multiply(new BigDecimal("3"));
        System.out.println(total);
        System.out.println(new BigDecimal("10").divide(new BigDecimal("3"), 2, RoundingMode.HALF_UP));
        System.out.println(new BigDecimal("2.0").equals(new BigDecimal("2.00")));
        System.out.println(new BigDecimal("2.0").compareTo(new BigDecimal("2.00")) == 0);
    }
}`)}<p><code>new BigDecimal(0.1)</code> faithfully copies the double’s inexact value; build from a String (or <code>BigDecimal.valueOf(0.1)</code>). <code>divide</code> without a scale throws for repeating results like 10/3. <code>equals</code> also compares the scale (2.0 vs 2.00), so compare values with <code>compareTo</code>.</p>`)}`
      },
      {
        id: 'conversion', title: 'Type conversion: widening, narrowing and casting',
        html: `<h3>Widening (automatic, safe)</h3>
${c(`byte → short → int → long → float → double
              char ↗`)}
<p>Any conversion to the right happens automatically. <code>char</code> widens to <code>int</code> and beyond, but <code>byte</code>/<code>short</code> ↔ <code>char</code> always needs a cast (char is unsigned, byte and short are signed, so neither fits the other).</p>
${trap('Widening can still lose precision', `<p><code>long → float</code>, <code>long → double</code> and <code>int → float</code> are “widening” (the range fits) but can drop low digits, because float has 24 bits of precision and double 53.</p>${run('m2-widen-loss', code`
public class Main {
    public static void main(String[] args) {
        int big = 123_456_789;
        float f = big;                  // allowed without a cast
        System.out.println(f);
        System.out.println((int) f);
        long l = 9_007_199_254_740_993L;   // 2^53 + 1
        double d = l;                       // also allowed without a cast
        System.out.println(l + " -> " + (long) d);
    }
}`)}`)}
<h3>Narrowing (needs an explicit cast)</h3>
${run('m2-narrow', code`
public class Main {
    public static void main(String[] args) {
        double d = 9.99;
        int i = (int) d;              // truncates toward zero
        System.out.println(i + " " + (int) -9.99);
        System.out.println((int) 3e10);        // too big for int
        System.out.println((int) Double.NaN);
        System.out.println((long) 3e10);
        int big = 300;
        byte b = (byte) big;          // keeps the low 8 bits
        System.out.println(b);
        System.out.println((char) 65 + "" + (char) 97);
        System.out.println((int) 'z');
        short s = (short) 40000;
        System.out.println(s);
    }
}`, { note: '<p>Two different rules, and interviewers love the difference:</p><ul><li><b>floating → integer</b> truncates toward zero and <b>saturates</b>: too big gives MAX_VALUE, too small gives MIN_VALUE, NaN gives 0.</li><li><b>integer → smaller integer</b> just keeps the low bits, so it <b>wraps</b>: 300 → 44 as a byte, 40000 → -25536 as a short.</li></ul>' })}
<div data-widget="quiz" data-id="jm2b"></div>
<h3>The three places Java narrows for you</h3>
${run('m2-implicit-narrow', code`
public class Main {
    public static void main(String[] args) {
        byte a = 10;                 // 1. a constant that fits: OK
        final int K = 20;
        byte b = K;                  //    a final constant counts too
        char ch = 'A' + 2;           //    constant expression: 'C'

        byte c = 10;
        c += 300;                    // 2. compound assignment hides a cast: (byte)(c + 300)
        c++;                         // 3. ++ and -- also keep the type
        System.out.println(a + " " + b + " " + ch + " " + c);
    }
}`, { note: '<p>Line by line: <code>c + 300</code> = 310, cast to byte = 54, then <code>c++</code> makes 55. The same lines with a non-final variable (<code>int k = 20; byte b = k;</code>) or a plain assignment (<code>c = c + 1;</code>) do <b>not</b> compile. <code>x += y</code> really means <code>x = (type of x)(x + y)</code>, which is why it can silently overflow.</p>' })}
<div data-widget="quiz" data-id="jm2a"></div>
${trap('boolean converts to nothing', `<p>There is no cast between <code>boolean</code> and any number, in either direction: <code>(int) true</code>, <code>(boolean) 1</code> and <code>if (1)</code> are all compile errors. That is a trap-tracker question; the answer is “no, unlike C. Write <code>flag ? 1 : 0</code>, or <code>Boolean.compare(flag, false)</code>.”</p>`)}`
      },
      {
        id: 'promotion', title: 'Numeric promotion: what type an expression has',
        html: `<p>Before any arithmetic, Java promotes the operands (<b>binary numeric promotion</b>):</p>
<ol><li>If either operand is <code>double</code>, the other becomes double.</li>
<li>Otherwise if either is <code>float</code> → float.</li>
<li>Otherwise if either is <code>long</code> → long.</li>
<li>Otherwise <b>both become int</b>, even if both were byte, short or char.</li></ol>
${run('m2-promotion', code`
public class Main {
    public static void main(String[] args) {
        System.out.println(10 / 3);
        System.out.println(10 / 3.0);
        System.out.println(10 % 3 + " " + -10 % 3 + " " + 10 % -3);
        System.out.println(7.5 % 2);
        double avg = (1 + 2) / 2;
        System.out.println(avg);
        System.out.println((1 + 2) / 2.0);
        char x = 'a', y = 'b';
        System.out.println(x + y);
        System.out.println("" + x + y);
        System.out.println(x + y + "!");
        System.out.println('a' + 'b' + "c" + 'd' + 'e');
    }
}`, { note: '<ul><li><b>10 / 3 is 3</b> because both operands are int, so integer division drops the remainder. Assigning the result to a double later does not help; the division already happened (<code>avg</code> is 1.0). Make one operand a double <i>before</i> dividing.</li><li><code>%</code> takes the sign of the <b>left</b> operand, and works on doubles too.</li><li><code>x + y</code> with two chars is int arithmetic: 97 + 98 = 195. Once a String is involved, the rest concatenates left to right.</li></ul>' })}
<div data-widget="quiz" data-id="jm2d"></div>
<h3>The ternary operator promotes too</h3>
${predict('m2-ternary-promo', code`
public class Main {
    public static void main(String[] args) {
        System.out.println(true ? 1 : 2.0);
        char ch = 'X';
        int i = 0;
        System.out.println(true ? ch : 0);
        System.out.println(true ? ch : i);
        Object o = true ? Integer.valueOf(1) : Double.valueOf(2);
        System.out.println(o);
    }
}`, '<ul><li><code>1 : 2.0</code> has type double, so even the int branch prints as 1.0.</li><li><code>ch : 0</code>: 0 is a constant that fits in a char, so the type stays char and X prints.</li><li><code>ch : i</code>: <code>i</code> is a non-constant int, so the type is int and the char prints as its code, 88.</li><li>Even with wrapper objects, <code>Integer : Double</code> is unboxed and promoted to double: <code>o</code> is the Double 1.0, not the Integer 1. (A classic puzzler from <i>Java Puzzlers</i>.)</li></ul>')}`
      },
      {
        id: 'overflow', title: 'Overflow and underflow',
        html: `<p>Integer overflow wraps around silently: no exception, no warning. The result is simply the low 32 (or 64) bits of the true answer.</p>
${predict('m2-overflow', code`
public class Main {
    public static void main(String[] args) {
        long microsPerDay = 24 * 60 * 60 * 1000 * 1000;
        long fixed = 24L * 60 * 60 * 1000 * 1000;
        System.out.println(microsPerDay);
        System.out.println(fixed);
        int big = 2_000_000_000;
        System.out.println(big + big);
        System.out.println((long) big + big);
        System.out.println((long) (big + big));
        System.out.println(Integer.MIN_VALUE / -1);
    }
}`, '<ul><li><code>24 * 60 * 60 * 1000 * 1000</code> is computed entirely in <b>int</b> and overflows <i>before</i> being stored in the long. Making the first operand <code>24L</code> forces long arithmetic from the start.</li><li><code>(long) big + big</code> casts first, then adds in long: correct. <code>(long)(big + big)</code> adds in int (already overflowed), then widens the wrong answer.</li><li><code>MIN_VALUE / -1</code> would be +2147483648, which does not fit, so it wraps to MIN_VALUE. No exception.</li></ul>')}
${run('m2-exact', code`
public class Main {
    public static void main(String[] args) {
        try {
            int r = Math.addExact(Integer.MAX_VALUE, 1);
            System.out.println(r);
        } catch (ArithmeticException e) {
            System.out.println("caught: " + e.getMessage());
        }
        int lo = 2_000_000_000, hi = 2_100_000_000;
        System.out.println((lo + hi) / 2);
        System.out.println(lo + (hi - lo) / 2);
        System.out.println((lo + hi) >>> 1);
        System.out.println(Float.MIN_VALUE / 2);
    }
}`, { note: '<ul><li><code>Math.addExact</code>, <code>subtractExact</code>, <code>multiplyExact</code>, <code>incrementExact</code>, <code>toIntExact</code> throw instead of wrapping. Use them when overflow would be a bug (money, sizes, IDs).</li><li>The midpoint bug: <code>(lo + hi) / 2</code> overflows for big indexes. This bug sat in the JDK’s own binary search for nine years. Use <code>lo + (hi - lo) / 2</code> or <code>(lo + hi) &gt;&gt;&gt; 1</code>.</li><li><b>Underflow</b> is the floating-point version: a result too close to zero to represent becomes 0.0. (Some people also say “underflow” for an integer wrapping below MIN_VALUE.)</li></ul>' })}`
      },
      {
        id: 'wrappers', title: 'Wrapper classes, autoboxing and the caches',
        html: `<p>Each primitive has a wrapper class in <code>java.lang</code>: <code>Byte, Short, Integer, Long, Float, Double, Character, Boolean</code>. Wrappers are <b>immutable objects</b>, can be <code>null</code>, and are needed wherever an object is required: collections (<code>List&lt;Integer&gt;</code>), generics, <code>Object</code> parameters.</p>
<ul><li><b>Autoboxing</b>: primitive → wrapper, done by the compiler with <code>Integer.valueOf(x)</code>.</li>
<li><b>Unboxing</b>: wrapper → primitive, done with <code>x.intValue()</code>. Unboxing <code>null</code> throws <b>NullPointerException</b>.</li>
<li><code>Integer.parseInt("42")</code> returns an <code>int</code>; <code>Integer.valueOf("42")</code> returns an <code>Integer</code> (possibly cached). Both throw <code>NumberFormatException</code> for bad input.</li>
<li>The constructors <code>new Integer(5)</code> are deprecated for removal since Java 9/16. Use <code>valueOf</code>.</li></ul>
${predict('m2-cache', code`
public class Main {
    public static void main(String[] args) {
        Integer a = 127, b = 127;
        Integer c = 128, d = 128;
        System.out.println(a == b);
        System.out.println(c == d);
        System.out.println(c.equals(d));
        int e = 128;
        System.out.println(c == e);
        Long l = 127L;
        System.out.println(l.equals(127));
        System.out.println(l.equals(127L));
        System.out.println(new Long(5).equals(5L));
    }
}`, '<ul><li><code>Integer.valueOf</code> caches -128..127, so <code>a == b</code> compares the same object, while 128 creates two different objects. (The upper limit can be raised with <code>-XX:AutoBoxCacheMax</code>; the -128..127 range is guaranteed by the language spec.) Byte, Short, Long and Character (0..127) have caches too, and Boolean has only TRUE and FALSE. Float and Double have none.</li><li><code>c == e</code>: one side is a primitive, so <code>c</code> is <b>unboxed</b> and numbers are compared: true.</li><li><code>l.equals(127)</code>: 127 is boxed to an <b>Integer</b>, and <code>Long.equals</code> returns false for anything that is not a Long, even with the same value. A real bug source with <code>Map&lt;Long, …&gt;.get(5)</code>.</li><li><code>new Long(5)</code> still compiles (with a deprecation warning) and is always a fresh object.</li></ul>')}
<div data-widget="quiz" data-id="jm2c"></div>
${predict('m2-unbox-npe', code`
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> stock = new HashMap<>();
        stock.put("apple", 5);
        Integer pears = stock.get("pear");
        System.out.println(pears);
        boolean flag = true;
        Integer none = null;
        Integer safe = flag ? none : Integer.valueOf(0);
        System.out.println(safe);
        int count = flag ? none : 0;
        System.out.println(count);
    }
}`, '<p><code>stock.get("pear")</code> returns <code>null</code>, and storing it in an <code>Integer</code> is fine. Line 12 is also fine: both branches are Integer, so nothing is unboxed. In line 14 one branch is the primitive <code>0</code>, so the ternary’s type is <b>int</b> and <code>none</code> is unboxed: NullPointerException, with a “helpful NullPointerException” message (Java 14+) naming the call that failed. It says <code>&lt;local4&gt;</code> because this class was compiled without debug info; compile with <code>-g</code> (IDEs do) and it names the variable: <code>because "none" is null</code>. The three classic boxing NPEs: assigning a null wrapper to a primitive, a ternary mixing a wrapper with a primitive, and <code>int n = map.get(key)</code> for a missing key.</p>')}
${trap('Boxing in a hot loop', `${c(`Long sum = 0L;                      // wrapper!
for (long i = 0; i < 1_000_000; i++)
    sum += i;                       // unbox, add, box a NEW Long, every time`)}<p>One wrong capital letter creates about a million objects. Use <code>long sum</code>. This is an example from <i>Effective Java</i> (Item 6).</p>`)}
<h3>Useful wrapper methods</h3>
<div class="table-wrap"><table><tr><th>Method</th><th>Example → result</th></tr>
<tr><td><code>Integer.parseInt(s, radix)</code></td><td><code>("ff", 16)</code> → 255, <code>("-101", 2)</code> → -5</td></tr>
<tr><td><code>Integer.toBinaryString / toHexString / toString(n, radix)</code></td><td><code>toString(255, 2)</code> → "11111111"</td></tr>
<tr><td><code>Integer.compare(a, b)</code></td><td>safe comparison, no overflow (unlike <code>a - b</code>)</td></tr>
<tr><td><code>Integer.bitCount / highestOneBit / numberOfTrailingZeros / reverse</code></td><td>bit tricks, fast</td></tr>
<tr><td><code>Integer.MAX_VALUE, SIZE, BYTES</code></td><td>2147483647, 32, 4</td></tr>
<tr><td><code>Character.isDigit / isLetter / isLetterOrDigit / isWhitespace / toUpperCase</code></td><td>text processing</td></tr>
<tr><td><code>Character.getNumericValue('7')</code> or <code>'7' - '0'</code></td><td>7 (not 55, the char code)</td></tr>
<tr><td><code>Boolean.parseBoolean("TRUE")</code></td><td>true (case-insensitive; anything else is false, never an exception)</td></tr>
<tr><td><code>Double.compare</code>, <code>Double.isNaN</code>, <code>Double.isInfinite</code></td><td>correct comparisons with NaN and -0.0</td></tr></table></div>
${trap('Comparator with subtraction', `<p><code>(a, b) -&gt; a - b</code> overflows when the values have opposite signs and are large: <code>Integer.MIN_VALUE - 1</code> is positive, so the order breaks. Use <code>Integer.compare(a, b)</code> or <code>Comparator.comparingInt(...)</code>.</p>`)}`
      },
      {
        id: 'operators', title: 'Operators: arithmetic, increment and assignment',
        html: `<h3>Increment and decrement</h3>
<p><code>i++</code> (post) <b>yields the old value</b>, then increments. <code>++i</code> (pre) increments, then yields the new value. Operands are evaluated <b>left to right</b>, and each <code>++</code> takes effect immediately.</p>
${predict('m2-incr', code`
public class Main {
    public static void main(String[] args) {
        int i = 5;
        i = i++;
        System.out.println(i);
        int a = 5;
        int b = a++ + ++a;
        System.out.println(a + " " + b);
        int x = 10;
        x += x++ + ++x;
        System.out.println(x);
        int[] arr = {0, 0, 0};
        int k = 0;
        arr[k] = k = 2;
        System.out.println(arr[0] + " " + arr[2] + " " + k);
    }
}`, '<ul><li><code>i = i++</code>: the right side yields 5 (old value), then i becomes 6, then the assignment stores 5 back. i stays <b>5</b> forever. A loop using <code>i = i++</code> never ends.</li><li><code>a++ + ++a</code>: a++ yields 5 (a is now 6), ++a makes a 7 and yields 7. b = 12, a = 7.</li><li><code>x += x++ + ++x</code> means <code>x = x + (x++ + ++x)</code>. The left <code>x</code> is read <b>first</b>, as 10. Then x++ yields 10 (x=11), ++x yields 12. 10 + 10 + 12 = 32.</li><li><code>arr[k] = k = 2</code>: the array index on the left is evaluated <b>before</b> the right side, so it is arr[0]. Then <code>k = 2</code> runs and yields 2. arr[0] = 2, arr[2] stays 0.</li></ul>')}
${tip('Interview answer for any ++ puzzle', `<p>“Java evaluates operands strictly left to right, and the left side of an assignment is resolved first. <code>i++</code> yields the old value. I would never write this in real code, but here is the trace…” Then write the value of every variable after each sub-expression. Unlike C, none of this is undefined behaviour in Java: the answer is always deterministic.</p>`)}
<h3>Assignment operators</h3>
<p><code>= += -= *= /= %= &amp;= |= ^= &lt;&lt;= &gt;&gt;= &gt;&gt;&gt;=</code>. Assignment is <b>right-associative</b> and is itself an expression with a value: <code>a = b = c = 0</code> sets all three, and <code>while ((line = reader.readLine()) != null)</code> is a common idiom. Compound forms cast back to the left side’s type, as shown above.</p>
${trap('<code>if (x = 5)</code>', `<p>In C this is a famous bug. In Java it does not compile unless <code>x</code> is a <code>boolean</code>, because the condition must be boolean. But <code>if (done = true)</code> with a boolean <code>done</code> compiles, assigns, and is always true.</p>`)}`
      },
      {
        id: 'logic', title: 'Relational, logical and short-circuit operators',
        html: `<p>Relational operators <code>&lt; &lt;= &gt; &gt;=</code> work on numbers and chars only. <code>==</code> and <code>!=</code> compare <b>values</b> for primitives and <b>references</b> (same object?) for objects. <code>equals()</code> compares contents, if the class defines it. Strings get full treatment in Module 6 and the Object class in Module 9.</p>
${predict('m2-short-circuit', code`
public class Main {
    static int calls = 0;
    static boolean check(String name, boolean result) {
        calls++;
        System.out.println("check " + name);
        return result;
    }
    public static void main(String[] args) {
        if (check("A", false) && check("B", true)) System.out.println("both");
        if (check("C", true) || check("D", true)) System.out.println("either");
        if (check("E", false) & check("F", true)) System.out.println("both!");
        System.out.println("calls = " + calls);
        String s = null;
        if (s != null && s.length() > 3) System.out.println("long");
        System.out.println(true ^ true);
    }
}`, '<ul><li><code>&amp;&amp;</code> stops as soon as the left side is false; <code>||</code> stops as soon as the left side is true. B and D never run.</li><li><code>&amp;</code> and <code>|</code> on booleans are <b>logical but not short-circuit</b>: both sides always run (E and F), which matters when the right side has a side effect.</li><li>Short-circuiting is what makes <code>s != null &amp;&amp; s.length() &gt; 3</code> safe. With <code>&amp;</code> it would throw NullPointerException.</li><li><code>^</code> on booleans is XOR: true when the two sides differ.</li></ul>')}
${note('Precedence among the logical operators', `<p><code>!</code> &gt; <code>&amp;</code> &gt; <code>^</code> &gt; <code>|</code> &gt; <code>&amp;&amp;</code> &gt; <code>||</code> &gt; <code>?:</code>. So <code>a || b &amp;&amp; c</code> means <code>a || (b &amp;&amp; c)</code>. Use brackets anyway; reviewers will ask you to.</p>`)}`
      },
      {
        id: 'bitwise', title: 'Bitwise and shift operators',
        html: `<div class="table-wrap"><table><tr><th>Operator</th><th>Meaning</th><th>Example (8-bit view)</th></tr>
<tr><td><code>&amp;</code></td><td>AND: 1 where both are 1</td><td>1100 &amp; 1010 = 1000</td></tr>
<tr><td><code>|</code></td><td>OR: 1 where either is 1</td><td>1100 | 1010 = 1110</td></tr>
<tr><td><code>^</code></td><td>XOR: 1 where they differ</td><td>1100 ^ 1010 = 0110</td></tr>
<tr><td><code>~</code></td><td>NOT: flip every bit</td><td>~x = -x - 1</td></tr>
<tr><td><code>&lt;&lt;</code></td><td>shift left, fill with 0 (× 2 per step)</td><td>3 &lt;&lt; 2 = 12</td></tr>
<tr><td><code>&gt;&gt;</code></td><td>signed right shift: copies the sign bit (÷ 2, rounding toward −∞)</td><td>-8 &gt;&gt; 1 = -4</td></tr>
<tr><td><code>&gt;&gt;&gt;</code></td><td>unsigned right shift: fills with 0</td><td>-8 &gt;&gt;&gt; 28 = 15</td></tr></table></div>
${run('m2-bit-tricks', code`
public class Main {
    public static void main(String[] args) {
        int n = 12;
        System.out.println((n & 1) == 0 ? "even" : "odd");
        System.out.println((n & (n - 1)) == 0);          // power of two?
        System.out.println((16 & 15) == 0);
        System.out.println(n | (1 << 0));                // set bit 0
        System.out.println(n & ~(1 << 2));               // clear bit 2
        System.out.println(n ^ (1 << 3));                // toggle bit 3
        System.out.println(Integer.bitCount(n));
        int a = 3, b = 9;
        a ^= b; b ^= a; a ^= b;                          // XOR swap
        System.out.println(a + " " + b);
        System.out.println(-8 >> 1);
        System.out.println(-8 >>> 28);
        System.out.println(-7 / 2 + " " + (-7 >> 1));
        System.out.println(1 << 32);
        System.out.println(1L << 32);
        System.out.println(1 << 31);
    }
}`, { note: '<ul><li><code>n &amp; (n - 1)</code> clears the lowest 1-bit, so it is 0 exactly when n has one bit set (a power of two, for n &gt; 0).</li><li><code>-7 / 2</code> is -3 (division truncates toward zero) but <code>-7 &gt;&gt; 1</code> is -4 (shift rounds down). So <code>&gt;&gt; 1</code> is not the same as <code>/ 2</code> for negative numbers.</li><li>The shift distance is <b>masked</b>: for an int only the low 5 bits are used (<code>&amp; 31</code>), for a long the low 6 (<code>&amp; 63</code>). So <code>1 &lt;&lt; 32</code> is 1 &lt;&lt; 0 = 1, not 0. Use <code>1L</code> for big shifts.</li><li><code>1 &lt;&lt; 31</code> lands on the sign bit: MIN_VALUE.</li></ul>' })}
${predict('m2-byte-shift', code`
public class Main {
    public static void main(String[] args) {
        byte b = -16;
        b >>>= 2;
        System.out.println(b);
        byte c = -16;
        System.out.println(c >>> 2);
        System.out.println((c & 0xFF) >>> 2);
        System.out.println(c & 0xFF);
    }
}`, '<p><code>&gt;&gt;&gt;</code> on a byte first promotes it to an <b>int</b>, sign-extending -16 to 32 bits (<code>1111…11110000</code>). The unsigned shift then works on 32 bits, giving a large positive int (1073741820), and <code>&gt;&gt;&gt;=</code> casts back to byte, which keeps only the low 8 bits: -4. <code>c &amp; 0xFF</code> is the standard way to read a byte as unsigned (240), as you must when processing binary data.</p>')}`
      },
      {
        id: 'precedence', title: 'Operator precedence and associativity',
        html: `<div class="table-wrap"><table><tr><th>Level (high → low)</th><th>Operators</th><th>Associativity</th></tr>
<tr><td>Postfix</td><td><code>x++ x--</code>, <code>.</code>, <code>[]</code>, method call</td><td>left</td></tr>
<tr><td>Unary</td><td><code>++x --x +x -x ! ~ (cast)</code></td><td>right</td></tr>
<tr><td>Multiplicative</td><td><code>* / %</code></td><td>left</td></tr>
<tr><td>Additive</td><td><code>+ -</code> (and String <code>+</code>)</td><td>left</td></tr>
<tr><td>Shift</td><td><code>&lt;&lt; &gt;&gt; &gt;&gt;&gt;</code></td><td>left</td></tr>
<tr><td>Relational</td><td><code>&lt; &lt;= &gt; &gt;= instanceof</code></td><td>left</td></tr>
<tr><td>Equality</td><td><code>== !=</code></td><td>left</td></tr>
<tr><td>Bitwise</td><td><code>&amp;</code>, then <code>^</code>, then <code>|</code></td><td>left</td></tr>
<tr><td>Logical</td><td><code>&amp;&amp;</code>, then <code>||</code></td><td>left</td></tr>
<tr><td>Ternary</td><td><code>? :</code></td><td>right</td></tr>
<tr><td>Assignment, lambda</td><td><code>= += -= …</code>, <code>-&gt;</code></td><td>right</td></tr></table></div>
<p><b>Precedence</b> decides grouping, <b>associativity</b> decides grouping among equal levels, and the <b>evaluation order</b> of operands is always left to right regardless of both. In <code>f() + g() * h()</code> the multiplication groups first, but <code>f()</code> is still <i>called</i> first.</p>
${predict('m2-precedence', code`
public class Main {
    static int f(String s, int v) { System.out.print(s + " "); return v; }
    public static void main(String[] args) {
        int r = f("f", 1) + f("g", 2) * f("h", 3);
        System.out.println("= " + r);
        System.out.println(2 + 3 * 4 % 5);
        System.out.println(1 + 2 << 1);
        System.out.println(-3 * -2 > 5 == true);
        int x = 7;
        System.out.println((x & 1) == 1);
        System.out.println("Sum: " + 1 + 2);
        System.out.println("Sum: " + (1 + 2));
        System.out.println(10 - 2 - 3);
        System.out.println(100 / 10 / 5);
        boolean t = false;
        System.out.println(t ? "a" : t ? "b" : "c");
    }
}`, '<ul><li>Calls happen left to right (f g h), but <code>*</code> binds tighter: 1 + 6 = 7.</li><li><code>3 * 4 % 5</code>: same level, left to right: 12 % 5 = 2, plus 2 = 4.</li><li>Shift is lower than <code>+</code>: <code>(1 + 2) &lt;&lt; 1</code> = 6.</li><li>Without the brackets, <code>x &amp; 1 == 1</code> would group as <code>x &amp; (1 == 1)</code>, an int &amp; a boolean: compile error. Always bracket bitwise tests.</li><li>Subtraction and division associate to the left: (10 - 2) - 3 and (100 / 10) / 5. The ternary associates to the right: <code>t ? "a" : (t ? "b" : "c")</code>.</li></ul>')}`
      },
      {
        id: 'drills', title: 'More predict-the-output drills',
        html: `${predict('m2-d-char-loop', code`
public class Main {
    public static void main(String[] args) {
        for (char ch = 'a'; ch <= 'e'; ch += 2)
            System.out.print(ch);
        System.out.println();
        char c = 'A';
        c++;
        c += 1;
        System.out.println(c);
        System.out.println(c + 1);
        System.out.println((char) (c + 1));
        System.out.println('7' - '0' + '1');
    }
}`, '<p>A char works as a loop counter: a, c, e. <code>c++</code> and <code>c += 1</code> keep the char type (they hide a cast), so C. <code>c + 1</code> is int arithmetic: 68. <code>\'7\' - \'0\'</code> is 7, plus <code>\'1\'</code> (code 49) is 56.</p>')}
${predict('m2-d-float-loop', code`
public class Main {
    public static void main(String[] args) {
        int count = 0;
        for (double d = 0.0; d != 1.0; d += 0.1) {
            if (++count > 15) { System.out.println("never hit 1.0 exactly"); break; }
        }
        System.out.println(count);
        float f = 0.1f;
        double d = 0.1;
        System.out.println(f == d);
        System.out.println((float) d == f);
    }
}`, '<p>Adding 0.1 ten times gives 0.9999999999999999, not 1.0, so <code>d != 1.0</code> never becomes false. Never use <code>==</code> or <code>!=</code> as a floating loop condition; count with an int. <code>0.1f</code> widened to double is 0.10000000149011612, not the double 0.1. Cast the double down to float and they match.</p>')}
${predict('m2-d-compound', code`
public class Main {
    public static void main(String[] args) {
        int i = 10;
        i *= 2.5;
        System.out.println(i);
        int j = 10;
        j = j * 5 / 2;
        int k = 10;
        k *= 5 / 2;
        System.out.println(j + " " + k);
        short s = 1;
        s += 70000;
        System.out.println(s);
        int big = Integer.MAX_VALUE;
        big += 1.0f;
        System.out.println(big);
    }
}`, '<ul><li><code>i *= 2.5</code> means <code>i = (int)(i * 2.5)</code> = (int) 25.0 = 25. It compiles, unlike <code>i = i * 2.5</code>.</li><li><code>j * 5 / 2</code> = 50 / 2 = 25, but <code>k *= 5 / 2</code> computes the right side first: 5 / 2 = 2, so k = 20.</li><li>1 + 70000 = 70001, cast to short wraps to 4465.</li><li><code>big + 1.0f</code> is float arithmetic: MAX_VALUE becomes the float 2.14748365E9 (precision lost), and casting back to int saturates at MAX_VALUE.</li></ul>')}
${predict('m2-d-equality', code`
public class Main {
    public static void main(String[] args) {
        int a = 65;
        char b = 'A';
        long c = 65L;
        double d = 65.0;
        System.out.println(a == b);
        System.out.println(a == c && c == d);
        Integer w = 65;
        Long x = 65L;
        System.out.println(w.equals(65) + " " + x.equals(65) + " " + (w.intValue() == x));
        System.out.println(0.1f == 0.1);
        System.out.println(10 == 10.0);
    }
}`, '<p>Between primitives, <code>==</code> promotes both sides and compares numerically, so 65, \'A\', 65L and 65.0 are all equal. <code>x.equals(65)</code> boxes 65 as an Integer, so a Long says false. <code>w.intValue() == x</code> unboxes <code>x</code>, then compares numerically: true. <code>0.1f == 0.1</code> is false (the float widens to a slightly different double); <code>10 == 10.0</code> is true because 10 is exact in binary.</p>')}
${predict('m2-d-cast-precedence', code`
public class Main {
    public static void main(String[] args) {
        double d = 7.9;
        int a = (int) d * 2;
        int b = (int) (d * 2);
        System.out.println(a + " " + b);
        System.out.println((int) 'a' + 1);
        System.out.println((char) 'a' + 1);
        long l = (long) 1e19;
        System.out.println(l == Long.MAX_VALUE);
        System.out.println((int) (long) 3_000_000_000.0);
    }
}`, '<ul><li>A cast binds tighter than <code>*</code>: <code>(int) d * 2</code> is <code>((int) d) * 2</code> = 14, while <code>(int)(d * 2)</code> = (int) 15.8 = 15.</li><li><code>(char) \'a\' + 1</code>: the cast applies to \'a\' only, then char + int is int: 98.</li><li>1e19 is bigger than Long.MAX_VALUE, so the floating → long cast saturates.</li><li><code>3_000_000_000.0</code> fits in a long exactly, then long → int keeps the low 32 bits: -1294967296. (A direct <code>(int) 3e9</code> would saturate at MAX_VALUE instead.)</li></ul>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Why does 10 / 3 give 3?', `<p>Both operands are int, so Java performs <b>integer division</b>, which truncates toward zero. The type of an expression depends only on its operands, not on where the result is stored, so <code>double d = 10 / 3;</code> is 3.0. Make an operand a double before dividing: <code>10 / 3.0</code> or <code>(double) a / b</code>. Note that <code>(double)(a / b)</code> is too late.</p>`, ['What is -7 / 2 and -7 % 2? (-3 and -1: truncation toward zero, and the remainder takes the dividend’s sign.)', 'What is Math.floorDiv(-7, 2)? (-4.)'])}
${iq('What happens on integer overflow?', `<p>It wraps around silently using two’s complement arithmetic: <code>Integer.MAX_VALUE + 1 == Integer.MIN_VALUE</code>. No exception is thrown. To detect it, use <code>Math.addExact</code>/<code>multiplyExact</code> (they throw ArithmeticException), use a wider type, or use <code>BigInteger</code>. Classic bugs: <code>(lo + hi) / 2</code>, <code>int</code> multiplication assigned to a long, and <code>Math.abs(Integer.MIN_VALUE)</code> being negative.</p>`, ['What about floating-point overflow? (It goes to Infinity, again with no exception.)', 'What does integer division by zero do vs floating division by zero?'])}
${iq('Can a boolean be converted to an int?', `<p>No. Java has no conversion between boolean and any numeric type, with or without a cast, and conditions must be boolean, so <code>if (1)</code> does not compile. That prevents C bugs like <code>if (x = 0)</code>. Convert explicitly: <code>flag ? 1 : 0</code>.</p>`)}
${iq('What is the difference between == and equals()?', `<p>For primitives, <code>==</code> compares values (after numeric promotion). For references, <code>==</code> checks whether both refer to the <b>same object</b>. <code>equals()</code> is a method that compares <b>logical content</b> if the class overrides it (String, wrappers, collections, records do). Object’s default equals is just <code>==</code>. When one side is a primitive and the other a wrapper, <code>==</code> unboxes and compares values, and throws NPE if the wrapper is null.</p>`, ['Why is Integer 127 == 127 true but 128 == 128 false?', 'If you override equals, what else must you override? (hashCode: Module 9.)'])}
${iq('Explain autoboxing. What can go wrong?', `<p>The compiler converts automatically between primitives and wrappers: boxing uses <code>valueOf</code>, unboxing uses <code>xxxValue()</code>. Pitfalls: (1) unboxing <code>null</code> throws NullPointerException, including in ternaries and with <code>map.get</code>; (2) <code>==</code> on wrappers compares references, and only works by luck inside the cache range; (3) boxing in hot loops creates garbage; (4) <code>Long.equals(Integer)</code> is false; (5) <code>list.remove(1)</code> on a <code>List&lt;Integer&gt;</code> removes by <b>index</b>, not the value 1.</p>`)}
${iq('What is the Integer cache?', `<p><code>Integer.valueOf(int)</code>, which autoboxing calls, returns pre-made objects for -128 to 127 (the language spec requires this range; the upper bound can be raised with <code>-XX:AutoBoxCacheMax</code>). Byte, Short, Long and Character (0–127) cache too; Boolean has two constants; Float and Double do not cache. It exists to save memory for small, common values, and is why <code>==</code> “sometimes works” on wrappers.</p>`)}
${iq('Why is 0.1 + 0.2 not equal to 0.3?', `<p>double is IEEE-754 binary floating point. 0.1, 0.2 and 0.3 have no exact binary representation, so each is stored as the nearest representable value, and the rounding errors do not cancel: the sum is 0.30000000000000004. Compare with a tolerance, and use <code>BigDecimal</code> built from Strings (or integer cents) for money.</p>`, ['Why is new BigDecimal(0.1) wrong?', 'What is NaN, and why is NaN == NaN false?'])}
${iq('What are widening and narrowing conversions?', `<p>Widening goes to a type with a bigger range (byte → short → int → long → float → double, and char → int) and happens automatically. It can still lose precision for int/long → float and long → double. Narrowing goes the other way and needs a cast, except for constant values that fit, compound assignment operators and <code>++</code>/<code>--</code>. A floating → integer cast truncates and saturates; an integer → smaller integer cast keeps the low bits and wraps.</p>`)}
${iq('Why does byte b = 10; b = b + 1; fail but b += 1 compiles?', `<p>Arithmetic promotes byte, short and char to int, so <code>b + 1</code> is an int, and assigning an int to a byte needs an explicit cast. Compound assignment is defined as <code>b = (byte)(b + 1)</code>, so it includes the cast, and can therefore overflow silently.</p>`)}
${iq('What is the difference between >> and >>>?', `<p><code>&gt;&gt;</code> is the arithmetic right shift: it copies the sign bit, so negative numbers stay negative (it divides by 2 rounding toward negative infinity). <code>&gt;&gt;&gt;</code> is the logical right shift: it fills with zeros, so the result is non-negative. Java needs <code>&gt;&gt;&gt;</code> because it has no unsigned int type. Gotchas: shift distances are masked to 5 bits for int (<code>1 &lt;&lt; 32 == 1</code>), and bytes/shorts are promoted to int before shifting.</p>`)}
${iq('What is the difference between & and &&?', `<p>Both are logical AND on booleans, but <code>&amp;&amp;</code> short-circuits: it skips the right side when the left is false. <code>&amp;</code> always evaluates both sides, and on integers it is bitwise AND. Use <code>&amp;&amp;</code> for guards like <code>obj != null &amp;&amp; obj.isReady()</code>.</p>`)}
${iq('What is var? Is Java dynamically typed now?', `<p>No. <code>var</code> (Java 10) is local variable type inference: the compiler infers the static type from the initializer, and the type never changes. It is only allowed for local variables with an initializer (and loop variables, and lambda parameters from Java 11). It is a reserved type name, not a keyword, so <code>int var = 1;</code> still compiles.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m2-p-swap', 'Swap two numbers: four ways', `<p>Swap two ints with (a) a temp variable, (b) arithmetic with no temp, (c) XOR with no temp. Then show why (b) and (c) are not as clever as they look: what goes wrong if both “variables” are the same array element?</p>`, code`
public class Main {
    public static void main(String[] args) {
        int a = 5, b = 9;
        int t = a; a = b; b = t;
        System.out.println("temp:  " + a + " " + b);

        a = 5; b = 9;
        a = a + b; b = a - b; a = a - b;
        System.out.println("arith: " + a + " " + b);

        a = Integer.MAX_VALUE; b = 1;
        a = a + b; b = a - b; a = a - b;           // overflows in the middle...
        System.out.println("arith with overflow: " + a + " " + b);

        a = 5; b = 9;
        a ^= b; b ^= a; a ^= b;
        System.out.println("xor:   " + a + " " + b);

        int[] arr = {7, 3};
        int i = 0, j = 0;                          // same element!
        arr[i] ^= arr[j]; arr[j] ^= arr[i]; arr[i] ^= arr[j];
        System.out.println("xor same slot: " + arr[0]);
    }
}`, { num: 'P1', sub: 'arithmetic, XOR, aliasing', level: 'basic', explain: '<p>The arithmetic swap still works even though it overflows in the middle, because two’s complement wrap-around cancels out exactly. But both no-temp swaps destroy the value when both operands are the <b>same storage</b>: <code>x ^ x</code> is 0. Say in an interview: “use a temp variable; it is clearer, and the JIT makes it just as fast.” Also: Java passes by value, so you cannot write a <code>swap(int a, int b)</code> method that swaps the caller’s variables (Module 4).</p>' })}
${prob('m2-p-reverse-int', 'Reverse an integer, detecting overflow', `<p>Write <code>reverse(int x)</code>: 123 → 321, -120 → -21. If the reversed number does not fit in an int (e.g. 1534236469), return 0. Do not use long or strings.</p>`, code`
public class Main {
    static int reverse(int x) {
        int rev = 0;
        while (x != 0) {
            int digit = x % 10;              // negative for negative x
            x /= 10;
            if (rev > Integer.MAX_VALUE / 10 || (rev == Integer.MAX_VALUE / 10 && digit > 7)) return 0;
            if (rev < Integer.MIN_VALUE / 10 || (rev == Integer.MIN_VALUE / 10 && digit < -8)) return 0;
            rev = rev * 10 + digit;
        }
        return rev;
    }
    public static void main(String[] args) {
        int[] tests = {123, -120, 0, 1534236469, Integer.MIN_VALUE, 2147483641};
        for (int t : tests) System.out.println(t + " -> " + reverse(t));
    }
}`, { num: 'P2', sub: '% and /, overflow checks before they happen', level: 'medium', hint: '<p>Check <i>before</i> multiplying: <code>rev * 10 + digit</code> overflows if <code>rev &gt; MAX/10</code>, or <code>rev == MAX/10</code> and <code>digit &gt; 7</code> (MAX ends in 7; MIN ends in 8).</p>', explain: '<p>Because <code>%</code> keeps the sign of the dividend, negative numbers need no special case: digits come out negative and build a negative result. You must check for overflow before it happens, since afterwards the wrapped value looks like a normal number. (With longs allowed: compute in a long, then compare with the int range, or use <code>Math.multiplyExact</code>.)</p>' })}
${prob('m2-p-bits', 'Bit toolkit', `<p>Without <code>Integer.bitCount</code> or <code>toBinaryString</code>, write: <code>countBits(n)</code> (number of 1-bits, working for negatives too), <code>isPowerOfTwo(n)</code>, <code>toBinary(n)</code> (32-char string), and <code>getBit(n, k)</code>. Check them against the JDK methods.</p>`, code`
public class Main {
    static int countBits(int n) {
        int count = 0;
        while (n != 0) {
            n &= n - 1;            // clears the lowest set bit
            count++;
        }
        return count;
    }
    static boolean isPowerOfTwo(int n) { return n > 0 && (n & (n - 1)) == 0; }
    static int getBit(int n, int k) { return (n >>> k) & 1; }
    static String toBinary(int n) {
        StringBuilder sb = new StringBuilder();
        for (int k = 31; k >= 0; k--) sb.append(getBit(n, k));
        return sb.toString();
    }
    public static void main(String[] args) {
        int[] tests = {0, 1, 12, 64, -1, Integer.MIN_VALUE};
        for (int t : tests)
            System.out.println(t + ": bits=" + countBits(t) + " (jdk " + Integer.bitCount(t) + ")"
                + " pow2=" + isPowerOfTwo(t));
        System.out.println(toBinary(-12));
        System.out.println(Integer.toBinaryString(-12));
    }
}`, { num: 'P3', sub: '&, >>>, n & (n-1)', level: 'medium', explain: '<p>Kernighan’s trick <code>n &amp;= n - 1</code> loops once per set bit. A loop with <code>n &gt;&gt;= 1</code> would never end for negative numbers, because the signed shift keeps refilling the sign bit with 1s; use <code>&gt;&gt;&gt;</code>. <code>isPowerOfTwo</code> needs <code>n &gt; 0</code>, because MIN_VALUE also has a single bit set.</p>' })}
${prob('m2-p-average', 'Average of an int array that cannot overflow', `<p>Write <code>average(int[] a)</code> returning a double. The naive version sums into an int and breaks for <code>{2_000_000_000, 2_000_000_000}</code>. Fix it two ways, and handle an empty array.</p>`, code`
public class Main {
    static double naive(int[] a) {
        int sum = 0;
        for (int x : a) sum += x;
        return sum / a.length;              // two bugs: overflow AND integer division
    }
    static double withLong(int[] a) {
        if (a.length == 0) throw new IllegalArgumentException("empty array");
        long sum = 0;
        for (int x : a) sum += x;           // a long cannot overflow for < 2^32 ints
        return (double) sum / a.length;
    }
    static double running(int[] a) {
        if (a.length == 0) throw new IllegalArgumentException("empty array");
        double avg = 0;
        for (int i = 0; i < a.length; i++) avg += (a[i] - avg) / (i + 1);
        return avg;
    }
    public static void main(String[] args) {
        int[] big = {2_000_000_000, 2_000_000_000};
        int[] small = {1, 2};
        System.out.println(naive(big) + " " + naive(small));
        System.out.println(withLong(big) + " " + withLong(small));
        System.out.println(running(big) + " " + running(small));
        try { withLong(new int[0]); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
    }
}`, { num: 'P4', sub: 'overflow, promotion, edge cases', level: 'basic', explain: '<p>The naive version has two independent bugs: the int sum overflows, and <code>sum / a.length</code> is integer division (so {1, 2} gives 1.0). Without the empty check it would also hit integer division by zero, an ArithmeticException. The running average never builds a big sum at all.</p>' })}
${prob('m2-p-money', 'Split a bill correctly', `<p>A bill of 100.00 is split between 3 people. Using <code>double</code>, show what goes wrong. Then use <code>BigDecimal</code> to give each person an amount rounded to cents so that the parts add up to exactly 100.00 (the first person pays the leftover cent).</p>`, code`
import java.math.BigDecimal;
import java.math.RoundingMode;

public class Main {
    public static void main(String[] args) {
        double share = 100.0 / 3;
        System.out.println(share + " x 3 = " + share * 3);
        double cents = 0;
        for (int i = 0; i < 10; i++) cents += 0.10;
        System.out.println("ten dimes = " + cents);

        BigDecimal total = new BigDecimal("100.00");
        int people = 3;
        BigDecimal each = total.divide(BigDecimal.valueOf(people), 2, RoundingMode.DOWN);
        BigDecimal leftover = total.subtract(each.multiply(BigDecimal.valueOf(people)));
        BigDecimal sum = BigDecimal.ZERO;
        for (int p = 1; p <= people; p++) {
            BigDecimal pays = p == 1 ? each.add(leftover) : each;
            sum = sum.add(pays);
            System.out.println("person " + p + " pays " + pays);
        }
        System.out.println("total " + sum + " matches: " + (sum.compareTo(total) == 0));
    }
}`, { num: 'P5', sub: 'floating error, BigDecimal, rounding', level: 'medium', explain: '<p>Never round each share independently and hope: 33.33 × 3 = 99.99. Compute the shares rounded <b>down</b>, then hand out the leftover cents explicitly. With <code>long</code> cents the same algorithm is <code>10000 / 3</code> and <code>10000 % 3</code>.</p>' })}
${prob('m2-p-digits', 'Armstrong numbers and digit sums (from the problem bank)', `<p>Write <code>digitSum(n)</code> and <code>isArmstrong(n)</code> (a number equal to the sum of its digits each raised to the number of digits, like 153 = 1³ + 5³ + 3³). Print all Armstrong numbers below 10,000 using only integer arithmetic: no <code>Math.pow</code>, no Strings.</p>`, code`
public class Main {
    static int digitCount(int n) {
        if (n == 0) return 1;
        int c = 0;
        for (int m = Math.abs(n); m > 0; m /= 10) c++;
        return c;
    }
    static int digitSum(int n) {
        int s = 0;
        for (int m = Math.abs(n); m > 0; m /= 10) s += m % 10;
        return s;
    }
    static int power(int base, int exp) {
        int r = 1;
        for (int i = 0; i < exp; i++) r *= base;
        return r;
    }
    static boolean isArmstrong(int n) {
        if (n < 0) return false;
        int k = digitCount(n), sum = 0;
        for (int m = n; m > 0; m /= 10) sum += power(m % 10, k);
        return sum == n;
    }
    public static void main(String[] args) {
        System.out.println(digitSum(9875) + " " + digitSum(-42) + " " + digitSum(0));
        StringBuilder sb = new StringBuilder();
        for (int n = 0; n < 10_000; n++) if (isArmstrong(n)) sb.append(n).append(' ');
        System.out.println(sb.toString().trim());
    }
}`, { num: 'P6', sub: '% 10 and / 10, integer power', level: 'basic', explain: '<p><code>% 10</code> takes the last digit, <code>/ 10</code> drops it: the core of every digit problem. <code>Math.pow</code> returns a double, so <code>(int) Math.pow(5, 3)</code> works but relies on floating rounding; an integer loop is exact. 0 needs care: the digit loop never runs for 0, so <code>digitCount</code> special-cases it, and 0 still counts as an Armstrong number (0¹ = 0).</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Recite all 8 primitives with size, range, default, and the one unsigned type.</li>
<li>Explain two’s complement, why <code>Math.abs(Integer.MIN_VALUE)</code> is negative, and why <code>0.1 + 0.2 != 0.3</code>.</li>
<li>Predict any cast: truncation toward zero, saturation for floating → int, wrap-around for int → byte.</li>
<li>Say exactly when Java narrows without a cast (constants that fit, compound assignment, ++/--).</li>
<li>Apply binary numeric promotion, including to chars and the ternary operator.</li>
<li>Explain the Integer cache, why <code>Long.equals(5)</code> is false, and the three unboxing NPEs.</li>
<li>Trace any <code>++</code> puzzle using left-to-right evaluation.</li>
<li>Use <code>&amp;</code>, <code>|</code>, <code>^</code>, <code>~</code>, the three shifts and their masking rule, and say why <code>x &amp; 1 == 0</code> does not compile.</li></ul>
${J.doneButton('jm-02')}`
      }
    ]
  });
})();

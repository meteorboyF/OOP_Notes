// Java basics page: the operators, formatting and String methods that past mid questions use
// but that the lectures don't teach. Adds one section (after "Data types and casting") with a
// visualiser checked against real Java (verify/demo_jb_clock/).
(function () {
  const { code, T, highlight } = OOP;
  const S = (l, n, ...o) => ({ l, n, o });
  const Qz = OOP.Widgets.quizzes;
  const c = (src) => highlight(src);
  const PP = (s) => '<span class="badge paper">📝 ' + s + '</span>';

  T('jb-clock', {
    code: code`
public class Clock {
    public static void main(String[] args) {
        int total = 47472;                  // seconds since midnight
        int hour = total / 3600;
        int minute = (total % 3600) / 60;
        int second = total % 60;
        String ampm = hour < 12 ? "AM" : "PM";
        int h12 = hour % 12 == 0 ? 12 : hour % 12;
        System.out.println(String.format("%02d:%02d:%02d %s", h12, minute, second, ampm));
        System.out.println(hour + ":" + minute + ":" + second);
        System.out.printf("%.2f%n", 7 / 2.0);

        String name = "Shutter Island";
        System.out.println("You are watching " + name.toUpperCase());
        System.out.println(name);
    }
}`,
    expect: '01:11:12 PM\n13:11:12\n3.50\nYou are watching SHUTTER ISLAND\nShutter Island',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('int total = 47472;', '', ['v', 'total', '47472']),
      S('int hour = total / 3600;', 'int / int drops the remainder: 47472 / 3600 = 13 (13 × 3600 = 46800).', ['v', 'hour', '13']),
      S('int minute = (total % 3600) / 60;', '<code>%</code> gives the <b>remainder</b>: 47472 % 3600 = 672 seconds left over, and 672 / 60 = 11 minutes.', ['v', 'minute', '11']),
      S('int second = total % 60;', 'The leftover seconds: 47472 % 60 = 12.', ['v', 'second', '12']),
      S('String ampm = hour < 12 ? "AM" : "PM";', '<b>Ternary</b>: <code>condition ? valueIfTrue : valueIfFalse</code>. 13 &lt; 12 is false, so "PM". It is a short if/else that <b>produces a value</b>.', ['v', 'ampm', '"PM"']),
      S('int h12 = hour % 12 == 0 ? 12 : hour % 12;', '13 % 12 = 1, not 0, so h12 = 1. For hour 0 (midnight) or 12 (noon), hour % 12 is 0 and the ternary gives 12 instead.', ['v', 'h12', '1']),
      S('System.out.println(String.format(', '<code>%02d</code> = an int, at least 2 wide, padded with <b>zeros</b>: 1 → "01". <code>%s</code> = a String. <code>String.format</code> builds the String; <code>printf</code> prints it directly.', ['p', '01:11:12 PM']),
      S('System.out.println(hour + ":"', 'Plain concatenation has no padding: 13:11:12, and 5 minutes would print as "5", not "05".', ['p', '13:11:12']),
      S('System.out.printf("%.2f%n"', '<code>%.2f</code> = 2 decimal places (rounded), <code>%n</code> = newline. 7 / 2.0 = 3.5 → "3.50".', ['p', '3.50']),
      S('String name = "Shutter Island";', '', ['v', 'name', '"Shutter Island"']),
      S('System.out.println("You are watching "', '<code>toUpperCase()</code> <b>returns a new String</b> in capitals.', ['p', 'You are watching SHUTTER ISLAND']),
      S('System.out.println(name);', 'Strings are <b>immutable</b>: no String method changes the original. name is unchanged. To keep the result, assign it: <code>name = name.toUpperCase();</code>', ['p', 'Shutter Island'])
    ]
  });

  Qz.jb1 = { q: '<p>What is <code>h12</code> when <code>hour</code> is 0 (midnight)?</p>' + c('int h12 = hour % 12 == 0 ? 12 : hour % 12;'), opts: ['0', '12', '1', 'Compile error'], ans: 1, why: '<p>0 % 12 is 0, so the condition is true and the ternary gives 12. The same happens for hour 12 (noon).</p>' };
  Qz.jb2 = { q: '<p>What does this print?</p>' + c('String s = "uiu";\ns.toUpperCase();\nSystem.out.println(s);'), opts: ['UIU', 'uiu', 'Compile error', 'null'], ans: 1, why: '<p>String methods return a <b>new</b> String and never change the original. The result here was thrown away. Write <code>s = s.toUpperCase();</code></p>' };

  const p = OOP.pages['java-basics'];
  const i = p.sections.findIndex(s => s.id === 'types');
  p.sections.splice(i + 1, 0, {
    id: 'operators-strings', title: 'Ternary, <code>%</code>, formatted output and String methods',
    html: `<p>Not in the lecture slides, but past mid questions use them in “write the class” answers ${PP('Fall 2017 Q2, Fall 2022 Q2, Summer 2023 Q3')}.</p>
<h3>The ternary operator <code>? :</code></h3>
${c(`String ampm = hour < 12 ? "AM" : "PM";

// is the same as
String ampm;
if (hour < 12) ampm = "AM";
else           ampm = "PM";`)}
<p>It is an expression, so it can sit inside a println or a return: <code>return balance &gt;= 0 ? "OK" : "Overdrawn";</code>. Both values must fit the variable’s type.</p>
<h3><code>%</code> (remainder) tricks</h3>
<div class="table-wrap"><table><tr><th>Need</th><th>Code</th></tr>
<tr><td>Is n even?</td><td><code>n % 2 == 0</code></td></tr>
<tr><td>Last digit / drop last digit</td><td><code>n % 10</code> / <code>n / 10</code></td></tr>
<tr><td>Split seconds into h, m, s</td><td><code>s / 3600</code>, <code>(s % 3600) / 60</code>, <code>s % 60</code></td></tr>
<tr><td>Wrap around (24-hour clock, index in a circle)</td><td><code>(hour + 5) % 24</code>, <code>(i + 1) % n</code></td></tr>
<tr><td>12-hour clock</td><td><code>hour % 12 == 0 ? 12 : hour % 12</code></td></tr></table></div>
<p>With negative numbers the sign follows the left operand: <code>-7 % 3</code> is <code>-1</code>.</p>
<h3>Formatted output: <code>printf</code> and <code>String.format</code></h3>
<div class="table-wrap"><table><tr><th>Specifier</th><th>Meaning</th><th>Example → output</th></tr>
<tr><td><code>%d</code></td><td>int / long</td><td><code>("%d", 42)</code> → <code>42</code></td></tr>
<tr><td><code>%5d</code></td><td>at least 5 wide, padded with spaces</td><td><code>("%5d", 42)</code> → <code>&nbsp;&nbsp;&nbsp;42</code></td></tr>
<tr><td><code>%02d</code></td><td>at least 2 wide, padded with <b>zeros</b></td><td><code>("%02d", 7)</code> → <code>07</code></td></tr>
<tr><td><code>%.2f</code></td><td>double / float, 2 decimals (rounded)</td><td><code>("%.2f", 3.14159)</code> → <code>3.14</code></td></tr>
<tr><td><code>%s</code></td><td>String (or any object, via toString())</td><td><code>("%s!", "Hi")</code> → <code>Hi!</code></td></tr>
<tr><td><code>%n</code> or <code>\\n</code></td><td>newline (printf adds none by itself)</td><td></td></tr></table></div>
<p><code>System.out.printf(...)</code> prints. <code>String.format(...)</code> returns the String, which is what a <code>toString()</code> needs: <code>return String.format("%02d:%02d", h, m);</code>. A <code>%d</code> given a double is a <b>runtime</b> error (IllegalFormatConversionException).</p>
<h3>String methods worth knowing</h3>
<div class="table-wrap"><table><tr><th>Method</th><th><code>s = "Hello World"</code></th></tr>
<tr><td><code>s.length()</code></td><td>11 (a method, with brackets; arrays use <code>.length</code> without)</td></tr>
<tr><td><code>s.charAt(4)</code></td><td><code>'o'</code> (index from 0)</td></tr>
<tr><td><code>s.substring(6)</code> / <code>s.substring(0, 5)</code></td><td><code>"World"</code> / <code>"Hello"</code> (end index excluded)</td></tr>
<tr><td><code>s.indexOf('o')</code> / <code>s.indexOf("xyz")</code></td><td>4 / -1 (not found)</td></tr>
<tr><td><code>s.toUpperCase()</code> / <code>s.toLowerCase()</code></td><td><code>"HELLO WORLD"</code> / <code>"hello world"</code></td></tr>
<tr><td><code>s.equals("hello world")</code> / <code>s.equalsIgnoreCase(...)</code></td><td>false / true. Compare Strings with these, never <code>==</code>.</td></tr>
<tr><td><code>s.contains("lo W")</code></td><td>true</td></tr>
<tr><td><code>" hi ".trim()</code></td><td><code>"hi"</code></td></tr></table></div>
<p>Strings are <b>immutable</b>: every method returns a new String and the original never changes.</p>
<p>All of it together, as you would write it in a <code>Time.toString()</code> ${PP('Fall 2017 Q2')} or a <code>Details()</code> method ${PP('Fall 2022 Q2')}:</p>
<div data-trace="jb-clock"></div>
<div data-widget="quiz" data-id="jb1"></div>
<div data-widget="quiz" data-id="jb2"></div>`
  });
})();

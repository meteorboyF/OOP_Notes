// Class & Object theory page (Lecture 3) + its visualiser traces and quizzes.
// Every trace's `expect` is checked against real Java by verify/run.sh + verify/check-traces.js
// (the programs live in verify/demo_<trace id>/).
(function () {
  const { code, T, page, highlight } = OOP;
  const S = (l, n, ...o) => ({ l, n, o });
  const Qz = OOP.Widgets.quizzes;
  const c = (src) => highlight(src);
  const LEC = '<span class="badge lec">📘 Lecture 3</span>';
  const PP = (s) => '<span class="badge paper">📝 ' + s + '</span>';

  // ================================================================== traces

  T('co-ways', {
    code: code`
class Player {
    String name;
    Player(String name) {
        this.name = name;
        System.out.println("Player(" + name + ") created");
    }
    void greet() {
        System.out.println("Hi, I am " + name);
    }
}
public class Main {
    static void welcome(Player p) {
        System.out.println("Welcome, " + p.name);
    }
    public static void main(String[] args) {
        Player a = new Player("Ana");
        a.greet();
        new Player("Bob").greet();
        welcome(new Player("Cid"));
        System.out.println(new Player("Dev").name.length());
    }
}`,
    expect: 'Player(Ana) created\nHi, I am Ana\nPlayer(Bob) created\nHi, I am Bob\nPlayer(Cid) created\nWelcome, Cid\nPlayer(Dev) created\n3',
    steps: [
      S('public static void main', 'main gets a stack frame.', ['call', 'main()']),
      S('Player a = new Player("Ana");', '<b>Way 1: named reference.</b> <code>new</code> makes the object (fields at defaults), then calls the constructor. <code>this</code> = the new object.', ['new', 'a', 'Player', { name: 'null' }], ['call', 'Player(String name)', { this: '@a', name: '"Ana"' }]),
      S('this.name = name;', '', ['f', 'a', 'name', '"Ana"']),
      S('System.out.println("Player("', '', ['p', 'Player(Ana) created']),
      S('Player a = new Player("Ana");', '<code>new</code> finishes and hands back the arrow, which is stored in <code>a</code>. We can use <code>a</code> again and again.', ['ret'], ['v', 'a', '@a']),
      S('a.greet();', '', ['call', 'greet()', { this: '@a' }]),
      S('System.out.println("Hi, I am "', '', ['p', 'Hi, I am Ana']),
      S('new Player("Bob").greet();', '<b>Way 2: anonymous object.</b> Same <code>new</code>, same constructor, but the arrow is <b>not stored</b> in any variable.', ['ret'], ['new', 'b', 'Player', { name: 'null' }], ['call', 'Player(String name)', { this: '@b', name: '"Bob"' }]),
      S('this.name = name;', 'The constructor runs exactly as before: an anonymous object is still a full object.', ['f', 'b', 'name', '"Bob"']),
      S('System.out.println("Player("', '', ['p', 'Player(Bob) created']),
      S('new Player("Bob").greet();', 'The arrow from <code>new</code> is used once, to call <code>greet()</code>. Only <code>this</code> inside greet points to #2.', ['ret'], ['call', 'greet()', { this: '@b' }]),
      S('System.out.println("Hi, I am "', '', ['p', 'Hi, I am Bob']),
      S('welcome(new Player("Cid"));', 'greet() returned, so nothing points to Bob any more → 🗑 eligible for GC right away. <b>Way 3: <code>new</code> as an argument.</b>', ['ret'], ['new', 'c', 'Player', { name: 'null' }], ['call', 'Player(String name)', { this: '@c', name: '"Cid"' }]),
      S('this.name = name;', '', ['f', 'c', 'name', '"Cid"']),
      S('System.out.println("Player("', '', ['p', 'Player(Cid) created']),
      S('welcome(new Player("Cid"));', 'The arrow is copied into the parameter <code>p</code>.', ['ret'], ['call', 'welcome(Player p)', { p: '@c' }]),
      S('System.out.println("Welcome, "', '', ['p', 'Welcome, Cid']),
      S('System.out.println(new Player("Dev")', 'welcome() returned → Cid is garbage too. <b>Way 4: anonymous object inside an expression</b>, to read one field.', ['ret'], ['new', 'd', 'Player', { name: 'null' }], ['call', 'Player(String name)', { this: '@d', name: '"Dev"' }]),
      S('this.name = name;', '', ['f', 'd', 'name', '"Dev"']),
      S('System.out.println("Player("', 'The constructor’s println comes <b>before</b> the outer println, because the argument must be computed first.', ['p', 'Player(Dev) created']),
      S('System.out.println(new Player("Dev")', '<code>"Dev".length()</code> is 3. Four objects were created; only Ana still has a reference.', ['ret'], ['p', '3'])
    ]
  });

  T('co-order1', {
    code: code`
public class OrderTest {
    int x = 10;

    {
        x = 20;
    }

    public OrderTest() {
        x = 30;
    }

    {
        x = 40;
    }

    int y = x + 5;

    public static void main(String[] args) {
        OrderTest obj = new OrderTest();
        System.out.println("x = " + obj.x + ", y = " + obj.y);
    }
}`,
    expect: 'x = 30, y = 45',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('OrderTest obj = new OrderTest();', '<b>Phase 1, defaults.</b> Every field starts at 0 before any line of the class runs.', ['new', 'o', 'OrderTest', { x: '0', y: '0' }], ['call', 'OrderTest()', { this: '@o' }]),
      S('int x = 10;', '<b>Phase 2, top-to-bottom pass.</b> The constructor was called, but its body waits. First Java walks the class from the top, running every field <code>= …</code> and every <code>{ }</code> block it passes.', ['f', 'o', 'x', '10']),
      S('x = 20;', 'First instance block.', ['f', 'o', 'x', '20']),
      S('x = 40;', 'The constructor sits between the two blocks in the file, but it is <b>skipped</b> in this pass. The second block runs next.', ['f', 'o', 'x', '40']),
      S('int y = x + 5;', '<code>y</code> is computed <b>now</b>, from the current x (40).', ['f', 'o', 'y', '45']),
      S('x = 30;', '<b>Phase 3, constructor body</b>, last of all. <code>y</code> does not recompute: it stays 45.', ['f', 'o', 'x', '30']),
      S('OrderTest obj = new OrderTest();', '', ['ret'], ['v', 'obj', '@o']),
      S('System.out.println("x = "', '', ['p', 'x = 30, y = 45'])
    ]
  });

  T('co-gadget', {
    code: code`
public class Gadget {
    String label = printAndReturn("1. Direct field: label");

    public Gadget(String name) {
        System.out.println("4. Constructor: " + label + " -> " + name);
        this.label = name;
    }

    {
        System.out.println("2. First block: label is " + label);
    }

    String model = printAndReturn("3. Direct field: model");

    static String printAndReturn(String msg) {
        System.out.println(msg);
        return "Default";
    }

    public static void main(String[] args) {
        Gadget g = new Gadget("Phone");
        System.out.println("5. Final label: " + g.label);
    }
}`,
    expect: '1. Direct field: label\n2. First block: label is Default\n3. Direct field: model\n4. Constructor: Default -> Phone\n5. Final label: Phone',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Gadget g = new Gadget("Phone");', 'Object made with defaults (both Strings null). The constructor is entered, but its body waits for the top-to-bottom pass.', ['new', 'g', 'Gadget', { label: 'null', model: 'null' }], ['call', 'Gadget(String name)', { this: '@g', name: '"Phone"' }]),
      S('String label = printAndReturn', 'The first field initializer <b>calls a method</b>. That method runs (and prints) right now.', ['call', 'printAndReturn(String msg)', { msg: '"1. Direct field: label"' }]),
      S('System.out.println(msg);', '', ['p', '1. Direct field: label']),
      S('return "Default";', ''),
      S('String label = printAndReturn', 'The returned value goes into <code>label</code>.', ['ret'], ['f', 'g', 'label', '"Default"']),
      S('System.out.println("2. First block', 'Next in the file is the instance block (the constructor is skipped in this pass).', ['p', '2. First block: label is Default']),
      S('String model = printAndReturn', '<code>model</code> is written below the block, so it runs after it.', ['call', 'printAndReturn(String msg)', { msg: '"3. Direct field: model"' }]),
      S('System.out.println(msg);', '', ['p', '3. Direct field: model']),
      S('String model = printAndReturn', '', ['ret'], ['f', 'g', 'model', '"Default"']),
      S('System.out.println("4. Constructor', 'Pass finished → now the constructor body. <code>label</code> still holds "Default"; <code>name</code> is the parameter.', ['p', '4. Constructor: Default -> Phone']),
      S('this.label = name;', '', ['f', 'g', 'label', '"Phone"']),
      S('Gadget g = new Gadget("Phone");', '', ['ret'], ['v', 'g', '@g']),
      S('System.out.println("5. Final label', '', ['p', '5. Final label: Phone'])
    ]
  });

  T('co-fwd', {
    code: code`
public class ForwardRef {
    {
        System.out.println("block 1 sees this.a = " + this.a);
        a = 50;                    // LEGAL: writing a field declared below
        // System.out.println(a);  // COMPILE ERROR: illegal forward reference
    }

    int a = 10;

    {
        System.out.println("block 2 sees a = " + a);
    }

    public static void main(String[] args) {
        System.out.println(new ForwardRef().a);
    }
}`,
    expect: 'block 1 sees this.a = 0\nblock 2 sees a = 10\n10',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('System.out.println(new ForwardRef().a);', 'An anonymous object. No constructor is written, so the default one is used, and it still does the top-to-bottom pass. <code>a</code> starts at 0.', ['new', 'f', 'ForwardRef', { a: '0' }], ['call', 'ForwardRef()', { this: '@f' }]),
      S('block 1 sees', 'Reading <code>a</code> by its bare name here would not compile (it is declared lower down). <code>this.a</code> is allowed and shows the default: 0.', ['p', 'block 1 sees this.a = 0']),
      S('a = 50;', '<b>Writing</b> to a field declared lower down is legal.', ['f', 'f', 'a', '50']),
      S('int a = 10;', 'The declaration comes later in the file, so its <code>= 10</code> runs later and <b>overwrites</b> the 50.', ['f', 'f', 'a', '10']),
      S('block 2 sees', '', ['p', 'block 2 sees a = 10']),
      S('System.out.println(new ForwardRef().a);', 'The object is finished; its <code>a</code> is read once. Nothing keeps the object, so it is garbage right away.', ['ret'], ['p', '10'])
    ]
  });

  T('co-lazy', {
    code: code`
class Helper {
    static int base = load();
    static {
        System.out.println("Helper: static block, base = " + base);
    }
    static int load() {
        System.out.println("Helper: loading base");
        return 7;
    }
}
public class Main {
    static {
        System.out.println("Main: static block 1");
    }
    public static void main(String[] args) {
        System.out.println("main starts");
        System.out.println("base + 1 = " + (Helper.base + 1));
        System.out.println("again: " + Helper.base);
    }
    static {
        System.out.println("Main: static block 2");
    }
}`,
    expect: 'Main: static block 1\nMain: static block 2\nmain starts\nHelper: loading base\nHelper: static block, base = 7\nbase + 1 = 8\nagain: 7',
    steps: [
      S('Main: static block 1', 'Before main can run, the JVM loads the class that <b>contains main</b>. All its static blocks run, top to bottom, before the first line of main.', ['p', 'Main: static block 1']),
      S('Main: static block 2', 'Written <b>below</b> main, but it still runs now, before main.', ['p', 'Main: static block 2']),
      S('public static void main', 'Only now does main start. Helper has <b>not</b> been loaded: nothing has used it yet.', ['call', 'main()']),
      S('System.out.println("main starts");', '', ['p', 'main starts']),
      S('System.out.println("base + 1', '<code>Helper.base</code> is the <b>first use</b> of Helper → load it now. Its statics start at defaults, then run top to bottom.', ['s', 'Helper', 'base', '0'], ['call', 'load()']),
      S('System.out.println("Helper: loading base");', 'A static initializer that calls a method: the method runs (and prints) during loading.', ['p', 'Helper: loading base']),
      S('static int base = load();', '', ['ret'], ['s', 'Helper', 'base', '7']),
      S('System.out.println("Helper: static block', '', ['p', 'Helper: static block, base = 7']),
      S('System.out.println("base + 1', 'Helper is loaded, so the println that triggered loading can finish. Its output comes <b>after</b> Helper’s lines.', ['p', 'base + 1 = 8']),
      S('System.out.println("again', 'Second use: Helper is already loaded. Static blocks never run twice.', ['p', 'again: 7'])
    ]
  });

  T('co-copy', {
    code: code`
public class Point {
    int x, y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public Point(Point other) {     // copy constructor
        this.x = other.x;           // copy other's x into the NEW object
        this.y = other.y;
    }

    public static void main(String[] args) {
        Point p1 = new Point(10, 20);
        Point p2 = new Point(p1);   // a real copy: a second object
        Point p3 = p1;              // NOT a copy: the same object
        p2.x = 99;
        p3.y = 55;
        System.out.println("p1: (" + p1.x + ", " + p1.y + ")");
        System.out.println("p2: (" + p2.x + ", " + p2.y + ")");
        System.out.println(p1 == p2);
        System.out.println(p1 == p3);
    }
}`,
    expect: 'p1: (10, 55)\np2: (99, 20)\nfalse\ntrue',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Point p1 = new Point(10, 20);', 'The original object, #1.', ['new', 'a', 'Point', { x: '0', y: '0' }], ['call', 'Point(int x, int y)', { this: '@a', x: '10', y: '20' }]),
      S('this.x = x;', '', ['f', 'a', 'x', '10']),
      S('this.y = y;', '', ['f', 'a', 'y', '20']),
      S('Point p2 = new Point(p1);', '<code>new</code> makes a <b>brand-new</b> object #2. The argument is a Point, so the copy constructor runs: <code>this</code> = the new object, <code>other</code> = p1’s object.', ['ret'], ['v', 'p1', '@a'], ['new', 'b', 'Point', { x: '0', y: '0' }], ['call', 'Point(Point other)', { this: '@b', other: '@a' }]),
      S('this.x = other.x;', 'Read from #1, write into #2.', ['f', 'b', 'x', '10']),
      S('this.y = other.y;', 'Two objects with equal values, but separate.', ['f', 'b', 'y', '20']),
      S('Point p3 = p1;', 'No <code>new</code>, so no object. Only the <b>arrow</b> is copied: p3 and p1 now point to the same object #1.', ['ret'], ['v', 'p2', '@b'], ['v', 'p3', '@a']),
      S('p2.x = 99;', 'Changes only #2. p1 is not affected.', ['f', 'b', 'x', '99']),
      S('p3.y = 55;', 'p3 <b>is</b> p1’s object, so this changes p1!', ['f', 'a', 'y', '55']),
      S('System.out.println("p1:', 'x kept its 10 (the copy didn’t touch it), but y became 55 through the alias p3.', ['p', 'p1: (10, 55)']),
      S('System.out.println("p2:', '', ['p', 'p2: (99, 20)']),
      S('System.out.println(p1 == p2);', '<code>==</code> on references asks “same object?”. Equal values, different objects → false.', ['p', 'false']),
      S('System.out.println(p1 == p3);', '', ['p', 'true'])
    ]
  });

  T('co-deep', {
    code: code`
class ShallowStudent {
    String name;
    int[] marks;
    ShallowStudent(String name, int[] marks) {
        this.name = name;
        this.marks = marks;
    }
    ShallowStudent(ShallowStudent other) {      // SHALLOW copy
        this.name = other.name;
        this.marks = other.marks;               // copies the arrow, not the array
    }
}
class DeepStudent {
    String name;
    int[] marks;
    DeepStudent(String name, int[] marks) {
        this.name = name;
        this.marks = marks;
    }
    DeepStudent(DeepStudent other) {            // DEEP copy
        this.name = other.name;
        this.marks = other.marks.clone();       // a new array with the same values
    }
}
public class Main {
    public static void main(String[] args) {
        ShallowStudent s1 = new ShallowStudent("Ana", new int[]{80, 90});
        ShallowStudent s2 = new ShallowStudent(s1);
        s2.name = "Ben";
        s2.marks[0] = 0;
        System.out.println(s1.name + " " + s1.marks[0]);

        DeepStudent d1 = new DeepStudent("Cal", new int[]{70, 60});
        DeepStudent d2 = new DeepStudent(d1);
        d2.marks[0] = 0;
        System.out.println(d1.name + " " + d1.marks[0]);

        System.out.println(s1.marks == s2.marks);
        System.out.println(d1.marks == d2.marks);
    }
}`,
    expect: 'Ana 0\nCal 70\ntrue\nfalse',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('ShallowStudent s1 = new ShallowStudent("Ana"', 'The array is created first (it is an argument), then the object.', ['arr', 'A', 'int', ['80', '90']], ['new', 's1o', 'ShallowStudent', { name: 'null', marks: 'null' }], ['call', 'ShallowStudent(String name, int[] marks)', { this: '@s1o', name: '"Ana"', marks: '@A' }]),
      S('this.name = name;@1', '', ['f', 's1o', 'name', '"Ana"']),
      S('this.marks = marks;@1', '', ['f', 's1o', 'marks', '@A']),
      S('ShallowStudent s2 = new ShallowStudent(s1);', 'A new Student object #2, through the copy constructor.', ['ret'], ['v', 's1', '@s1o'], ['new', 's2o', 'ShallowStudent', { name: 'null', marks: 'null' }], ['call', 'ShallowStudent(ShallowStudent other)', { this: '@s2o', other: '@s1o' }]),
      S('this.name = other.name;@1', '', ['f', 's2o', 'name', '"Ana"']),
      S('this.marks = other.marks;', '<b>Shallow copy</b>: this copies the <b>arrow</b>. Look at the heap: two Student objects, but only <b>one</b> marks array, and both point to it.', ['f', 's2o', 'marks', '@A']),
      S('s2.name = "Ben";', 'Re-points s2’s name only. Strings can’t be changed, so sharing a String is harmless.', ['ret'], ['v', 's2', '@s2o'], ['f', 's2o', 'name', '"Ben"']),
      S('s2.marks[0] = 0;', 'This changes the <b>shared</b> array, so s1 sees it too.', ['f', 'A', 0, '0']),
      S('System.out.println(s1.name', 'name is still Ana, but s1’s mark changed: the classic shallow-copy bug.', ['p', 'Ana 0']),
      S('DeepStudent d1 = new DeepStudent("Cal"', '', ['arr', 'B', 'int', ['70', '60']], ['new', 'd1o', 'DeepStudent', { name: 'null', marks: 'null' }], ['call', 'DeepStudent(String name, int[] marks)', { this: '@d1o', name: '"Cal"', marks: '@B' }]),
      S('this.name = name;@2', '', ['f', 'd1o', 'name', '"Cal"']),
      S('this.marks = marks;@2', '', ['f', 'd1o', 'marks', '@B']),
      S('DeepStudent d2 = new DeepStudent(d1);', '', ['ret'], ['v', 'd1', '@d1o'], ['new', 'd2o', 'DeepStudent', { name: 'null', marks: 'null' }], ['call', 'DeepStudent(DeepStudent other)', { this: '@d2o', other: '@d1o' }]),
      S('this.name = other.name;@2', '', ['f', 'd2o', 'name', '"Cal"']),
      S('this.marks = other.marks.clone();', '<b>Deep copy</b>: <code>clone()</code> makes a <b>new array</b> with the same values. Now each Student has its own marks.', ['arr', 'C', 'int', ['70', '60']], ['f', 'd2o', 'marks', '@C']),
      S('d2.marks[0] = 0;', 'Changes only d2’s own array.', ['ret'], ['v', 'd2', '@d2o'], ['f', 'C', 0, '0']),
      S('System.out.println(d1.name', 'd1 is untouched.', ['p', 'Cal 70']),
      S('System.out.println(s1.marks == s2.marks);', 'Same array object → true.', ['p', 'true']),
      S('System.out.println(d1.marks == d2.marks);', 'Two array objects → false.', ['p', 'false'])
    ]
  });

  T('co-this-shadow', {
    code: code`
public class Box {
    int width = 10;
    int height;

    public Box(int width, int height) {
        width = width;          // BUG: parameter = parameter
        this.height = height;   // OK: field = parameter
    }

    public static void main(String[] args) {
        Box b = new Box(50, 20);
        System.out.println("width = " + b.width + ", height = " + b.height);
    }
}`,
    expect: 'width = 10, height = 20',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Box b = new Box(50, 20);', 'Look at the stack: the constructor frame has its own <code>width</code> and <code>height</code> (the parameters). The object on the heap has a different <code>width</code> and <code>height</code> (the fields).', ['new', 'b', 'Box', { width: '0', height: '0' }], ['call', 'Box(int width, int height)', { this: '@b', width: '50', height: '20' }]),
      S('int width = 10;', 'Field initializer runs before the constructor body.', ['f', 'b', 'width', '10']),
      S('width = width;', 'Inside the constructor, a bare <code>width</code> means the <b>parameter</b> (the closest one). So this copies the parameter into itself. The field is untouched: still 10.', ['v', 'width', '50']),
      S('this.height = height;', '<code>this.height</code> follows the <code>this</code> arrow to the object’s field.', ['f', 'b', 'height', '20']),
      S('Box b = new Box(50, 20);', '', ['ret'], ['v', 'b', '@b']),
      S('System.out.println("width = "', '', ['p', 'width = 10, height = 20'])
    ]
  });

  T('co-this-chain', {
    code: code`
public class Ticket {
    String event;
    int price;

    {
        System.out.println("0. instance block (runs once)");
    }

    public Ticket() {
        this("Concert");
        System.out.println("3. No-arg constructor finished");
    }

    public Ticket(String event) {
        this(event, 50);
        System.out.println("2. 1-arg constructor finished");
    }

    public Ticket(String event, int price) {
        this.event = event;
        this.price = price;
        System.out.println("1. 2-arg constructor finished: " + this.event + " ($" + this.price + ")");
    }

    public static void main(String[] args) {
        Ticket t = new Ticket();
    }
}`,
    expect: '0. instance block (runs once)\n1. 2-arg constructor finished: Concert ($50)\n2. 1-arg constructor finished\n3. No-arg constructor finished',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Ticket t = new Ticket();', 'ONE object is created. Every constructor in the chain works on this same object (same <code>this</code>).', ['new', 't', 'Ticket', { event: 'null', price: '0' }], ['call', 'Ticket()', { this: '@t' }]),
      S('this("Concert");', '<code>this(...)</code> is line 1, so Ticket() pauses here and calls Ticket(String). Watch the stack grow.', ['call', 'Ticket(String event)', { this: '@t', event: '"Concert"' }]),
      S('this(event, 50);', 'Paused again: jump to Ticket(String, int).', ['call', 'Ticket(String event, int price)', { this: '@t', event: '"Concert"', price: '50' }]),
      S('System.out.println("0. instance block', 'This constructor does <b>not</b> start with <code>this(...)</code>, so the instance blocks and field initializers run <b>here</b>, once, before its body.', ['p', '0. instance block (runs once)']),
      S('this.event = event;', '', ['f', 't', 'event', '"Concert"']),
      S('this.price = price;', '', ['f', 't', 'price', '50']),
      S('System.out.println("1.', 'The deepest constructor finishes first…', ['p', '1. 2-arg constructor finished: Concert ($50)']),
      S('System.out.println("2.', '…then control returns to Ticket(String), which continues after its this(...) line…', ['ret'], ['p', '2. 1-arg constructor finished']),
      S('System.out.println("3.', '…then back to Ticket(), the one <code>new</code> called. The outermost constructor prints <b>last</b>.', ['ret'], ['p', '3. No-arg constructor finished']),
      S('Ticket t = new Ticket();', '', ['ret'], ['v', 't', '@t'])
    ]
  });

  T('co-this-pass', {
    code: code`
class Printer {
    static void printDetails(Student s) {
        System.out.println("Student ID: " + s.id);
    }
}
public class Student {
    int id;

    public Student(int id) {
        this.id = id;
    }

    void register() {
        Printer.printDetails(this);
    }

    public static void main(String[] args) {
        Student s1 = new Student(101);
        Student s2 = new Student(202);
        s1.register();
        s2.register();
    }
}`,
    expect: 'Student ID: 101\nStudent ID: 202',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Student s1 = new Student(101);', '', ['new', 's1', 'Student', { id: '0' }], ['call', 'Student(int id)', { this: '@s1', id: '101' }]),
      S('this.id = id;', '', ['f', 's1', 'id', '101']),
      S('Student s2 = new Student(202);', '', ['ret'], ['v', 's1', '@s1'], ['new', 's2', 'Student', { id: '0' }], ['call', 'Student(int id)', { this: '@s2', id: '202' }]),
      S('this.id = id;', '', ['f', 's2', 'id', '202']),
      S('s1.register();', 'Calling through <code>s1</code> → inside register(), <code>this</code> is a copy of s1’s arrow.', ['ret'], ['v', 's2', '@s2'], ['call', 'register()', { this: '@s1' }]),
      S('Printer.printDetails(this);', 'The object passes <b>itself</b>: the parameter <code>s</code> gets the value of <code>this</code>, the arrow to #1.', ['call', 'printDetails(Student s)', { s: '@s1' }]),
      S('System.out.println("Student ID', '', ['p', 'Student ID: 101']),
      S('s2.register();', 'Same method, different object: now <code>this</code> = s2.', ['ret'], ['ret'], ['call', 'register()', { this: '@s2' }]),
      S('Printer.printDetails(this);', '', ['call', 'printDetails(Student s)', { s: '@s2' }]),
      S('System.out.println("Student ID', '', ['p', 'Student ID: 202']),
      S('s2.register();', '', ['ret'], ['ret'])
    ]
  });

  T('co-this-return', {
    code: code`
public class Counter {
    int count = 0;

    Counter add(int n) {
        this.count += n;
        return this;
    }

    Counter multiply(int n) {
        this.count *= n;
        return this;
    }

    public static void main(String[] args) {
        Counter c = new Counter();
        c.add(5).multiply(3).add(2);
        System.out.println("Final count: " + c.count);
    }
}`,
    expect: 'Final count: 17',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Counter c = new Counter();', '', ['new', 'c', 'Counter', { count: '0' }], ['v', 'c', '@c']),
      S('c.add(5).multiply(3).add(2);', 'A chain is read <b>left to right</b>. First <code>c.add(5)</code>.', ['call', 'add(int n)', { this: '@c', n: '5' }]),
      S('this.count += n;', '', ['f', 'c', 'count', '5']),
      S('return this;', 'The method returns <code>this</code>, the arrow to the <b>same</b> object (shown as ↩).', ['v', '↩ returns', '@c']),
      S('c.add(5).multiply(3).add(2);', '<code>c.add(5)</code> has become “the object c points to”, so the next call is <code>(that object).multiply(3)</code>.', ['ret'], ['call', 'multiply(int n)', { this: '@c', n: '3' }]),
      S('this.count *= n;', '', ['f', 'c', 'count', '15']),
      S('return this;@2', '', ['v', '↩ returns', '@c']),
      S('c.add(5).multiply(3).add(2);', 'Last link: <code>.add(2)</code>, still on the same object.', ['ret'], ['call', 'add(int n)', { this: '@c', n: '2' }]),
      S('this.count += n;', '', ['f', 'c', 'count', '17']),
      S('return this;', 'The final returned arrow is simply ignored.', ['v', '↩ returns', '@c']),
      S('System.out.println("Final count', 'Only one object existed all along: 0 → 5 → 15 → 17.', ['ret'], ['p', 'Final count: 17'])
    ]
  });

  T('co-this-method', {
    code: code`
public class Account {
    String owner;
    double balance;

    public Account(String owner, double balance) {
        this.owner = owner;
        this.balance = balance;
    }

    void addBonus() {
        this.balance += 50; // adds 50 to WHICHEVER object called the method
    }

    void showSummary() {
        this.addBonus();    // calls addBonus() on the SAME object
        System.out.println(this.owner + "'s balance: " + this.balance);
    }

    public static void main(String[] args) {
        Account acc1 = new Account("Alice", 100);
        Account acc2 = new Account("Bob", 500);

        acc1.showSummary(); // inside showSummary(), this = acc1
        acc2.showSummary(); // inside showSummary(), this = acc2
    }
}`,
    expect: "Alice's balance: 150.0\nBob's balance: 550.0",
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Account acc1 = new Account("Alice", 100);', 'The int 100 is passed to a double parameter, so it becomes 100.0.', ['new', 'a1', 'Account', { owner: 'null', balance: '0.0' }], ['call', 'Account(String owner, double balance)', { this: '@a1', owner: '"Alice"', balance: '100.0' }]),
      S('this.owner = owner;', '', ['f', 'a1', 'owner', '"Alice"']),
      S('this.balance = balance;', '', ['f', 'a1', 'balance', '100.0']),
      S('Account acc2 = new Account("Bob", 500);', 'Two separate objects, each with its own owner and balance.', ['ret'], ['v', 'acc1', '@a1'], ['new', 'a2', 'Account', { owner: 'null', balance: '0.0' }], ['call', 'Account(String owner, double balance)', { this: '@a2', owner: '"Bob"', balance: '500.0' }]),
      S('this.owner = owner;', '', ['f', 'a2', 'owner', '"Bob"']),
      S('this.balance = balance;', '', ['f', 'a2', 'balance', '500.0']),
      S('acc1.showSummary();', 'Called through acc1, so inside showSummary() <code>this</code> points to Alice’s object.', ['ret'], ['v', 'acc2', '@a2'], ['call', 'showSummary()', { this: '@a1' }]),
      S('this.addBonus();', '“Call addBonus() on <b>the object this points to</b>”, Alice’s. The new frame gets the same <code>this</code>. Writing plain <code>addBonus();</code> would do exactly the same.', ['call', 'addBonus()', { this: '@a1' }]),
      S('this.balance += 50;', 'Only Alice’s balance changes: 100 → 150. Bob’s is still 500.', ['f', 'a1', 'balance', '150.0']),
      S('System.out.println(this.owner', '', ['ret'], ['p', "Alice's balance: 150.0"]),
      S('acc2.showSummary();', 'Same method, different object: now <code>this</code> = acc2 (Bob).', ['ret'], ['call', 'showSummary()', { this: '@a2' }]),
      S('this.addBonus();', 'So this time the bonus goes to <b>Bob</b>.', ['call', 'addBonus()', { this: '@a2' }]),
      S('this.balance += 50;', 'Bob: 500 → 550. Easy to miss: every showSummary() call adds a bonus to its own object.', ['f', 'a2', 'balance', '550.0']),
      S('System.out.println(this.owner', 'Each object got exactly one bonus.', ['ret'], ['p', "Bob's balance: 550.0"]),
      S('acc2.showSummary();', '', ['ret'])
    ]
  });

  // Visualiser for past question Fall 2017 Q2 (Time / timeSwap), focused on the swap and toString().
  T('pv-time', {
    intro: 'The swap part of the question, plus toString(). The add() overloads are left out: they don’t involve references.',
    code: code`
class Time {
    private int hour, minute, second;

    public Time() { this(0, 0, 0); }
    public Time(int hour, int minute) { this(hour, minute, 0); }
    public Time(int hour, int minute, int second) {
        this.hour = hour;
        this.minute = minute;
        this.second = second;
    }

    public static void wrongSwap(Time a, Time b) {
        Time tmp = a;
        a = b;
        b = tmp;
    }

    public static void swap(Time a, Time b) {
        int h = a.hour, m = a.minute, s = a.second;
        a.hour = b.hour; a.minute = b.minute; a.second = b.second;
        b.hour = h;      b.minute = m;        b.second = s;
    }

    @Override
    public String toString() {
        int h12 = hour % 12 == 0 ? 12 : hour % 12;
        String ampm = hour < 12 ? "AM" : "PM";
        return String.format("%02d:%02d:%02d %s", h12, minute, second, ampm);
    }
}
public class TimeTest {
    static void timeSwap(Time a, Time b) { Time.swap(a, b); }

    public static void main(String[] args) {
        Time t1 = new Time();
        Time t3 = new Time(23, 11, 12);
        System.out.println(t1);
        System.out.println(t3);
        Time.wrongSwap(t1, t3);
        System.out.println("After wrong swap: " + t1);
        timeSwap(t1, t3);
        System.out.println("After swap: " + t1);
        System.out.println("            " + t3);
    }
}`,
    expect: '12:00:00 AM\n11:11:12 PM\nAfter wrong swap: 12:00:00 AM\nAfter swap: 11:11:12 PM\n            12:00:00 AM',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Time t1 = new Time();', '', ['new', 'a', 'Time', { hour: '0', minute: '0', second: '0' }], ['call', 'Time()', { this: '@a' }]),
      S('public Time() { this(0, 0, 0); }', 'The no-arg constructor chains to the 3-arg one with zeros.', ['call', 'Time(int hour, int minute, int second)', { this: '@a', hour: '0', minute: '0', second: '0' }]),
      S('this.second = second;', 'All three fields are set to 0 (midnight).'),
      S('Time t3 = new Time(23, 11, 12);', '', ['ret'], ['ret'], ['v', 't1', '@a'], ['new', 'b', 'Time', { hour: '0', minute: '0', second: '0' }], ['call', 'Time(int hour, int minute, int second)', { this: '@b', hour: '23', minute: '11', second: '12' }]),
      S('this.hour = hour;', '', ['f', 'b', 'hour', '23']),
      S('this.minute = minute;', '', ['f', 'b', 'minute', '11']),
      S('this.second = second;', '', ['f', 'b', 'second', '12']),
      S('System.out.println(t1);', '<code>println(object)</code> calls the object’s <code>toString()</code> automatically.', ['ret'], ['v', 't3', '@b'], ['call', 'toString()', { this: '@a' }]),
      S('int h12 = hour % 12 == 0 ? 12 : hour % 12;', 'hour is 0, and 0 % 12 == 0, so the 12-hour clock shows 12.', ['v', 'h12', '12']),
      S('String ampm = hour < 12 ? "AM" : "PM";', '', ['v', 'ampm', '"AM"']),
      S('return String.format(', '<code>%02d</code> pads to two digits: 0 → "00".', ['ret'], ['p', '12:00:00 AM']),
      S('System.out.println(t3);', 'Same for t3: 23 % 12 = 11, and 23 ≥ 12 → PM.', ['p', '11:11:12 PM']),
      S('Time.wrongSwap(t1, t3);', 'First the <b>wrong</b> way. a and b get copies of the two arrows.', ['call', 'wrongSwap(Time a, Time b)', { a: '@a', b: '@b' }]),
      S('Time tmp = a;', '', ['v', 'tmp', '@a']),
      S('a = b;', 'Only the local arrows move…', ['v', 'a', '@b']),
      S('b = tmp;', '…and t1, t3 in main never notice.', ['v', 'b', '@a']),
      S('System.out.println("After wrong swap', 'Nothing changed: t1 is still midnight.', ['ret'], ['p', 'After wrong swap: 12:00:00 AM']),
      S('timeSwap(t1, t3);', 'main calls <code>timeSwap</code> with no prefix, so it must be a <b>static</b> method of TimeTest. It hands the arrows on to Time.swap.', ['call', 'timeSwap(Time a, Time b)', { a: '@a', b: '@b' }]),
      S('Time.swap(a, b);', '', ['call', 'swap(Time a, Time b)', { a: '@a', b: '@b' }]),
      S('int h = a.hour, m = a.minute, s = a.second;', 'The <b>right</b> way: save object #1’s field values…', ['v', 'h', '0'], ['v', 'm', '0'], ['v', 's', '0']),
      S('a.hour = b.hour;', '…copy #2’s values into #1 (<b>mutation</b> through the arrow, so main sees it)…', ['f', 'a', 'hour', '23'], ['f', 'a', 'minute', '11'], ['f', 'a', 'second', '12']),
      S('b.hour = h;', '…and the saved values into #2. The arrows never moved; the <b>contents</b> were swapped. Private fields are fine here because swap is inside Time.', ['f', 'b', 'hour', '0'], ['f', 'b', 'minute', '0'], ['f', 'b', 'second', '0']),
      S('System.out.println("After swap: "', '', ['ret'], ['ret'], ['p', 'After swap: 11:11:12 PM']),
      S('System.out.println("            "', '', ['p', '            12:00:00 AM'])
    ]
  });

  T('pv-prim', {
    code: code`
public class PrimitivePass {
    static void tryToChange(int num) {
        num = 99;   // modifies ONLY the local copy 'num'
    }

    public static void main(String[] args) {
        int x = 10;
        tryToChange(x);
        System.out.println("x = " + x);
    }
}`,
    expect: 'x = 10',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('int x = 10;', 'A primitive variable’s box holds the <b>value itself</b>.', ['v', 'x', '10']),
      S('tryToChange(x);', 'A new frame with its own box <code>num</code>. Java copies what is inside x, the number 10, into it.', ['call', 'tryToChange(int num)', { num: '10' }]),
      S('num = 99;', 'Changes the copy. Look at main’s frame: x is still 10.', ['v', 'num', '99']),
      S('System.out.println("x = "', 'The method’s frame (and num) is gone. x was never touched.', ['ret'], ['p', 'x = 10'])
    ]
  });

  T('pv-dog', {
    code: code`
class Dog {
    String name;
    Dog(String name) { this.name = name; }
}

public class ReferencePass {
    static void mutate(Dog d) {
        d.name = "Max";             // follows the copied address -> changes the shared Dog
    }

    static void reassign(Dog d) {
        d = new Dog("Rocky");       // points the LOCAL d at a new Dog -> original unaffected
    }

    public static void main(String[] args) {
        Dog myDog = new Dog("Buddy");

        mutate(myDog);
        System.out.println("After mutate:   " + myDog.name);

        reassign(myDog);
        System.out.println("After reassign: " + myDog.name);
    }
}`,
    expect: 'After mutate:   Max\nAfter reassign: Max',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Dog myDog = new Dog("Buddy");', 'The Dog lives on the heap (#1). myDog holds only its <b>address</b>: the arrow.', ['new', 'd1', 'Dog', { name: '"Buddy"' }], ['v', 'myDog', '@d1']),
      S('mutate(myDog);', 'Java copies what is in myDog, the <b>address</b> of #1, into the parameter d. Two arrows, <b>one</b> Dog.', ['call', 'mutate(Dog d)', { d: '@d1' }]),
      S('d.name = "Max";', '<b>Action A, mutating</b>: follow d’s arrow and change the object. It is the same object myDog points to.', ['f', 'd1', 'name', '"Max"']),
      S('System.out.println("After mutate:', 'main sees the change.', ['ret'], ['p', 'After mutate:   Max']),
      S('reassign(myDog);', 'Again a copy of the address of #1.', ['call', 'reassign(Dog d)', { d: '@d1' }]),
      S('d = new Dog("Rocky");', '<b>Action B, reassigning</b>: a new Dog #2, and only the <b>local</b> d now points to it. main’s myDog still holds the address of #1.', ['new', 'd2', 'Dog', { name: '"Rocky"' }], ['v', 'd', '@d2']),
      S('System.out.println("After reassign:', 'reassign() returned and its d disappeared, so Rocky is now unreachable (garbage). myDog.name is still Max.', ['ret'], ['p', 'After reassign: Max'])
    ]
  });

  T('pv-swap', {
    code: code`
class Dog {
    String name;
    Dog(String name) { this.name = name; }
}

public class SwapTrap {
    static void swap(Dog a, Dog b) {
        Dog temp = a;
        a = b;
        b = temp;
    }

    public static void main(String[] args) {
        Dog d1 = new Dog("Rex");
        Dog d2 = new Dog("Spot");

        swap(d1, d2);

        System.out.println("d1 = " + d1.name + ", d2 = " + d2.name);
    }
}`,
    expect: 'd1 = Rex, d2 = Spot',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Dog d1 = new Dog("Rex");', '', ['new', 'r', 'Dog', { name: '"Rex"' }], ['v', 'd1', '@r']),
      S('Dog d2 = new Dog("Spot");', '', ['new', 's', 'Dog', { name: '"Spot"' }], ['v', 'd2', '@s']),
      S('swap(d1, d2);', 'a and b are <b>copies</b> of d1’s and d2’s arrows.', ['call', 'swap(Dog a, Dog b)', { a: '@r', b: '@s' }]),
      S('Dog temp = a;', '', ['v', 'temp', '@r']),
      S('a = b;', 'Only the local a moves. main’s d1 still points to Rex.', ['v', 'a', '@s']),
      S('b = temp;', 'a and b are swapped… but they are about to disappear. d1 and d2 never moved.', ['v', 'b', '@r']),
      S('System.out.println("d1 = "', 'If Java were pass-by-reference this would print Spot, Rex. It doesn’t: the swap only swapped the local copies.', ['ret'], ['p', 'd1 = Rex, d2 = Spot'])
    ]
  });

  T('pv-immutable', {
    code: code`
public class Immutable {
    static void changeText(String s) {
        s = s + " World";   // builds a NEW String and re-points only the local s
    }

    static void addOne(Integer n) {
        n = n + 1;          // a NEW Integer, again only in the local n
    }

    public static void main(String[] args) {
        String text = "Hello";
        changeText(text);
        System.out.println(text);

        Integer count = 5;
        addOne(count);
        System.out.println(count);
    }
}`,
    expect: 'Hello\n5',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('String text = "Hello";', '', ['v', 'text', '"Hello"']),
      S('changeText(text);', 's gets a copy of text’s reference to "Hello".', ['call', 'changeText(String s)', { s: '"Hello"' }]),
      S('s = s + " World";', 'A String can’t be changed, so <code>+</code> builds a <b>new</b> String, and <code>s = …</code> is a reassignment: only the local s points to it.', ['v', 's', '"Hello World"']),
      S('System.out.println(text);', '', ['ret'], ['p', 'Hello']),
      S('Integer count = 5;', 'Wrapper objects (Integer, Double…) are immutable too.', ['v', 'count', '5']),
      S('addOne(count);', '', ['call', 'addOne(Integer n)', { n: '5' }]),
      S('n = n + 1;', '<code>n + 1</code> unboxes, adds, and boxes a <b>new</b> Integer 6 into the local n.', ['v', 'n', '6']),
      S('System.out.println(count);', 'There is no method that changes a String or Integer in place, so passing one can never change the caller’s value.', ['ret'], ['p', '5'])
    ]
  });

  T('co-st-emp', {
    code: code`
public class Employee {
    String name;                        // instance: a separate copy per object
    int empId;                          // instance: a separate copy per object
    static String company = "TechCorp"; // static: ONE shared copy for all objects
    static int count = 0;               // static counter shared by all objects

    public Employee(String name) {
        this.name = name;
        count++;                        // increments the single shared counter
        this.empId = count;             // copies its current value into this object
    }

    void display() {
        System.out.println(empId + " | " + name + " | " + company);
    }

    public static void main(String[] args) {
        System.out.println("Initial count: " + Employee.count);

        Employee e1 = new Employee("Alice");
        Employee e2 = new Employee("Bob");

        e1.company = "NextGenAI";       // changes it for ALL objects

        e1.display();
        e2.display();
        System.out.println("Total employees: " + Employee.count);
    }
}`,
    expect: 'Initial count: 0\n1 | Alice | NextGenAI\n2 | Bob | NextGenAI\nTotal employees: 2',
    steps: [
      S('static String company = "TechCorp";', 'Employee contains main, so the JVM loads it <b>before</b> main runs. Static variables are created once, in the class’s own area, not inside any object.', ['s', 'Employee', 'company', '"TechCorp"']),
      S('static int count = 0;', '', ['s', 'Employee', 'count', '0']),
      S('public static void main', 'No Employee object exists yet…', ['call', 'main()']),
      S('System.out.println("Initial count: "', '…but static variables can already be used, through the class name.', ['p', 'Initial count: 0']),
      S('Employee e1 = new Employee("Alice");', 'The object gets only the <b>instance</b> fields: name and empId.', ['new', 'a', 'Employee', { name: 'null', empId: '0' }], ['call', 'Employee(String name)', { this: '@a', name: '"Alice"' }]),
      S('this.name = name;', '', ['f', 'a', 'name', '"Alice"']),
      S('count++;', 'One shared counter: 0 → 1.', ['s', 'Employee', 'count', '1']),
      S('this.empId = count;', 'The object keeps its <b>own copy</b> of the current number.', ['f', 'a', 'empId', '1']),
      S('Employee e2 = new Employee("Bob");', '', ['ret'], ['v', 'e1', '@a'], ['new', 'b', 'Employee', { name: 'null', empId: '0' }], ['call', 'Employee(String name)', { this: '@b', name: '"Bob"' }]),
      S('this.name = name;', '', ['f', 'b', 'name', '"Bob"']),
      S('count++;', 'The same counter Alice’s constructor used: 1 → 2.', ['s', 'Employee', 'count', '2']),
      S('this.empId = count;', '', ['f', 'b', 'empId', '2']),
      S('e1.company = "NextGenAI";', 'Written through e1, but <code>company</code> is static: there is only one, so this changes it for <b>every</b> Employee. (Better style: <code>Employee.company</code>.)', ['ret'], ['v', 'e2', '@b'], ['s', 'Employee', 'company', '"NextGenAI"']),
      S('e1.display();', '', ['call', 'display()', { this: '@a' }]),
      S('System.out.println(empId', 'empId and name come from <b>this</b> object; company comes from the shared box.', ['p', '1 | Alice | NextGenAI']),
      S('e2.display();', '', ['ret'], ['call', 'display()', { this: '@b' }]),
      S('System.out.println(empId', 'Bob never touched company, yet he sees NextGenAI too.', ['p', '2 | Bob | NextGenAI']),
      S('System.out.println("Total employees: "', '', ['ret'], ['p', 'Total employees: 2'])
    ]
  });

  T('co-st-calc', {
    code: code`
public class Calculator {
    int instanceVal = 10;           // one copy per object
    static int staticVal = 20;      // one copy, shared

    static int add(int a, int b) {
        System.out.println(staticVal);         // OK: static using static
        // System.out.println(instanceVal);    // ERROR: non-static variable cannot be referenced from a static context
        // display();                          // ERROR: non-static method cannot be referenced from a static context
        // System.out.println(this.staticVal); // ERROR: non-static variable this cannot be referenced from a static context

        Calculator c = new Calculator();       // OK: workaround: get an object first
        System.out.println("Via object: " + c.instanceVal);
        return a + b;
    }

    void display() {
        System.out.println(instanceVal);       // OK: instance using instance
        System.out.println(staticVal);         // OK: instance using static
        System.out.println(add(2, 3));         // OK: instance calling static
    }

    public static void main(String[] args) {
        int sum = Calculator.add(5, 7);        // called through the class name, no object
        System.out.println("Sum: " + sum);
    }
}`,
    expect: '20\nVia object: 10\nSum: 12',
    steps: [
      S('static int staticVal = 20;', 'The class loads before main: only the static variable is created. instanceVal doesn’t exist yet: it lives inside objects, and there are none.', ['s', 'Calculator', 'staticVal', '20']),
      S('public static void main', '', ['call', 'main()']),
      S('int sum = Calculator.add(5, 7);', 'A static method is called through the class. Look at the new frame: there is <b>no <code>this</code></b>, because no object is involved.', ['call', 'add(int a, int b)', { a: '5', b: '7' }]),
      S('System.out.println(staticVal);@1', 'Static reading static: fine.', ['p', '20']),
      S('// System.out.println(instanceVal);', 'These three lines would not compile. instanceVal and display() mean <code>this.instanceVal</code> and <code>this.display()</code>, and a static method has no <code>this</code>.'),
      S('Calculator c = new Calculator();', 'The workaround: make (or receive) an object, then use it explicitly.', ['new', 'o', 'Calculator', { instanceVal: '10' }], ['v', 'c', '@o']),
      S('System.out.println("Via object: "', '', ['p', 'Via object: 10']),
      S('return a + b;', '', ['ret'], ['v', 'sum', '12']),
      S('System.out.println("Sum: "', 'display() is never called here. It is shown to prove that an <b>instance</b> method may use everything: instance fields, static fields and static methods.', ['p', 'Sum: 12'])
    ]
  });

  T('co-st-null', {
    code: code`
public class NullStaticTrap {
    static String msg = "Hello Static!";
    String name = "instance";

    static void greet() {
        System.out.println("Method called on null reference!");
    }

    public static void main(String[] args) {
        NullStaticTrap obj = null;

        System.out.println(obj.msg);   // no NullPointerException!
        obj.greet();                   // no NullPointerException!
        // System.out.println(obj.name);  // NullPointerException: an instance field needs an object
    }
}`,
    expect: 'Hello Static!\nMethod called on null reference!',
    steps: [
      S('static String msg', '', ['s', 'NullStaticTrap', 'msg', '"Hello Static!"']),
      S('public static void main', '', ['call', 'main()']),
      S('NullStaticTrap obj = null;', 'obj points to <b>no object</b>.', ['v', 'obj', 'null']),
      S('System.out.println(obj.msg);', 'msg is static, so the compiler rewrites <code>obj.msg</code> as <code>NullStaticTrap.msg</code>. It uses only the <b>declared type</b> of obj and never looks at the object, so null doesn’t matter.', ['p', 'Hello Static!']),
      S('obj.greet();', 'Same for a static method: really <code>NullStaticTrap.greet()</code>.', ['p', 'Method called on null reference!']),
      S('// System.out.println(obj.name);', '<code>name</code> is an <b>instance</b> field, so it must be read from the object obj points to. There is none: this line would throw NullPointerException.')
    ]
  });

  T('co-st-order', {
    code: code`
public class StaticOrder {
    static int a = 10;

    static {
        a = a * 2;
        b = 50;          // legal: WRITING a static declared below
        // a = b;        // illegal forward reference: READING it is not allowed
    }

    static int b = 20;   // runs after the block: overwrites 50 with 20

    public static void main(String[] args) {
        System.out.println("a = " + a + ", b = " + b);
    }
}`,
    expect: 'a = 20, b = 20',
    steps: [
      S('public class StaticOrder {', 'Class loading: every static variable gets its default value first (a = 0, b = 0)…', ['s', 'StaticOrder', 'a', '0'], ['s', 'StaticOrder', 'b', '0']),
      S('static int a = 10;', '…then static initializers and static blocks run <b>once, top to bottom</b>.', ['s', 'StaticOrder', 'a', '10']),
      S('a = a * 2;', '', ['s', 'StaticOrder', 'a', '20']),
      S('b = 50;', 'b is declared further down, but it already exists (with 0), so assigning it is allowed.', ['s', 'StaticOrder', 'b', '50']),
      S('static int b = 20;', 'The initializer comes later in the file, so it runs later and <b>overwrites</b> 50.', ['s', 'StaticOrder', 'b', '20']),
      S('public static void main', 'Only now does main start.', ['call', 'main()']),
      S('System.out.println("a = "', '', ['p', 'a = 20, b = 20'])
    ]
  });

  T('co-static', {
    code: code`
class Asset {
    static int nextId = 1001;
    static int count = 0;
    int id;
    String name;

    Asset(String name) {
        this.name = name;
        id = nextId++;
        count++;
    }

    void rename(String name) {
        this.name = name;
        this.count += 10;   // still the ONE static count
    }
}
public class Main {
    public static void main(String[] args) {
        Asset a1 = new Asset("Gold");
        Asset a2 = new Asset("Oil");
        a2.rename("Gas");
        System.out.println(a1.id + " " + a2.id + " " + Asset.nextId);
        System.out.println(a1.count + " " + a2.count + " " + Asset.count);
    }
}`,
    expect: '1001 1002 1003\n12 12 12',
    steps: [
      S('public static void main', 'Asset is not loaded yet.', ['call', 'main()']),
      S('Asset a1 = new Asset("Gold");', 'First use of Asset → the class loads. Its static variables are created <b>once</b>, in the static area, not inside any object.', ['s', 'Asset', 'nextId', '1001'], ['s', 'Asset', 'count', '0']),
      S('Asset a1 = new Asset("Gold");', 'The object holds only the <b>instance</b> fields (id, name).', ['new', 'a1', 'Asset', { id: '0', name: 'null' }], ['call', 'Asset(String name)', { this: '@a1', name: '"Gold"' }]),
      S('this.name = name;', '', ['f', 'a1', 'name', '"Gold"']),
      S('id = nextId++;', 'Post-increment: <code>id</code> gets the <b>old</b> value (1001), then nextId goes up to 1002.', ['f', 'a1', 'id', '1001'], ['s', 'Asset', 'nextId', '1002']),
      S('count++;', '', ['s', 'Asset', 'count', '1']),
      S('Asset a2 = new Asset("Oil");', 'Second object: the class is already loaded, so no static setup again.', ['ret'], ['v', 'a1', '@a1'], ['new', 'a2', 'Asset', { id: '0', name: 'null' }], ['call', 'Asset(String name)', { this: '@a2', name: '"Oil"' }]),
      S('this.name = name;', '', ['f', 'a2', 'name', '"Oil"']),
      S('id = nextId++;', 'This is the auto-ID pattern: each object gets the next number.', ['f', 'a2', 'id', '1002'], ['s', 'Asset', 'nextId', '1003']),
      S('count++;', '', ['s', 'Asset', 'count', '2']),
      S('a2.rename("Gas");', '', ['ret'], ['v', 'a2', '@a2'], ['call', 'rename(String name)', { this: '@a2', name: '"Gas"' }]),
      S('this.name = name;@2', '', ['f', 'a2', 'name', '"Gas"']),
      S('this.count += 10;', '<code>this.count</code> looks like an object field, but <code>count</code> is static, so this is the <b>single shared</b> count.', ['s', 'Asset', 'count', '12']),
      S('System.out.println(a1.id', '', ['ret'], ['p', '1001 1002 1003']),
      S('System.out.println(a1.count', '<code>a1.count</code>, <code>a2.count</code> and <code>Asset.count</code> all name the same box.', ['p', '12 12 12'])
    ]
  });

  T('co-swap', {
    code: code`
class Point {
    int x;
    Point(int x) { this.x = x; }
}
public class Main {
    static void swapRefs(Point a, Point b) {
        Point t = a;
        a = b;
        b = t;
    }
    static void swapFields(Point a, Point b) {
        int t = a.x;
        a.x = b.x;
        b.x = t;
    }
    public static void main(String[] args) {
        Point p = new Point(1);
        Point q = new Point(2);
        swapRefs(p, q);
        System.out.println(p.x + " " + q.x);
        swapFields(p, q);
        System.out.println(p.x + " " + q.x);
    }
}`,
    expect: '1 2\n2 1',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Point p = new Point(1);', '', ['new', 'P1', 'Point', { x: '1' }], ['v', 'p', '@P1']),
      S('Point q = new Point(2);', '', ['new', 'P2', 'Point', { x: '2' }], ['v', 'q', '@P2']),
      S('swapRefs(p, q);', 'The parameters <code>a</code> and <code>b</code> get <b>copies</b> of main’s arrows.', ['call', 'swapRefs(Point a, Point b)', { a: '@P1', b: '@P2' }]),
      S('Point t = a;', '', ['v', 't', '@P1']),
      S('a = b;', 'Moves the method’s own arrow <code>a</code>. main’s <code>p</code> does not move.', ['v', 'a', '@P2']),
      S('b = t;', 'The copies are swapped… and they are about to disappear with this frame.', ['v', 'b', '@P1']),
      S('System.out.println(p.x + " " + q.x);', 'Frame gone. main’s p and q never moved: nothing was swapped.', ['ret'], ['p', '1 2']),
      S('swapFields(p, q);', 'Same arrows copied in again.', ['call', 'swapFields(Point a, Point b)', { a: '@P1', b: '@P2' }]),
      S('int t = a.x;', '', ['v', 't', '1']),
      S('a.x = b.x;', 'This time we follow the arrow and change the <b>object</b>. main sees it.', ['f', 'P1', 'x', '2']),
      S('b.x = t;', '', ['f', 'P2', 'x', '1']),
      S('System.out.println(p.x + " " + q.x);@2', 'The objects’ contents were swapped. This is the only kind of swap that works.', ['ret'], ['p', '2 1'])
    ]
  });

  T('co-rotate', {
    code: code`
class Wizard {
    String name;
    Wizard(String name) { this.name = name; }
}
public class Main {
    public static void main(String[] args) {
        Wizard w1 = new Wizard("Ana");
        Wizard w2 = new Wizard("Ben");
        Wizard w3 = new Wizard("Cal");
        new Wizard("Dot");
        w1 = w2;
        w2 = w3;
        w3 = w1;
        System.out.println(w1.name + " " + w2.name + " " + w3.name);
    }
}`,
    expect: 'Ben Cal Ben',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Wizard w1 = new Wizard("Ana");', 'Number every object as you create it: #1, #2, …', ['new', 'a', 'Wizard', { name: '"Ana"' }], ['v', 'w1', '@a']),
      S('Wizard w2 = new Wizard("Ben");', '', ['new', 'b', 'Wizard', { name: '"Ben"' }], ['v', 'w2', '@b']),
      S('Wizard w3 = new Wizard("Cal");', '', ['new', 'c', 'Wizard', { name: '"Cal"' }], ['v', 'w3', '@c']),
      S('new Wizard("Dot");', 'An object created on a line of its own is never stored → garbage at once. It still counts as created.', ['new', 'd', 'Wizard', { name: '"Dot"' }]),
      S('w1 = w2;', 'w1 now points to Ben. Nobody points to Ana any more.', ['v', 'w1', '@b']),
      S('w2 = w3;', '', ['v', 'w2', '@c']),
      S('w3 = w1;', 'Trap: w1 is <b>Ben now</b>, not Ana. Apply each line to the <b>current</b> arrows. This is not a “rotate”.', ['v', 'w3', '@b']),
      S('System.out.println(w1.name', 'Final picture: 4 objects created, 2 eligible for GC (#1 Ana and #4 Dot).', ['p', 'Ben Cal Ben'])
    ]
  });

  // ---- encapsulation
  T('co-enc-bank', {
    code: code`
public class BankAccount {
    // 1. Private fields: hidden from outside classes
    private String accountNumber;
    private double balance;
    private boolean active = true;

    public BankAccount(String accountNumber, double initialBalance) {
        this.accountNumber = accountNumber;
        setBalance(initialBalance); // Reuse setter validation inside constructor!
    }

    // 2. Public Getter (read-only access for accountNumber - no setter provided!)
    public String getAccountNumber() {
        return accountNumber;
    }

    public double getBalance() {
        return balance;
    }

    // Naming convention: boolean getters often start with "is" instead of "get"
    public boolean isActive() {
        return active;
    }

    // 3. Public Setter with validation logic
    public void setBalance(double balance) {
        if (balance >= 0) {
            this.balance = balance;
        } else {
            System.out.println("Error: Balance cannot be negative.");
        }
    }

    public static void main(String[] args) {
        BankAccount acc = new BankAccount("AC-101", 500.0);

        // acc.balance = -999;          // COMPILE ERROR: balance has private access
        acc.setBalance(-999);           // Blocked safely by setter validation
        acc.setBalance(750.0);          // Allowed

        System.out.println(acc.getAccountNumber() + ": $" + acc.getBalance());
    }
}`,
    expect: 'Error: Balance cannot be negative.\nAC-101: $750.0',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('BankAccount acc = new BankAccount("AC-101", 500.0);', 'The object gets default values first: null, 0.0, false.', ['new', 'a', 'BankAccount', { accountNumber: 'null', balance: '0.0', active: 'false' }], ['call', 'BankAccount(String accountNumber, double initialBalance)', { this: '@a', accountNumber: '"AC-101"', initialBalance: '500.0' }]),
      S('private boolean active = true;', 'Field initialisers run before the constructor body.', ['f', 'a', 'active', 'true']),
      S('this.accountNumber = accountNumber;', '', ['f', 'a', 'accountNumber', '"AC-101"']),
      S('setBalance(initialBalance);', 'The constructor <b>reuses the setter</b>, so even the starting balance goes through the validation check.', ['call', 'setBalance(double balance)', { this: '@a', balance: '500.0' }]),
      S('if (balance >= 0) {', '500.0 ≥ 0, so the value is accepted.'),
      S('this.balance = balance;', '', ['f', 'a', 'balance', '500.0']),
      S('acc.setBalance(-999);', 'Writing <code>acc.balance = -999;</code> would not compile: balance is private. The only way in is the setter.', ['ret'], ['ret'], ['v', 'acc', '@a'], ['call', 'setBalance(double balance)', { this: '@a', balance: '-999.0' }]),
      S('if (balance >= 0) {', '-999 &lt; 0 → the else branch. The field is <b>not</b> touched.'),
      S('System.out.println("Error:', '', ['p', 'Error: Balance cannot be negative.']),
      S('acc.setBalance(750.0);', '', ['ret'], ['call', 'setBalance(double balance)', { this: '@a', balance: '750.0' }]),
      S('this.balance = balance;', 'Valid → stored.', ['f', 'a', 'balance', '750.0']),
      S('System.out.println(acc.getAccountNumber()', 'Reading also goes through methods: getAccountNumber() and getBalance(). accountNumber has a getter but no setter, so it is <b>read-only</b>.', ['ret'], ['p', 'AC-101: $750.0'])
    ]
  });

  T('co-enc-leak', {
    code: code`
import java.util.Arrays;

class LeakyGrades {
    private int[] scores;
    LeakyGrades(int[] scores) { this.scores = scores; }        // keeps the caller's array
    int[] getScores() { return scores; }                       // hands out the private array
}

class Grades {
    private int[] scores;
    Grades(int[] scores) { this.scores = scores.clone(); }     // defensive copy IN
    int[] getScores() { return scores.clone(); }               // defensive copy OUT
}

public class LeakDemo {
    public static void main(String[] args) {
        int[] initial = {85, 90};
        LeakyGrades bad = new LeakyGrades(initial);
        Grades good = new Grades(initial);

        initial[1] = 70;               // the caller edits its own array later

        int[] leaked = bad.getScores();
        leaked[0] = 0;                 // writes straight into bad's private array!

        int[] copy = good.getScores();
        copy[0] = 0;                   // changes only the copy

        System.out.println("Leaky: " + Arrays.toString(bad.getScores()));
        System.out.println("Safe:  " + Arrays.toString(good.getScores()));
    }
}`,
    expect: 'Leaky: [0, 70]\nSafe:  [85, 90]',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('int[] initial = {85, 90};', '', ['arr', 'I', 'int', ['85', '90']], ['v', 'initial', '@I']),
      S('LeakyGrades bad = new LeakyGrades(initial);', '', ['new', 'b', 'LeakyGrades', { scores: 'null' }], ['call', 'LeakyGrades(int[] scores)', { this: '@b', scores: '@I' }]),
      S('this.scores = scores; }', 'Leak #1: the private field now points to the <b>caller’s</b> array #1. main still holds an arrow to the same array.', ['f', 'b', 'scores', '@I']),
      S('Grades good = new Grades(initial);', '', ['ret'], ['v', 'bad', '@b'], ['new', 'g', 'Grades', { scores: 'null' }], ['call', 'Grades(int[] scores)', { this: '@g', scores: '@I' }]),
      S('this.scores = scores.clone();', '<b>Defensive copy in</b>: clone() makes a new array, and only the object holds an arrow to it.', ['arr', 'C', 'int', ['85', '90']], ['f', 'g', 'scores', '@C']),
      S('initial[1] = 70;', 'main changes its own array… which is also bad’s “private” array. good’s copy is untouched.', ['ret'], ['v', 'good', '@g'], ['f', 'I', 1, '70']),
      S('int[] leaked = bad.getScores();', '', ['call', 'getScores()', { this: '@b' }]),
      S('return scores; }', 'Leak #2: the getter returns the <b>arrow itself</b>. Now the caller can write into the private array without any setter.', ['ret'], ['v', 'leaked', '@I']),
      S('leaked[0] = 0;', 'No setter, no validation, yet bad’s data changed.', ['f', 'I', 0, '0']),
      S('int[] copy = good.getScores();', '', ['call', 'getScores()', { this: '@g' }]),
      S('return scores.clone(); }', '<b>Defensive copy out</b>: the caller gets a brand-new array, not the private one.', ['arr', 'K', 'int', ['85', '90']], ['ret'], ['v', 'copy', '@K']),
      S('copy[0] = 0;', 'Only the copy changes. good’s array is still [85, 90].', ['f', 'K', 0, '0']),
      S('System.out.println("Leaky: "', 'private only stops people <b>naming</b> the field. It doesn’t stop them using an arrow you handed out.', ['p', 'Leaky: [0, 70]']),
      S('System.out.println("Safe:  "', '', ['p', 'Safe:  [85, 90]'])
    ]
  });

  T('co-enc-transfer', {
    code: code`
public class BankAccount {
    private double balance;

    public BankAccount(double balance) {
        this.balance = balance;
    }

    // Copy constructor accessing 'other.balance' directly
    public BankAccount(BankAccount other) {
        this.balance = other.balance;         // LEGAL: same class!
    }

    // Method directly modifying another BankAccount's private field
    public void transferTo(BankAccount receiver, double amount) {
        this.balance -= amount;
        receiver.balance += amount;           // LEGAL: receiver is also a BankAccount
    }

    public static void main(String[] args) {
        BankAccount alice = new BankAccount(500);
        BankAccount bob = new BankAccount(100);

        alice.transferTo(bob, 150);
        System.out.println("Alice: " + alice.balance + ", Bob: " + bob.balance);
    }
}`,
    expect: 'Alice: 350.0, Bob: 250.0',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('BankAccount alice = new BankAccount(500);', 'The int 500 widens to the double parameter.', ['new', 'a', 'BankAccount', { balance: '0.0' }], ['call', 'BankAccount(double balance)', { this: '@a', balance: '500.0' }]),
      S('this.balance = balance;', '', ['f', 'a', 'balance', '500.0']),
      S('BankAccount bob = new BankAccount(100);', '', ['ret'], ['v', 'alice', '@a'], ['new', 'b', 'BankAccount', { balance: '0.0' }], ['call', 'BankAccount(double balance)', { this: '@b', balance: '100.0' }]),
      S('this.balance = balance;', '', ['f', 'b', 'balance', '100.0']),
      S('alice.transferTo(bob, 150);', 'this = alice, receiver = bob: two different objects of the <b>same class</b>.', ['ret'], ['v', 'bob', '@b'], ['call', 'transferTo(BankAccount receiver, double amount)', { this: '@a', receiver: '@b', amount: '150.0' }]),
      S('this.balance -= amount;', '', ['f', 'a', 'balance', '350.0']),
      S('receiver.balance += amount;', '<b>Trap 2</b>: this writes the private field of <b>another object</b>, and it compiles. private means “only code inside BankAccount”, and this code is inside BankAccount.', ['f', 'b', 'balance', '250.0']),
      S('System.out.println("Alice: "', 'main is also inside BankAccount, so <code>alice.balance</code> works here. From a different class (e.g. Main) it would be a compile error.', ['ret'], ['p', 'Alice: 350.0, Bob: 250.0'])
    ]
  });

  T('co-enc-singleton', {
    code: code`
class Database {
    // 1. Single private static instance created inside Database itself
    private static Database singleInstance = new Database();
    public String connectionId = "DB-01";

    // 2. Private constructor blocks external 'new Database()' calls
    private Database() {}

    // 3. Public static method hands out the single shared object
    public static Database getInstance() {
        return singleInstance;
    }
}

public class TestSingleton {
    public static void main(String[] args) {
        // Database db = new Database();      // COMPILE ERROR: Database() has private access

        Database db1 = Database.getInstance();
        Database db2 = Database.getInstance();

        db1.connectionId = "DB-99";           // Modify via db1
        System.out.println(db2.connectionId); // db2 sees "DB-99" because db1 == db2!
        System.out.println(db1 == db2);       // Prints true (same object in memory)
    }
}`,
    expect: 'DB-99\ntrue',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Database db1 = Database.getInstance();', 'main can’t write <code>new Database()</code>: the constructor is private. It must ask the static method. This is the first use of Database, so the class is loaded first.'),
      S('private static Database singleInstance = new Database();', 'Loading the class runs the static initialiser. Inside its own class the private constructor is allowed, so the <b>one and only</b> object is made here.', ['s', 'Database', 'singleInstance', 'null'], ['new', 'k', 'Database', { connectionId: '"DB-01"' }], ['s', 'Database', 'singleInstance', '@k']),
      S('public static Database getInstance() {', '', ['call', 'getInstance()']),
      S('return singleInstance;', '', ['ret'], ['v', 'db1', '@k']),
      S('Database db2 = Database.getInstance();', 'The class is already loaded: no new object. getInstance() hands out the same arrow again.', ['call', 'getInstance()'], ['ret'], ['v', 'db2', '@k']),
      S('db1.connectionId = "DB-99";', 'One object, two arrows.', ['f', 'k', 'connectionId', '"DB-99"']),
      S('System.out.println(db2.connectionId);', 'db2 sees the change because db1 and db2 point to the same object.', ['p', 'DB-99']),
      S('System.out.println(db1 == db2);', '<code>==</code> compares arrows: both point to #1.', ['p', 'true'])
    ]
  });

  // ================================================================== quizzes
  Qz.c1 = { q: '<p>What is <code>new Demo().a</code>?</p>' + c('class Demo {\n    int a = 5;\n    { a = a * 2; }\n    Demo() { a = a + 1; }\n    { a = a + 3; }\n}'), opts: ['6', '11', '14', '16'], ans: 2, why: '<p>Top-to-bottom pass first: 5 → ×2 = 10 → +3 = 13. The constructor body runs last: 13 + 1 = <b>14</b>.</p>' };
  Qz.c2 = { q: '<p><code>P(int x, String s)</code> starts with <code>this(x)</code>. The class has one instance block. How many times does the block run for <code>new P(1, "N")</code>?</p>', opts: ['0', '1', '2', 'Once per constructor in the chain'], ans: 1, why: '<p>Instance blocks run <b>once per object</b>, at the start of the constructor that does not call <code>this(...)</code>. Two constructors run, but the block runs once (Spring 2024 Q3, Fall 2025 Q2).</p>' };
  Qz.c3 = { q: '<p>Which of these will <b>not</b> compile?</p>', opts: ['<code>return this;</code> in a method whose return type is the class', '<code>Printer.print(this);</code> inside an instance method', '<code>System.out.println("hi"); this(5);</code> inside a constructor', '<code>this.show();</code> inside an instance method'], ans: 2, why: '<p><code>this(...)</code> must be the <b>first statement</b> of a constructor. Even one println before it is a compile error: “call to this must be first statement in constructor”.</p>' };
  Qz.c4 = { q: '<p><code>static int n = 0;</code> and the constructor does <code>n++</code>. After <code>o1</code>, <code>o2</code>, <code>o3</code> are created and <code>o1.n = 10;</code> runs, what is <code>o3.n</code>?</p>', opts: ['3', '1', '10', 'Compile error'], ans: 2, why: '<p>There is exactly one <code>n</code> for the whole class. <code>o1.n</code>, <code>o3.n</code> and <code>ClassName.n</code> are three names for that one box.</p>' };
  Qz.c5 = { q: '<p>When does the <code>static { }</code> block of a class that does <b>not</b> contain main run?</p>', opts: ['When the program starts', 'The first time the class is used', 'Every time new is called', 'Right after main ends'], ans: 1, why: '<p>A class is loaded on its first use (new, a static field, or a static method). The class containing main is the exception: it is loaded before main runs (Summer 2025 Q2).</p>' };
  Qz.c6 = { q: '<p><code>int c = 5;</code> then <code>int a = c++;</code>. Values afterwards?</p>', opts: ['a = 5, c = 6', 'a = 6, c = 6', 'a = 6, c = 5', 'a = 5, c = 5'], ans: 0, why: '<p>Post-increment hands out the <b>old</b> value, then adds 1. <code>++c</code> would add first (a = 6). Seen in Spring 2025 Q1(a) and every auto-ID question.</p>' };
  Qz.c7 = { q: '<p>Which class compiles?</p>', opts: ['<code>class A { { a = 5; } int a; }</code>', '<code>class B { { System.out.println(b); } int b; }</code>', 'Both', 'Neither'], ans: 0, why: '<p>An instance block may <b>write</b> a field declared lower down, but may not <b>read</b> it by its bare name (“illegal forward reference”). <code>this.b</code> would be allowed and would read the default 0.</p>' };
  Qz.c10 = { q: '<p><code>Student</code> has fields <code>String name</code> and <code>int[] marks</code>, and this copy constructor:</p>' + c('Student(Student other) {\n    this.name = other.name;\n    this.marks = other.marks;\n}') + '<p>After <code>Student b = new Student(a); b.marks[0] = 0;</code>, what is <code>a.marks[0]</code>?</p>', opts: ['Unchanged', '0', 'Compile error', 'NullPointerException'], ans: 1, why: '<p>A <b>shallow</b> copy: two Student objects, but both <code>marks</code> fields point to the same array. Write <code>this.marks = other.marks.clone();</code> for a deep copy.</p>' };
  Qz.c9 = { q: '<p>The class <code>Point</code> has only <code>public void Point(int x, int y) { … }</code>. What happens?</p>' + c('Point a = new Point();\nPoint b = new Point(5, 10);'), opts: ['Both lines compile', 'Only <code>new Point()</code> compiles', 'Only <code>new Point(5, 10)</code> compiles', 'Neither compiles'], ans: 1, why: '<p>Because of <code>void</code>, that is a <b>method</b>, not a constructor. The class therefore has no constructors, so Java supplies the default <code>Point()</code>. There is no constructor taking (int, int).</p>' };
  Qz.c11 = { q: '<p><code>Parent</code> (package <code>alpha</code>) has <code>protected int code;</code>. <code>Child extends Parent</code> lives in package <code>beta</code>. Inside a Child method, which line does <b>not</b> compile?</p>', opts: ['<code>System.out.println(code);</code>', '<code>System.out.println(new Child().code);</code>', '<code>Parent p = new Child(); System.out.println(p.code);</code>', 'All three compile'], ans: 2, why: '<p>Outside the package, a subclass may use a protected member only through <b>its own type</b> (this, Child). The compiler checks the reference type, <code>Parent</code>, not the object behind it, so <code>p.code</code> fails: “code has protected access in Parent”.</p>' };
  Qz.c12 = { q: '<p>Inside class <code>Account</code> (field <code>private double balance;</code>):</p>' + c('boolean richer(Account other) {\n    return this.balance > other.balance;\n}') + '<p>What happens?</p>', opts: ['Compile error: other.balance is private', 'Compiles and works', 'Compiles but throws at runtime', 'Only compiles if balance is protected'], ans: 1, why: '<p><code>private</code> limits access to the <b>class</b>, not to one object. Any Account code can read the private fields of any Account. That is how copy constructors and equals() work.</p>' };
  Qz.c13 = { q: '<p>Which of these is a compile error?</p>', opts: ['<code>public class Shop { }</code> in Shop.java', '<code>class Shop { }</code> in Shop.java', '<code>private class Shop { }</code> in Shop.java', '<code>private class Item { }</code> nested inside Shop'], ans: 2, why: '<p>A <b>top-level</b> class may only be <code>public</code> or have no modifier (package-private). javac: “modifier private not allowed here”. A <b>nested</b> class is a member, so it may use all four.</p>' };
  Qz.c14 = { q: '<p>The parent has <code>protected void start()</code>. Which override in the child compiles?</p>', opts: ['<code>private void start()</code>', '<code>void start()</code> (no modifier)', '<code>public void start()</code>', 'None: protected methods can’t be overridden'], ans: 2, why: '<p>An override may keep the access or make it <b>wider</b>: protected → public is fine. Package-private or private would be narrower: “attempting to assign weaker access privileges”.</p>' };
  Qz.c8 = { q: '<p>The parameter is named <code>c1</code>; main calls <code>update(c2)</code>. Inside update, <code>c1.name = "X"</code>. Whose name changes?</p>', opts: ['main’s c1', 'main’s c2', 'Nobody’s', 'Compile error: names must match'], ans: 1, why: '<p>Parameter names don’t matter, only which <b>object</b> the arrow points to. The parameter got a copy of c2’s arrow (Spring 2019 Q4(a)). Track objects, not names.</p>' };

  // ================================================================== page
  page('class-object', {
    title: '📦 Class &amp; Object',
    intro: `<p class="muted">Everything the mid asks about classes and objects, in the order the topics build on each other. The <span class="badge paper">📝 Fall 2025</span> tags mark tricks taken from past mid questions, so you learn each trick here before you meet it in a paper. Every section ends with links to the past questions on that topic, and the last section is a checklist of every trick by question type.</p>`,
    sections: [
      {
        id: 'paradigms', title: 'Why OOP? Two paradigms',
        html: `<p>${LEC} Every program has two things: <b>code</b> and <b>data</b>. A program can be organised around either one:</p>
<div class="table-wrap"><table><tr><th></th><th>Procedural (e.g. C)</th><th>Object-oriented (Java)</th></tr>
<tr><td>Organised around</td><td>“what is happening” (the code)</td><td>“who is being affected” (the data)</td></tr>
<tr><td>Data and operations</td><td><b>separate</b>: a struct Student plus a separate function updateCgpa(student)</td><td><b>bundled</b> together in one class: fields + methods</td></tr>
<tr><td>Example</td><td><code>updateCgpa(&amp;s, 3.8);</code></td><td><code>s.updateCgpa(3.8);</code></td></tr></table></div>
<ul><li><b>Object</b>: a software bundle of related <b>state</b> (fields) and <b>behaviour</b> (methods). It models a real-world thing.</li>
<li><b>Class</b>: the blueprint/prototype objects are created from. It <b>defines a new data type</b>. “Object” and “instance” mean the same thing.</li></ul>
<div class="callout note"><b class="t">${PP('Spring 2018 Q3')} Theory question: class vs reference vs object</b><b>Class</b> = the blueprint (written once, in code). <b>Object</b> = a real instance made by <code>new</code> at runtime, on the heap. <b>Reference</b> = a variable that holds the object’s address (an arrow). In <code>Student s = new Student();</code>: <code>Student</code> is the class, <code>s</code> is the reference, the thing <code>new</code> made is the object.</div>`
      },
      {
        id: 'basics', title: 'Class, object, reference', qlinks: 'class-basics',
        html: `<ul><li><b>Class</b>: a blueprint/type. It describes fields (data) and methods (behaviour). Written once.</li>
<li><b>Object</b>: a real instance of the class, created at runtime with <code>new</code>. It lives on the <b>heap</b>, and each object has its own copy of the instance fields.</li>
<li><b>Reference</b>: a variable that stores the <i>address</i> of an object. Think of it as an <b>arrow</b>. Local variables (including references) live on the <b>stack</b>.</li></ul>
<div class="callout note"><b class="t">The sentence to remember</b><code>Student s = new Student();</code> = create an object on the heap, then store an arrow to it in the variable s.</div>
<h3>${LEC} Class members and the general form</h3>
<p>A class has two kinds of members:</p><ul>
<li><b>Instance variables</b> (fields / properties / attributes): <b>each object gets its own copy</b>, so one object’s data is separate from another’s.</li>
<li><b>Methods</b> (actions / behaviour): the code. As a rule, the methods decide how the class’s data can be used.</li></ul>
${c(`class ClassName {
    datatype instanceVariable1;      // fields
    datatype instanceVariable2;

    returnType methodName1(parameter-list) {
        // body of method
    }
}

ClassName ref = new ClassName(arguments);   // create an object with new
ref.instanceVariable1 = value;              // access a field with the dot operator
ref.methodName1(arguments);                 // call a method with the dot operator`)}
<p>The lecture’s BankAccount example: two objects of one class, and calling <code>deposit</code> on one doesn’t touch the other.</p>
<div data-trace="demo-bank"></div>
<p>Step through this and watch the arrows. This picture is how you answer every reference/GC question:</p>
<div data-trace="demo-ref"></div>
<div data-widget="quiz" data-id="q1"></div>
<h3>Default values of fields</h3>
<div class="table-wrap"><table><tr><th>Type</th><th>Default</th><th>Printed as</th></tr><tr><td>int, long, short, byte</td><td>0</td><td>0</td></tr><tr><td>double, float</td><td>0.0</td><td>0.0</td></tr><tr><td>boolean</td><td>false</td><td>false</td></tr><tr><td>char</td><td>'\\u0000'</td><td>(invisible)</td></tr><tr><td>String / any object</td><td>null</td><td>null</td></tr></table></div>
<div class="callout trap"><b class="t">Traps</b><ul>
<li>Only <b>fields</b> get default values. A local variable inside a method must be assigned before use, or it is a compile error (“variable x might not have been initialized”).</li>
<li>${PP('Summer 2023 Q1')} An unassigned String field prints as <code>null</code>: <code>"model=" + model</code> → <code>model=null</code>.</li>
<li>${PP('Fall 2022 Q1')} An unset <code>float</code> field prints <code>0.0</code>, just like a double.</li>
<li>${PP('Spring 2025 Q4(b), Fall 2021 Q3')} Storing an int in a double field prints it with <code>.0</code>: <code>e.mark = 70;</code> → <code>70.0</code>. In “write the class” questions, a <code>.0</code> in the expected output tells you the field is a double.</li></ul></div>
<h3>Ways to create an object</h3>
<p>You know <code>ClassName ref = new ClassName();</code>. Exam code also uses <code>new</code> <b>without</b> a variable. That is an <b>anonymous object</b>: it is created, used once, and then nothing refers to it.</p>
${c(`Player a = new Player("Ana");               // 1. named reference: reuse it many times
new Player("Bob").greet();                  // 2. anonymous: call one method
welcome(new Player("Cid"));                 // 3. anonymous: pass it as an argument
System.out.println(new Player("Dev").name); // 4. anonymous: read one field
new Player("Eve");                          // 5. anonymous, used for nothing (garbage at once)`)}
<div class="callout tip"><b class="t">What the exam wants you to know</b><ul>
<li>An anonymous object is a <b>full object</b>. <code>new</code> still runs the static setup (on first use of the class), the field initializers, the instance blocks and the constructor, in the usual order, and they all print.</li>
<li>The constructor’s output appears <b>before</b> the output of the statement that contains the <code>new</code>, because Java computes the argument first.</li>
<li>Once the single use is over, nothing points to it → <b>eligible for garbage collection</b>. ${PP('Spring 2022 Q5(b)')} asks exactly which lines create garbage, and <code>new Point();</code> on its own line is one of them.</li></ul></div>
<div data-trace="co-ways"></div>
<details class="fullrun"><summary>Other ways Java can create objects (not in the mid, just so you know)</summary>
<div class="table-wrap"><table><tr><th>Way</th><th>Runs constructor &amp; instance blocks?</th><th>Typical use</th></tr>
<tr><td><code>new ClassName(...)</code> (named or anonymous)</td><td>Yes</td><td>Everyday code, and every exam question</td></tr>
<tr><td><code>obj.clone()</code> (class implements <code>Cloneable</code>)</td><td>No: copies the fields of an existing object</td><td>Duplicating an object</td></tr>
<tr><td>Reflection: <code>Class.forName("X").getDeclaredConstructor().newInstance()</code></td><td>Yes</td><td>Frameworks that pick the class at runtime</td></tr>
<tr><td>Deserialization: <code>ObjectInputStream.readObject()</code></td><td>No: restores saved field values</td><td>Reading a saved object from a file or network</td></tr></table></div></details>`
      },
      {
        id: 'init-fields', title: 'Three ways to initialise fields', qlinks: 'init-order',
        html: `<p>${LEC} Java gives a field its starting value in one of three ways:</p>
${c(`import java.util.Random;
public class BankAccount {
    public String name;
    public String id;
    public double balance = 100.0;              // 1. DIRECT ASSIGNMENT

    {                                           // 2. INSTANCE INITIALIZATION BLOCK
        id = new Random().nextInt(99999) + "";  //    runs for EVERY object created
    }

    public BankAccount(String name) {           // 3. CONSTRUCTOR
        this.name = name;
    }
}`)}
<ul><li><b>Direct assignment</b>: simplest, used most often.</li>
<li><b>Instance initialization block</b>: code inside the class but outside any method. It runs every time an object is created. Several blocks run <b>top to bottom</b>. Use it when initialisation needs more than one expression but no input parameters.</li>
<li><b>Constructor</b>: used when the starting values come from the caller (parameters).</li></ul>
<div class="callout tip"><b class="t">Order (full details in “Initialization order” below)</b>Direct assignments and instance blocks run first, in the order they are written, then the constructor body. This is the basis of most “write the output” questions.</div>
<div data-widget="quiz" data-id="q9"></div>`
      },
      {
        id: 'constructors', title: 'Constructors', qlinks: 'constructors',
        html: `<p>A constructor has the <b>same name as the class</b> and <b>no return type</b> (not even void). It runs once, right after <code>new</code> allocates the object.</p>
${c(`class Point {
    int x, y;
    Point() { this(0, 0); }                 // chain to the 2-arg constructor
    Point(int x, int y) {
        this.x = x;                         // this.x = field, x = parameter
        this.y = y;
    }
    Point(Point other) {                    // copy constructor
        this(other.x, other.y);
    }
}`)}
<h3>${LEC} What a constructor is</h3><ul>
<li>It <b>initialises the object</b> (its instance variables) immediately when it is created, or runs any other set-up code.</li>
<li>Same name as the class and <b>no return type, not even void</b>. Its implicit return type is the class itself.</li>
<li>You never call it directly. It is called <b>automatically</b> by <code>new</code>, before <code>new</code> finishes.</li></ul>
<h3>${LEC} The default constructor</h3>
<p>If a class has no constructor, Java creates a default one. It sets every field to its default value: <code>boolean → false</code>, every other primitive → <code>0</code>, references → <code>null</code>. Once you write your own constructor, the default one is <b>no longer used</b>.</p>
<div data-widget="quiz" data-id="q2"></div>
<h3>The copy constructor</h3>
<p>A <b>copy constructor</b> creates a new, independent object by copying the field values of an existing object of the same class. Its parameter is an object of its own class: <code>ClassName(ClassName other)</code>. Unlike C++, Java <b>never</b> creates one for you; you write it yourself.</p>
${c(`public Point(Point other) {
    this.x = other.x;     // 'this' = the NEW object, 'other' = the one being copied
    this.y = other.y;
}
// or, chaining to the 2-arg constructor:
public Point(Point other) { this(other.x, other.y); }

Point p2 = new Point(p1);  // call it with new, passing the object to copy`)}
<p><b>Why not just write <code>Point p2 = p1;</code>?</b> Because that copies only the <b>reference</b> (the arrow). No new object is made, so both variables point to the same object, and changing one “changes” the other.</p>
<div class="table-wrap"><table><tr><th>Code</th><th>Objects in memory</th><th>Does changing p2.x change p1.x?</th></tr>
<tr><td><code>Point p2 = p1;</code></td><td>1, shared</td><td><b>Yes</b>: same object</td></tr>
<tr><td><code>Point p2 = new Point(p1);</code></td><td>2, separate</td><td><b>No</b>: independent copies</td></tr></table></div>
<p>Both in one program. Watch the heap: the copy constructor makes object #2, and <code>p3 = p1</code> makes nothing.</p>
<div data-trace="co-copy"></div>
<h3>Shallow copy vs deep copy</h3>
<p>Copying a field with <code>=</code> copies its value. For a primitive (<code>int</code>, <code>double</code>) that is the number itself, so the copy is independent. For an <b>array or object</b> field the value is an <b>arrow</b>, so <code>this.marks = other.marks;</code> leaves both objects pointing at the <b>same</b> array.</p>
<ul><li><b>Shallow copy</b>: primitive fields are independent, but array/object fields are still <b>shared</b>. Changing <code>s2.marks[0]</code> also changes <code>s1.marks[0]</code>.</li>
<li><b>Deep copy</b>: array/object fields are duplicated too, e.g. <code>this.marks = other.marks.clone();</code> (or a loop into <code>new int[other.marks.length]</code>; for an object field, <code>new Address(other.address)</code>). Now the two objects share nothing that can change.</li>
<li>String fields can stay shared: Strings are immutable, so nobody can change the shared String. Assigning a new one just re-points that object’s own arrow.</li></ul>
<div data-trace="co-deep"></div>
<div class="callout tip"><b class="t">Copy constructor checklist</b><ul>
<li><b>Does Java give a default copy constructor?</b> No. Only the no-arg default constructor is free, and only when you write no constructor at all.</li>
<li><b>Does writing a copy constructor remove the free <code>Point()</code>?</b> Yes. It is still a constructor, so <code>new Point()</code> stops compiling unless you write <code>Point()</code> yourself.</li>
<li><b>Can it read <code>other</code>’s private fields?</b> Yes. <code>private</code> means “only code inside this class”, not “only this object”, so <code>this.secret = other.secret;</code> compiles.</li>
<li><b>Does it run instance blocks and field initializers?</b> Yes, like every constructor. (Only <code>clone()</code> skips constructors.)</li></ul></div>
<div data-widget="quiz" data-id="c10"></div>
<h3>Constructor patterns the “write code” questions ask for</h3><ul>
<li><b>Default + parameterized + copy constructor</b> ${PP('Summer 2019 Complex, Fall 2023 Logarithm, Spring 2025 Shape')}. A copy constructor takes an object of the same class and copies its fields: <code>Point(Point other) { this(other.x, other.y); }</code>.</li>
<li><b>Default values from the question</b> ${PP('Fall 2019 Fraction')}: “a default fraction is 1/2” means <code>Fraction() { this(1, 2); }</code>.</li>
<li><b>Overloaded constructors</b> ${PP('Fall 2022 GoT, Summer 2020 Currency')}: the argument types pick which one runs. <code>4.8</code> is a <b>double</b> literal, so <code>new GoT(4.8)</code> calls <code>GoT(double)</code>, never <code>GoT(float)</code>.</li>
<li><b>Validation</b> ${PP('Summer 2025 Q3')}: put the check in the setter and have the constructor call the setter, so a bad value can’t sneak in through <code>new</code>.</li></ul>
<div class="callout trap"><b class="t">Traps</b><ul>
<li>${PP('Summer 2019 Q4(b), Summer 2020 Q4')} Write <b>any</b> constructor and the free no-arg one disappears. <code>new B()</code> then fails to compile unless you add <code>B() { }</code> yourself.</li>
<li>${PP('Fall 2023 Q1(a)')} <code>new Logarithm(2, 9)</code> with a <code>double</code> parameter: the int 9 is widened and prints as <code>9.0</code>.</li>
<li>${PP('Summer 2022 Q3(a)')} A constructor that is never called is a distractor. Trace only the ones <code>new</code> actually reaches.</li></ul></div>`
      },
      {
        id: 'this', title: 'The <code>this</code> keyword: 5 uses', qlinks: 'constructors',
        html: `<p>${LEC} <code>this</code> is a reference that exists inside every <b>instance</b> method and constructor. It points to the <b>current object</b>: the object the method was called on, or the object the constructor is building. In the visualiser it appears as a <code>this</code> variable in the frame, with an arrow to that object.</p>
<p>The exam tests five uses, usually hidden inside “write the output” or “find the error” questions.</p>

<h3>Use 1: <code>this.field = parameter</code> (shadowing)</h3>
<p>When a parameter has the same name as a field, the bare name means the <b>parameter</b> (the closest variable wins). So <code>x = x;</code> copies the parameter into itself and the field keeps its old value.</p>
${c(`public BankAccount(String name, String id, double balance) {
    name = name;          // ❌ both sides are the PARAMETER: the field stays null
    id = id;
    balance = balance;
}
public BankAccount(String name, String id, double balance) {
    this.name = name;     // ✅ this.name = the field of the current object
    this.id = id;
    this.balance = balance;
}`)}
<p>(Another style from the lecture: give the parameters different names like <code>_name</code>, so that <code>name = _name;</code> needs no <code>this</code>.)</p>
<div data-trace="co-this-shadow"></div>
<div class="callout trap"><b class="t">Seen in the papers</b><ul>
<li>${PP('Spring 2018 Q2(a)')} A setter <code>setA(int a) { a = a; }</code> compiles but does nothing. The field keeps its old value.</li>
<li>${PP('Summer 2024 Q4, Fall 2024 Q4 “Sum”')} The whole question is this trick: inside the constructor, <code>x</code> is the parameter and only <code>this.x</code> is the field. The same code appeared in two trimesters in a row.</li>
<li>${PP('Summer 2025 Q2')} <code>"a = " + a</code> inside <code>FirstClass(int a)</code> prints the <b>parameter</b>, not the field.</li></ul></div>

<h3>Use 2: <code>this(...)</code>, calling another constructor</h3>
<p><code>this(...)</code> calls another constructor of the <b>same</b> class, so the setup code is written once.</p><ol>
<li>It must be the <b>first statement</b> of the constructor.</li>
<li>It works like a nested method call: the called constructor finishes <b>completely</b>, then the caller continues with its remaining lines. So the <b>deepest</b> constructor prints first and the one <code>new</code> called prints <b>last</b>.</li>
<li>Only <b>one</b> object is created, however long the chain is.</li>
<li>Field initializers and instance blocks run <b>once</b>, at the start of the constructor that does <b>not</b> begin with <code>this(...)</code>.</li></ol>
<div data-trace="co-this-chain"></div>
<div data-widget="quiz" data-id="q3"></div>
<div data-widget="quiz" data-id="c2"></div>

<h3>Use 3: passing the current object, <code>method(this)</code></h3>
<p>An object can hand itself to another method or constructor. Which object that is depends on the call: in <code>s1.register()</code>, <code>this</code> is s1; in <code>s2.register()</code>, it is s2.</p>
<div data-trace="co-this-pass"></div>

<h3>Use 4: returning the current object, <code>return this;</code></h3>
<p>If a method’s return type is its own class and it ends with <code>return this;</code>, calls can be <b>chained</b>: <code>c.add(5).multiply(3).add(2)</code>. Read the chain left to right; every link works on the <b>same</b> object.</p>
<div data-trace="co-this-return"></div>

<h3>Use 5: calling another method on the same object, <code>this.method()</code></h3>
<p>Inside an instance method, <code>show()</code> and <code>this.show()</code> are the same call: Java adds the <code>this.</code> for you. People write <code>this.</code> for clarity, and exams write it to make you work out <b>which object</b> <code>this</code> points to right now. Likewise a bare field name <code>b</code> means <code>this.b</code> when no local variable is called b. ${PP('Summer 2018 Q2(c)')}: an unqualified <code>b++</code> changes the field of the object the method was called on.</p>
<p>Two accounts, one method. Watch which object each <code>this</code> arrow points to:</p>
<div data-trace="co-this-method"></div>
<div class="callout trap"><b class="t">Trap in this example</b>It is tempting to answer <code>Bob's balance: 500.0</code>, because Alice’s bonus didn’t touch Bob. But <code>acc2.showSummary()</code> runs <code>this.addBonus()</code> again, this time with <code>this</code> = acc2. Every call adds a bonus to <b>its own</b> object, so Bob ends at 550.0.</div>

<h3>“Find the error” traps with <code>this</code> and constructors</h3>
<p>Exams show broken code and ask “Will this compile? If not, why?”. These are the four classic traps.</p>
<p><b>Trap 1: <code>this</code> inside a static method or static block.</b> Static code belongs to the class, not to an object. It can run before any object exists, so there is no “current object”.</p>
${c(`public class Demo {
    int x = 10;

    public static void main(String[] args) {
        System.out.println(this.x);   // ❌ COMPILE ERROR: which Demo's x? No object was made.
    }
}`)}
<p class="muted">Compiler: <i>non-static variable this cannot be referenced from a static context</i>. Fix: create an object first: <code>Demo d = new Demo(); System.out.println(d.x);</code></p>
<p><b>Trap 2: <code>this(...)</code> is not the first statement.</b> Not even a println may come before it.</p>
${c(`public class Car {
    String model;

    public Car() {
        System.out.println("Creating default car...");   // line 1
        this("Toyota");                                  // ❌ COMPILE ERROR: must be line 1
    }

    public Car(String model) {
        this.model = model;
    }
}`)}
<p class="muted">Compiler: <i>call to this must be first statement in constructor</i>. Fix: put <code>this("Toyota");</code> first and the println second.</p>
<p><b>Trap 3: two constructors calling each other.</b> They would call each other forever, so the compiler refuses.</p>
${c(`public class LoopTest {
    public LoopTest() {
        this(10);       // calls the int constructor...
    }

    public LoopTest(int x) {
        this();         // ❌ COMPILE ERROR: ...which calls the no-arg one back
    }
}`)}
<p class="muted">Compiler: <i>recursive constructor invocation</i>. Fix: one constructor in every chain must not call <code>this(...)</code>.</p>
<p><b>Trap 4: a return type on a constructor.</b> With <code>void</code> (or any return type) it is no longer a constructor. It is an ordinary method that happens to have the class’s name.</p>
${c(`public class Point {
    int x, y;

    public void Point(int x, int y) {   // ❌ NOT a constructor: it's a method named Point
        this.x = x;
        this.y = y;
    }

    public static void main(String[] args) {
        Point p = new Point(5, 10);    // ❌ COMPILE ERROR: there is no Point(int, int) constructor
    }
}`)}
<p class="muted">Fix: remove <code>void</code> so it reads <code>public Point(int x, int y)</code>.</p>
<div class="callout trap"><b class="t">The double trap</b>In that same class, <code>new Point()</code> <b>compiles</b>. Java does not count <code>void Point(int, int)</code> as a constructor, so the class has zero constructors and gets the free default <code>Point()</code>. You can even call the method: <code>p.Point(5, 10);</code> sets x and y.</div>
<div data-widget="quiz" data-id="c9"></div>
<h3>Two more from the papers</h3>
<div class="table-wrap"><table><tr><th>Code</th><th>What the compiler says</th><th>Fix</th></tr>
<tr><td>${PP('Fall 2021 Q2(a)')} <code>this.AQ(100);</code></td><td>cannot find symbol</td><td>Constructors are called with <code>this(...)</code>, never <code>this.Name(...)</code>. Also check a constructor with those argument types exists.</td></tr>
<tr><td><code>this(...)</code> and <code>super(...)</code> in one constructor</td><td>both must be first, so only one can be</td><td>Keep one.</td></tr></table></div>
<div data-widget="quiz" data-id="c3"></div>`
      },
      {
        id: 'scope', title: 'Scope &amp; lifetime of variables',
        html: `<p>${LEC} <b>Scope</b> decides where a variable can be used, and also how long it lives. In Java, <b>a block <code>{ … }</code> defines a scope</b>:</p>
<ul><li>A variable declared inside a block is not visible outside it.</li>
<li>Inside a block, a variable is usable only <b>after</b> the line that declares it.</li>
<li>Java’s two major scopes are those defined by a <b>class</b> (fields: they live as long as the object) and by a <b>method</b> (locals and parameters: they live until the method returns).</li></ul>
${c(`public void calculateInterest(double balance) {
    if (balance > 10000) {
        float interest = 0.05f;   // scope: only this if-block
    } else {
        interest = 0.02f;         // ❌ compile error: interest doesn't exist here
    }
}

public void calculateInterest(double balance) {
    float interest;               // ✅ declared outside: visible in both blocks
    if (balance > 10000) {
        interest = 0.05f;
    } else {
        interest = 0.02f;
    }
}`)}
<h3>When can two variables have the same name?</h3>
<ol><li>An <b>instance variable and a local variable</b> (the local one shadows the field; use <code>this.x</code> to reach the field).</li>
<li>Local variables in <b>two different methods</b>.</li>
<li>Two locals in the same method, but only <b>after the first one is dead</b> (e.g. in two separate blocks, like the if and else above).</li></ol>
<p>Watch variables appear and disappear as their blocks start and end:</p>
<div data-trace="demo-scope"></div>
<div data-widget="quiz" data-id="q10"></div>
<div class="callout trap"><b class="t">${PP('Fall 2021 Q2(a)')} Trap</b>A method’s parameters are its only locals at the start. If the parameters are named <code>x, y</code>, then <code>a + b</code> inside that method doesn’t compile, even if another method of the class has parameters called a and b.</div>`
      },
      {
        id: 'init-order', title: 'Initialization order: the #1 output question', qlinks: 'init-order',
        html: `<p>Almost every recent paper has a “write the output” question built on this order. Learn it exactly.</p>
<h3>The golden rule for one <code>new</code></h3>
<ol class="order-list">
<li><span><b>Defaults:</b> the object is allocated and every field is set to 0, 0.0, false or null.</span></li>
<li><span><b>Top-to-bottom pass:</b> field assignments (<code>int x = 5;</code>) and instance blocks (<code>{ … }</code>) run <b>strictly in the order they are written</b> in the file. Constructors are skipped in this pass, wherever they sit.</span></li>
<li><span><b>Constructor body</b> runs last.</span></li></ol>
<p>Scenario 1: blocks on both sides of the constructor, and a field computed from another field. Write your answer before you press Next.</p>
<div data-trace="co-order1"></div>
<div class="callout trap"><b class="t">Two traps in that one example</b><ul><li>The second block is written <b>after</b> the constructor, but it still runs <b>before</b> the constructor body ${PP('Fall 2022 Q1, Spring 2025 Q1(a)')}.</li><li><code>int y = x + 5;</code> is computed once, during the pass. Changing x later in the constructor does <b>not</b> update y.</li></ul></div>
<p>Scenario 2: field initializers that <b>call a method that prints</b>. The method runs at the moment its field is reached in the pass.</p>
<div data-trace="co-gadget"></div>
<p>Scenario 3: the <b>forward reference</b> rule. An instance block may <b>write</b> a field declared below it, but may not <b>read</b> it by its plain name.</p>
<div data-trace="co-fwd"></div>
<div data-widget="quiz" data-id="c7"></div>
<div data-widget="quiz" data-id="c1"></div>

<h3>The full order: classes, <code>this(...)</code> chains and several objects</h3>
<ol class="order-list">
<li><span><b>Class loading (once per class, on first use):</b> static variable initializers and <code>static { }</code> blocks run <b>top to bottom</b> in the order they are written. The class holding <code>main</code> is loaded <i>before</i> main runs.</span></li>
<li><span><b><code>new</code>:</b> memory is allocated and every field is set to its default (0, false, null).</span></li>
<li><span>The constructor is called. If its first line is <code>this(...)</code>, go to that constructor first (repeat).</span></li>
<li><span>In the constructor that does <b>not</b> start with <code>this(...)</code>: (super constructor), then <b>field initializers and instance blocks, top to bottom</b>, exactly once.</span></li>
<li><span>That constructor’s body runs, then each calling constructor finishes its remaining lines on the way back.</span></li></ol>
<div data-trace="demo-init"></div>

<h3>When is a class loaded?</h3>
<p>Static blocks run <b>once</b>, when the class is loaded, and a class is loaded the <b>first time it is used</b>: <code>new</code>, a static field, or a static method. The class that contains <code>main</code> is loaded first, so its static blocks print <b>before the first line of main</b>, wherever they are written. Any other class loads only when the code first touches it.</p>
<div data-trace="co-lazy"></div>
<div data-widget="quiz" data-id="c5"></div>

<h3>Checklist for every initialization-order question</h3><ol>
<li><b>Find the class with main.</b> Write down its static blocks’ output first, top to bottom, even the ones written at the bottom of the class ${PP('Summer 2023 Q1, Summer 2025 Q2, Fall 2025 Q2')}.</li>
<li><b>Run main line by line.</b> The first time another class is touched (new, <code>Other.x</code>, <code>Other.m()</code>), pause and run that class’s static part once. Careful: it can be triggered <b>inside</b> an argument, such as <code>this(SecondClass.b)</code> ${PP('Summer 2025 Q2')}.</li>
<li><b>For each <code>new</code>:</b> follow <code>this(...)</code> to the end of the chain. Cross the constructors out, read the class from line 1 down doing every <code>= …</code> and <code>{ }</code>, then un-cross and run the constructor bodies from the innermost one outward.</li>
<li><b>Keep a table:</b> one column per static variable, one per object. Update it line by line and write each println as you reach it ${PP('Spring 2026 Q3')}.</li>
<li><b>Static blocks never run twice</b>; instance blocks run once per <code>new</code>.</li></ol>
<div class="callout trap"><b class="t">More traps seen in the papers</b><ul>
<li>${PP('Summer 2023 Q1, Summer 2025 Q2')} Two static blocks in one class run in file order, even if one is in the middle or at the bottom.</li>
<li>${PP('Fall 2025 Q2')} Two classes can each have a static <code>cnt</code>. They are separate variables.</li>
<li>${PP('Spring 2025 Q1(a)')} <code>a = c++</code> hands out the old value of c; c goes up afterwards. <code>++c</code> adds first.</li>
<li>${PP('Spring 2024 Q3')} With <code>new Person(1, "N")</code> two constructors run, but the instance block prints once.</li>
<li>${PP('Summer 2024 Q3')} Do the arithmetic slowly: 13³ = 169 × 13 = 2197. Many lose marks on multiplication, not on Java.</li></ul></div>
<div data-widget="quiz" data-id="c6"></div>`
      },
      {
        id: 'static', title: '<code>static</code> vs instance', qlinks: 'static',
        html: `<p><code>static</code> means a member belongs to the <b>class itself</b>, not to any one object. Every <code>new</code> creates fresh copies of the <b>instance</b> variables for that object, but a <b>static</b> variable exists exactly <b>once</b>, shared by every object, and you can use static variables and methods even when <b>zero</b> objects exist.</p>
<h3>Static variables (class variables)</h3><ul>
<li><b>Memory:</b> created once, when the class is first loaded (in the JVM’s method area), before any <code>new</code>. If the class holds <code>main</code>, that is before main runs.</li>
<li><b>Shared state:</b> all objects read and write the same variable. If one object changes it, every other object sees the new value immediately.</li>
<li><b>Uses:</b> shared counters and auto-incrementing IDs, constants (<code>public static final double PI = 3.14159;</code>), application-wide settings.</li></ul>
<div data-trace="co-st-emp"></div>
<p>A second example: an auto-ID with <code>id = nextId++;</code>, and <code>this.count += 10</code> on a static field. Watch where the static variables live: in their own box, not inside any object.</p>
<div data-trace="co-static"></div>
<h3>Static methods (class methods)</h3>
<p>Called through the class name, with no object needed: <code>ClassName.method()</code>. Uses: utility functions (<code>Math.sqrt(16)</code>, <code>Integer.parseInt("42")</code>), factory methods, and <code>main</code>, which must be static so the JVM can start your program before any object exists.</p>
<div class="callout tip"><b class="t">The golden rule of static methods (the biggest exam topic)</b>A static method runs without an object, so it has <b>no <code>this</code></b>. Therefore:<ul>
<li>A static method <b>can</b> use static variables and call static methods directly.</li>
<li>A static method <b>cannot</b> directly use instance variables or call instance methods. It must first create or receive an object, then write <code>obj.field</code> / <code>obj.method()</code>.</li>
<li>A static method <b>cannot</b> use <code>this</code> or <code>super</code>.</li>
<li>An <b>instance</b> method has no restrictions: it can use instance and static members freely.</li></ul></div>
<div data-trace="co-st-calc"></div>
<h3>Static vs instance variables</h3>
<div class="table-wrap"><table><tr><th>Feature</th><th>Static variable (<code>static int x</code>)</th><th>Instance variable (<code>int x</code>)</th></tr>
<tr><td>Belongs to</td><td>the class</td><td>each individual object</td></tr>
<tr><td>Copies</td><td><b>exactly one</b>, shared</td><td>one per object</td></tr>
<tr><td>Memory created</td><td>once, when the class loads</td><td>every time <code>new</code> runs</td></tr>
<tr><td>Memory destroyed</td><td>when the class unloads / program ends</td><td>when the object is garbage-collected</td></tr>
<tr><td>Default values</td><td>0, 0.0, false, null</td><td>0, 0.0, false, null</td></tr>
<tr><td>Preferred access</td><td><code>ClassName.x</code> (<code>obj.x</code> also works: same variable!)</td><td><code>objectRef.x</code></td></tr>
<tr><td>Usable in a static method?</td><td>yes, directly</td><td>only through an object reference</td></tr>
<tr><td>Through <code>this</code>?</td><td>yes in instance code (<code>this.count</code> is still the shared one)</td><td>yes</td></tr></table></div>
<h3>Classic “find the output / error” traps</h3>
<p><b>Trap 1: a static member through a <code>null</code> reference does not throw NullPointerException.</b> The compiler replaces <code>ref.staticMember</code> with <code>ClassName.staticMember</code>, using only the declared type, so the object (or its absence) never matters.</p>
<div data-trace="co-st-null"></div>
<p><b>Trap 2: static methods are hidden, not overridden.</b> A child’s static method with the same signature <b>hides</b> the parent’s, and the <b>declared type</b> of the reference picks which one runs. That is an inheritance topic: see <a href="#/learn/oop/super">Inheritance &amp; Polymorphism → Fields are hidden; methods are overridden</a>.</p>
<p><b>Trap 3: no static local variables.</b> <code>static</code> is only allowed at class level, never inside a method or constructor.</p>
${c(`void test() {
    static int x = 5;   // ❌ COMPILE ERROR: illegal start of expression
}`)}
<p><b>Trap 4: static initializers and static blocks run once, top to bottom, when the class loads</b>, exactly like instance initializers and blocks do for each object.</p>
<div data-trace="co-st-order"></div>
<div data-widget="quiz" data-id="c4"></div>
<div data-widget="quiz" data-id="q4"></div>
<div class="callout trap"><b class="t">Traps seen in the papers</b><ul>
<li>${PP('Spring 2026 Q3, Fall 2024 Q3, Spring 2024 Q3')} <code>obj.count += 10</code>, <code>p.s = 11</code>, <code>obj2.Increment()</code>: if the variable is static, every object sees the change. Spot the word <code>static</code> first.</li>
<li>${PP('Summer 2018 Q2(c)')} <code>this.a++</code> on a static <code>a</code> still changes the one class variable.</li>
<li>${PP('Spring 2026 Q1')} Auto-ID: if <code>nextId</code> is <b>not</b> static, every object starts its own counter and every id is 1001.</li>
<li>${PP('Summer 2025 Q2')} Calling a static method through a reference (<code>s.display()</code>) is legal. It runs the class’s method.</li>
<li>${PP('Fall 2018 Q2(a)')} <code>ClassName.method()</code> in main ⇒ that method must be <code>static</code>.</li>
<li>${PP('Spring 2023 Q4')} Static methods are <b>hidden</b>, not overridden. The version that runs depends on the declared type of the reference (Trap 2 above).</li></ul></div>
<div class="callout trap"><b class="t">“Find the error” traps with static ${PP('Spring 2018 Q5(b), Summer 2023 Q4, Fall 2018 Q2(b)')}</b><ul>
<li><code>par = 5;</code> inside a <code>static { }</code> block, where par is an instance field → error (no object). Fix: make par static or move the line to an instance block.</li>
<li><code>count++</code> or <code>getCount()</code> directly in static <code>main</code> when they are instance members → error. Fix: make them static, or use an object.</li>
<li>A static method returning an instance field (<code>static double getMark() { return mark; }</code>) → error.</li>
<li><code>final static int value;</code> that is never assigned → error. A final static must be set at the declaration or in a static block.</li></ul></div>`
      },
      {
        id: 'references', title: 'References &amp; pass-by-value', qlinks: 'references',
        html: `<p>In Java, everything is <b>strictly pass-by-value, no exceptions</b>. It trips almost everyone up at first because primitives and objects seem to behave differently. The secret is knowing what is actually <b>inside</b> a variable’s box:</p>
<ul><li>A <b>primitive</b> variable holds the actual value (e.g. <code>5</code>).</li>
<li>A <b>reference</b> variable holds the <b>address</b> of an object on the heap (the arrow in the visualisers), not the object itself.</li></ul>
<p>When you pass any variable to a method, Java <b>copies whatever is inside that box</b> into the parameter.</p>
<h3>1. Passing a primitive: a copy of the value</h3>
<p>The method receives a copy of the number. Changing the parameter has <b>zero</b> effect on the original variable.</p>
<div data-trace="pv-prim"></div>
<h3>2. Passing a reference: a copy of the address</h3>
<p>Java copies the <b>address</b> into the parameter, so the caller’s variable and the parameter point to the <b>same</b> object. What happens next depends on what the method does:</p>
<ul><li><b>A. Mutating the object</b> (<code>d.name = "Max"</code>) follows the copied address to the shared object and changes it. ✅ The caller sees the change.</li>
<li><b>B. Reassigning the parameter</b> (<code>d = new Dog("Rocky")</code>) overwrites only the local copy of the address. ❌ The caller’s variable still points to the original object.</li></ul>
<div data-trace="pv-dog"></div>
<p>Both actions, plus a primitive, in one short method:</p>
<div data-trace="demo-pass"></div>
<div class="callout tip"><b class="t">One-line test</b>Look at each line inside the method. <code>param = …</code> → no effect outside. <code>param.field = …</code> or <code>param[i] = …</code> → visible outside.</div>
<h3>3. The classic proof: why <code>swap()</code> fails</h3>
<p>If Java were pass-by-reference, a <code>swap(a, b)</code> method could swap two of main’s variables. In Java it never can, neither for primitives nor for references: it only swaps the <b>local copies</b> ${PP('Spring 2019 Q6, Spring 2022 Q5, Fall 2017 Q2')}.</p>
<div data-trace="pv-swap"></div>
<p>To swap two objects inside a method you must swap their <b>fields</b> (mutation, Action A) ${PP('Spring 2018 Q1, Fall 2021 Q3')}. Both versions side by side:</p>
<div data-trace="co-swap"></div>
<h3>4. Bonus trap: immutable objects (String, Integer, Double…)</h3>
<p>String and the wrapper classes are <b>immutable</b>: they have no method or field that changes them in place. Anything that looks like a change (<code>s + " World"</code>, <code>n + 1</code>) builds a <b>new</b> object and reassigns the local parameter, which is Action B. So passing them can never change the caller’s value.</p>
<div data-trace="pv-immutable"></div>
<h3>Quick exam cheat sheet</h3>
<div class="table-wrap"><table><tr><th>Inside the method</th><th>Caller’s variable affected?</th><th>Why</th></tr>
<tr><td><code>x = 50;</code> (primitive reassignment)</td><td>❌ No</td><td>x is a copy of the primitive value.</td></tr>
<tr><td><code>obj = new Thing();</code> (reference reassignment)</td><td>❌ No</td><td>obj is a copy of the address; pointing it elsewhere doesn’t move the caller’s arrow.</td></tr>
<tr><td><code>obj.field = 50;</code> or <code>arr[0] = 50;</code> (mutation)</td><td>✅ Yes</td><td>The caller’s variable and the parameter hold the same address, so they share the object/array.</td></tr>
<tr><td><code>s = s + "!";</code> on a String / Integer</td><td>❌ No</td><td>Immutable: that creates a new object, a reassignment.</td></tr>
<tr><td><code>swap(a, b)</code> swapping parameters</td><td>❌ No</td><td>Only the local copies are swapped.</td></tr></table></div>
<h3>Reassignment chains: track objects, not names</h3>
<p>Number every object as it is created and move the arrows one line at a time. Each line uses the arrows <b>as they are now</b> ${PP('Fall 2018 Q6(a)')}.</p>
<div data-trace="co-rotate"></div>
<div data-widget="quiz" data-id="c8"></div>
<div class="callout trap"><b class="t">More traps seen in the papers</b><ul>
<li>${PP('Summer 2019 Q4(a)')} A method that does <code>return new Student(...)</code> gives back a <b>different</b> object; the original is unchanged unless the method also changed its fields.</li>
<li>${PP('Summer 2020 Q3')} Two different objects can hold the same values (both have id 2). Draw them as two boxes.</li>
<li>${PP('Summer 2022 Q3(b)')} resetPoint1 does <code>p = new Point()</code> (no effect outside); resetPoint2 does <code>p.x = 0</code> (visible). Check each line with the one-line test.</li></ul></div>`
      },
      {
        id: 'gc', title: 'Garbage collection &amp; reference diagrams', qlinks: 'gc',
        html: `<p>An object becomes <b>eligible for garbage collection</b> when <b>no live reference</b> can reach it. You can’t force GC; you can only make objects unreachable.</p>
<h3>Four ways an object becomes unreachable</h3><ol>
<li><b>Set to null:</b> <code>s = null;</code> (only if s was the last reference)</li>
<li><b>Re-assign:</b> <code>s1 = s2;</code> (s1’s old object may be lost)</li>
<li><b>Anonymous object:</b> <code>new Student("X");</code> as a statement, or <code>method(new Student())</code> once the method returns</li>
<li><b>Method ends:</b> objects referenced only by that method’s local variables</li></ol>
<div class="callout tip"><b class="t">How to count in the exam</b>1. Draw every object as a box (number them). 2. Process the assignments in order, moving arrows. 3. At the end, count boxes with <b>zero</b> incoming arrows from live variables. Don’t count objects that are still reachable through another object’s field or an array.</div>
<p>The reassignment trace in the previous section is a complete GC question: 4 objects created, 2 eligible. The diagram questions ${PP('Fall 2019 Q2(a), Summer 2020 Q3')} ask you to draw this picture at each <code>// 1</code>, <code>// 2</code> comment: variables on the left, objects on the right, arrows between them, and the unreachable objects marked.</p>
<div class="callout trap"><b class="t">Traps seen in the papers</b><ul>
<li>${PP('Spring 2025 Q4(b)')} <code>b1 = null;</code> doesn’t delete anything when <code>b2</code> still points to the same object.</li>
<li>${PP('Spring 2022 Q5(b)')} Before saying “garbage”, check every variable: the object may still be held by another reference such as p3.</li>
<li>${PP('Fall 2020 Q1(b)')} Copying a field value (<code>this.val = a.val</code>) copies an int, not the object. It does not keep the other object alive.</li></ul></div>`
      },
      {
        id: 'encapsulation', title: 'Encapsulation, access modifiers, getters &amp; setters', qlinks: 'encapsulation',
        html: `<p>Encapsulation = make the fields <code>private</code> and expose controlled access through methods. That lets the class enforce its own rules (balance ≥ 0, age not negative, read-only id).</p>
<h3>1. The four access modifiers</h3>
<div class="table-wrap"><table><tr><th>Modifier</th><th>Same class</th><th>Same package</th><th>Subclass (other package)</th><th>Everywhere</th></tr>
<tr><td><code>private</code></td><td>✅</td><td>❌</td><td>❌</td><td>❌</td></tr>
<tr><td>(default, none)</td><td>✅</td><td>✅</td><td>❌</td><td>❌</td></tr>
<tr><td><code>protected</code></td><td>✅</td><td>✅</td><td>✅ <small>(through its own type only, see 3)</small></td><td>❌</td></tr>
<tr><td><code>public</code></td><td>✅</td><td>✅</td><td>✅</td><td>✅</td></tr></table></div>
<div class="callout note"><b class="t">Top-level classes vs class members</b><ul>
<li>A <b>top-level</b> class (the outer class in a .java file) can only be <code>public</code> or package-private (no modifier). <code>private class Shop</code> or <code>protected class Shop</code> at the top level → compile error: “modifier private not allowed here”.</li>
<li><b>Fields, constructors, methods and nested classes</b> can use all four modifiers.</li></ul></div>
<div data-widget="quiz" data-id="c13"></div>

<h3>2. Encapsulation in practice: getters &amp; setters</h3>
<ol><li>Declare the instance variables <code>private</code>, so other classes can’t corrupt them directly (e.g. set a balance to -5000).</li>
<li>Provide <code>public</code> <b>getters</b> to read values and <code>public</code> <b>setters with validation</b> to change them safely.</li></ol>
<p>Step through it: the bad value -999 has no way in except the setter, and the setter refuses it. The constructor reuses the setter, so the starting balance is checked too.</p>
<div data-trace="co-enc-bank"></div>
<ul><li><b>Read-only</b> field: a getter, no setter (<code>getAccountNumber()</code>), often plus <code>final</code>. <b>Write-only</b> field: a setter, no getter (e.g. <code>setPassword(...)</code>).</li>
<li>Getter for a boolean is usually <code>isX()</code> (<code>isActive()</code>); for anything else <code>getX()</code>.</li></ul>

<h3>3. The <code>protected</code> trap (a big exam topic)</h3>
<p>Students often think protected means “usable in any subclass, anywhere”. That is only half true when the subclass is in a <b>different package</b>:</p>
<ul><li>✅ The subclass <b>can</b> use the protected member it inherited itself: <code>code</code>, <code>this.code</code>, or through a <code>Child</code> reference.</li>
<li>❌ It <b>cannot</b> use it through a reference of the <b>Parent</b> type, even if that reference actually points to a Child.</li></ul>
${c(`// File 1: alpha/Parent.java
package alpha;

public class Parent {
    protected int code = 42;
}`)}
${c(`// File 2: beta/Child.java
package beta;
import alpha.Parent;

public class Child extends Parent {
    void testAccess() {
        System.out.println(code);           // ✅ LEGAL: inherited directly
        System.out.println(this.code);      // ✅ LEGAL: accessed via Child instance

        Child c = new Child();
        System.out.println(c.code);         // ✅ LEGAL: reference type is Child

        Parent p = new Parent();
        // System.out.println(p.code);      // ❌ COMPILE ERROR: protected member via Parent reference outside package alpha!

        Parent poly = new Child();
        // System.out.println(poly.code);   // ❌ COMPILE ERROR: compiler checks reference type (Parent), not runtime object!
    }
}`)}
<div class="table-wrap"><table><tr><th>Line inside Child (package beta)</th><th>Reference type</th><th>Compiles?</th></tr>
<tr><td><code>code</code> / <code>this.code</code></td><td>Child (itself)</td><td>✅</td></tr>
<tr><td><code>c.code</code></td><td>Child</td><td>✅</td></tr>
<tr><td><code>p.code</code></td><td>Parent</td><td>❌ “code has protected access in Parent”</td></tr>
<tr><td><code>poly.code</code></td><td>Parent (object is a Child)</td><td>❌ same error: the compiler only looks at the declared type</td></tr>
<tr><td>any of these from a class in package <code>alpha</code></td><td>any</td><td>✅ same package, so protected acts like default</td></tr></table></div>
<div data-widget="quiz" data-id="c11"></div>

<h3>4. The encapsulation leak: returning mutable objects or arrays</h3>
<p>Even with a <code>private</code> field, handing out a direct reference to a mutable object (an array, a <code>Date</code>, a list) breaks encapsulation: the caller can change your data without going through any setter.</p>
${c(`import java.util.Arrays;

public class Grades {
    private int[] scores;

    public Grades(int[] scores) {
        // Defensive copy on input so caller's later changes don't affect this object
        this.scores = scores.clone();
    }

    // ❌ LEAKY GETTER: Returns direct reference to private array!
    /*
    public int[] getScores() {
        return scores;
    }
    */

    // ✅ PROPER ENCAPSULATION: Returns a defensive copy
    public int[] getScores() {
        return scores.clone();
    }

    public static void main(String[] args) {
        int[] initial = {85, 90};
        Grades g = new Grades(initial);

        int[] leaked = g.getScores();
        leaked[0] = 0; // Modifies the copy, NOT g's private array!

        System.out.println(Arrays.toString(g.getScores()));
    }
}
// Output: [85, 90]`)}
<p>The visualiser puts a leaky class and the safe class side by side. Watch which arrays the arrows point to: the leaky object shares array #1 with main, the safe one never does.</p>
<div data-trace="co-enc-leak"></div>
<div class="callout tip"><b class="t">Rule</b>Copy <b>in</b> (constructor/setter: <code>this.scores = scores.clone();</code>) and copy <b>out</b> (getter: <code>return scores.clone();</code>). Strings need no copy: they are immutable.</div>

<h3>5. Classic exam traps &amp; “find the error” rules</h3>
<p>Each trap with a small program that shows what compiles and what fails.</p>

<h4>Trap 1: private members are NOT inherited</h4>
<p>A subclass can’t read or call the parent’s private fields or methods by name. It must go through public or protected methods.</p>
${c(`class Animal {
    private String secretId = "A-99";

    public String getSecretId() {
        return secretId;
    }
}

class Dog extends Animal {
    void printId() {
        // System.out.println(secretId);      // ❌ COMPILE ERROR: secretId has private access in Animal
        System.out.println(getSecretId());    // ✅ LEGAL: uses inherited public getter
    }

    public static void main(String[] args) {
        new Dog().printId();
    }
}
// Output: A-99`)}
<p class="muted">The Dog object still <b>contains</b> secretId (the getter reads it). Dog’s code just can’t name it.</p>

<h4>Trap 2: private is per class, not per object</h4>
<p>private means “visible only inside this class”, not “visible only to this object”. One BankAccount can directly use the private fields of <b>another</b> BankAccount passed into a method or a copy constructor.</p>
<div data-trace="co-enc-transfer"></div>
<div data-widget="quiz" data-id="c12"></div>

<h4>Trap 3: an override can’t narrow access</h4>
<p>Keep the same visibility or make it wider (protected → public). Making it stricter (public → protected or private) is a compile error.</p>
${c(`class Parent {
    protected void greet() {
        System.out.println("Hello from Parent");
    }

    public void work() {
        System.out.println("Parent working");
    }
}

class Child extends Parent {
    // ✅ LEGAL: Widening visibility from 'protected' to 'public'
    @Override
    public void greet() {
        System.out.println("Hello from Child");
    }

    // ❌ COMPILE ERROR: Attempting to narrow visibility from 'public' to 'protected'
    /*
    @Override
    protected void work() {
        System.out.println("Child working");
    }
    */
}`)}
<div class="callout note"><b class="t">Why Java enforces this</b><code>Parent p = new Child();</code> is allowed, and anyone holding a Parent reference expects <code>p.work()</code> to be public. If Child could hide work(), that promise would break.</div>
<div data-widget="quiz" data-id="c14"></div>

<h4>Trap 4: no access modifiers on local variables</h4>
<p>Locals live only inside their method or block. No other class could ever reach them, so public/private/protected are forbidden. The only modifier allowed on a local is <code>final</code>.</p>
${c(`public class LocalModifierTrap {
    private int instanceVar = 10;             // ✅ LEGAL: field at class level

    public void calculate() {
        // private int localVar = 20;         // ❌ COMPILE ERROR: illegal start of expression
        // public String msg = "Hi";          // ❌ COMPILE ERROR: illegal start of expression

        final int constantLocal = 30;         // ✅ LEGAL: 'final' is the only modifier allowed here
        int normalLocal = 40;                 // ✅ LEGAL: no access modifier
        System.out.println(constantLocal + normalLocal);   // 70
    }
}`)}
<p class="muted"><code>static</code> on a local is an error too (see the <a href="#/learn/class-object/static">static</a> section).</p>

<h4>Trap 5: private constructors (utility classes &amp; Singleton)</h4>
<p>A private constructor stops any <b>other</b> class from calling <code>new ClassName()</code>.</p>
<p><b>A. Utility class</b>: all methods static, no objects needed (like <code>java.lang.Math</code>).</p>
${c(`class MathHelper {
    // Private constructor prevents instantiation
    private MathHelper() {}

    public static int square(int n) {
        return n * n;
    }
}

public class TestUtility {
    public static void main(String[] args) {
        // MathHelper m = new MathHelper();   // ❌ COMPILE ERROR: MathHelper() has private access
        System.out.println(MathHelper.square(6)); // ✅ LEGAL: called via class name
    }
}
// Output: 36`)}
<p><b>B. Singleton pattern</b>: only the class itself can call <code>new Database()</code>, so every caller gets the same shared object.</p>
<div data-trace="co-enc-singleton"></div>
<div class="callout tip"><b class="t">Marks you can collect every trimester ${PP('Summer 2024 Q1, Fall 2024 Q1')}</b>Getter: <code>public double getSalary() { return salary; }</code>. Setter: <code>public void setSalary(double salary) { this.salary = salary; }</code>. Add validation in the setter (<code>if (age &gt;= 0)</code>) and call the setter from the constructor ${PP('Summer 2025 Q3, Fall 2023 Q2(a)')}.</div>
<div class="callout trap"><b class="t">Traps seen in the papers</b><ul>
<li>${PP('Summer 2019 Q2(a), Spring 2025 Q4(a)')} Reading <code>s1.name</code> from another class when name is private → error. Use the getter.</li>
<li>${PP('Fall 2025 Q3')} Calling a method needs <code>()</code>: <code>phone.getImei_no</code> without parentheses is a compile error.</li>
<li>${PP('Spring 2026 Q1')} Compare Strings with <code>.equals()</code>, not <code>==</code> (that compares references).</li>
<li>${PP('Spring 2018 Q4(b)')} Overriding equals needs the parameter type <code>Object</code>: <code>public boolean equals(Object o)</code>. <code>equals(Voter o)</code> overloads instead.</li></ul></div>`
      },
      {
        id: 'overloading', title: 'Method overloading', qlinks: 'overloading',
        html: `<p>Same method name, <b>different parameter lists</b> (number, types, or order of types). The compiler picks the version whose parameters match the arguments.</p>
<ul><li><b>Signature</b> = name + parameter types. Return type and parameter names are not part of it.</li>
<li>Exact match wins. Otherwise Java widens: <code>int → long → float → double</code>; <code>char → int</code>.</li>
<li><code>4.8</code> is a <b>double</b> literal; <code>4.8f</code> is a float; <code>5</code> is an int.</li>
<li>Constructors can be overloaded too, which is the basis of every this() chain question.</li></ul>
<div data-widget="quiz" data-id="q8"></div>
<div class="callout trap"><b class="t">Traps seen in the papers</b><ul>
<li>${PP('Fall 2021 Q2(a)')} <code>void f1(int a, int b)</code> and <code>void f1(int x, int y)</code> in one class → duplicate method. Renaming parameters doesn’t make a new signature.</li>
<li>${PP('Fall 2022 Q1')} <code>new GoT(4.8)</code> picks <code>GoT(double)</code>, not <code>GoT(float)</code>.</li>
<li>${PP('Fall 2017 Q6(c)')} <code>new Product("F", 10.5)</code> doesn’t compile if the parameter is <code>float</code>: write <code>10.5f</code>.</li>
<li>${PP('Fall 2019 Q1(a)')} Overloads may have different return types, but that is not what makes them different.</li></ul></div>`
      },
      {
        id: 'final', title: '<code>final</code>', qlinks: 'final',
        html: `<div class="table-wrap"><table><tr><th>final on…</th><th>Means</th></tr>
<tr><td>local variable / field</td><td>assigned exactly once</td></tr>
<tr><td>reference</td><td>can’t be re-pointed; the <b>object can still change</b></td></tr>
<tr><td>instance field</td><td>must be set by the end of <b>every</b> constructor (or at declaration / in an instance block)</td></tr>
<tr><td>static field</td><td>must be set at declaration or in a static block</td></tr>
<tr><td>method</td><td>can’t be overridden</td></tr>
<tr><td>class</td><td>can’t be extended</td></tr></table></div>
<div data-widget="quiz" data-id="q6"></div>
<div class="callout trap"><b class="t">Traps seen in the papers</b><ul>
<li>${PP('Spring 2023 Q5')} <code>point.f = 5;</code> on a final field → error. <code>point.p.x = 10;</code> through a final reference → fine (the object changes, the arrow doesn’t). <code>point.p = new Point(1, 5);</code> → error.</li>
<li>${PP('Spring 2023 Q5')} Hidden runtime bug: a field <code>Point p = new Point(1, 2);</code> <b>inside class Point</b> makes every Point create another Point, forever → <code>StackOverflowError</code> when the program runs.</li>
<li>${PP('Fall 2025 Q3')} A final instance field can’t be assigned in a setter. Set it once: at the declaration, in an instance block, or in every constructor.</li>
<li>${PP('Spring 2018 Q5(b)')} <code>var = 15;</code> in a method when <code>var</code> is <code>static final</code> and already set in the static block → error.</li></ul></div>`
      },
      {
        id: 'strings', title: 'String <code>+</code> and printing tricks', qlinks: 'strings',
        html: `<p><code>+</code> is evaluated <b>left to right</b>. While both sides are numbers it adds; once one side is a String, it joins text. A <code>char</code> in arithmetic is its number code ('a' = 97, 'A' = 65, '0' = 48).</p>
<div data-widget="concat"></div>
<ul><li><code>println(obj)</code> calls <code>obj.toString()</code>. Without your own toString you get something like <code>Student@1b6d3586</code>.</li>
<li><code>null</code> joined to a String prints the word <code>null</code>.</li>
<li>doubles print with at least one decimal: <code>5</code> stored in a double prints <code>5.0</code>; <code>3.70</code> prints <code>3.7</code>.</li>
<li><code>print</code> vs <code>println</code>: watch for line breaks in the expected output.</li></ul>
<div class="callout trap"><b class="t">Traps seen in the papers</b><ul>
<li>${PP('Fall 2018 Q6(b)')} <code>"Sum: " + 2 + 3</code> → <code>Sum: 23</code>. Use <code>"Sum: " + (2 + 3)</code> to add first. And <code>'a' + 2</code> → <code>99</code>.</li>
<li>${PP('Fall 2023 Q2(b)')} In “write code” answers, put the arithmetic in parentheses: <code>"Total bill: " + (a * b + c)</code>.</li>
<li>${PP('Spring 2023 Q1')} Copy printed strings exactly, typos included. If the paper says “form a constructor”, write “form”.</li></ul></div>
<div data-widget="quiz" data-id="q5"></div>`
      },
      {
        id: 'access', title: 'Packages', qlinks: 'access',
        html: `<p>A package is both a <b>naming</b> mechanism (two classes can share a simple name in different packages) and a <b>visibility</b> mechanism (default-access members are visible only inside their package).</p>
${c(`// File: shop/Item.java
package shop;
public class Item {            // public → usable from other packages
    public Item() { }          // public constructor too!
}

// File: app/Main.java
package app;
import shop.Item;              // or: import shop.*;
public class Main { ... }`)}
<div class="callout trap"><b class="t">Trap</b>A class in another package needs: the class to be <code>public</code>, an <code>import</code>, and a <code>public</code> (or, for subclasses, <code>protected</code>) constructor/method. Missing any one of them is a “find the error” mark ${PP('Spring 2022 Q5(a), Fall 2020 Q2(a), Spring 2018 Q1(b)')}.</div>
<div class="callout trap"><b class="t">More traps seen in the papers</b><ul>
<li>${PP('Spring 2023 Q2')} <code>M1.M2</code> is a separate package from <code>M1</code>. Default members of M1 are not visible in M1.M2.</li>
<li>${PP('Summer 2021 Q1')} A subclass in another package still can’t touch the parent’s <b>private</b> fields. It needs getters, or <code>protected</code>.</li>
<li>${PP('Fall 2022 Q3')} If the parent class has only parameterised constructors, each child constructor must call <code>super(args)</code> on its first line.</li></ul></div>`
      },
      {
        id: 'playbook', title: 'Exam playbook: every trick, by question type',
        html: `<p>The tricks from all the past Class &amp; Object questions, grouped by what the question asks you to do. Use this as the last read before the exam.</p>
<h3>📝 “Write the output”</h3><ol>
<li>Static blocks of the <b>class with main</b> print first, before main’s first line, wherever they are written.</li>
<li>Other classes load on <b>first use</b>, possibly in the middle of an expression or a <code>this(...)</code> argument. Their static part runs then, once.</li>
<li>For each <code>new</code>: defaults → field initializers and instance blocks top to bottom (constructors skipped) → constructor body.</li>
<li>A <code>this(...)</code> chain: instance blocks run once (in the constructor without <code>this(...)</code>); bodies print innermost first, outermost last.</li>
<li>A bare name inside a method or constructor is the <b>parameter</b> if one has that name; only <code>this.x</code> is the field. <code>x = x</code> does nothing.</li>
<li><code>static</code> variable ⇒ one box for everyone, whether written <code>obj.x</code>, <code>this.x</code> or <code>Class.x</code>.</li>
<li><code>a = c++</code> gives the old value; <code>++c</code> the new one.</li>
<li><code>t3 = t1</code> creates no object; changing <code>t3.id</code> changes t1’s object.</li>
<li>A method can change an object’s fields (visible outside) but not re-point the caller’s variable.</li>
<li>Track <b>objects</b>, not variable names (a parameter called c1 can hold main’s c2).</li>
<li>Printing: int in a double field → <code>.0</code>; unset String → <code>null</code>; <code>"Sum: " + 2 + 3</code> → <code>Sum: 23</code>; char + int → a number.</li>
<li>Anonymous objects (<code>new X()</code> with no variable) still run every initializer and constructor, and their prints come before the enclosing statement’s print.</li></ol>
<h3>🗑 “How many objects are eligible for GC?” / “Draw the diagram”</h3><ol>
<li>Number every <code>new</code>, including anonymous ones on their own line.</li>
<li>Apply assignments one at a time to the current arrows.</li>
<li>Count objects that no live variable (or reachable object/array) points to. Copying a field’s value does not keep an object alive.</li></ol>
<h3>🔧 “Find and fix the errors”</h3>
<div class="table-wrap"><table><tr><th>Look for</th><th>Why it fails</th></tr>
<tr><td><code>void</code> in front of a “constructor”</td><td>It is now a method; <code>new X(args)</code> finds no constructor.</td></tr>
<tr><td><code>new X()</code> when X has only parameterised constructors</td><td>The free default constructor is gone.</td></tr>
<tr><td><code>this(...)</code> not on line 1; <code>this.X(...)</code>; two constructors calling each other</td><td>Constructor-call rules.</td></tr>
<tr><td><code>this</code>, instance fields or instance methods used in a static method or static block</td><td>No current object in a static context.</td></tr>
<tr><td>final field assigned twice, in a setter, or never; <code>static final</code> not set at declaration or in a static block</td><td>final means exactly once.</td></tr>
<tr><td>Two methods with the same name and parameter types</td><td>Names of parameters and return type don’t count.</td></tr>
<tr><td><code>private</code> member used from another class; missing <code>public</code>/<code>import</code> across packages; sub-package assumed to be the same package</td><td>Access rules.</td></tr>
<tr><td>Method called without <code>()</code>; identifier like <code>#x</code> or <code>2x</code>; <code>10.5</code> passed to a float</td><td>Syntax and types.</td></tr>
<tr><td>Local variable used before it is assigned, or outside its block</td><td>Locals have no default and live only in their block.</td></tr>
<tr><td>A field <code>X p = new X();</code> inside class X</td><td>Compiles, but runs forever → StackOverflowError.</td></tr></table></div>
<h3>✍️ “Write the class”</h3><ol>
<li>private fields → public getters/setters (<code>getX</code>, <code>isX</code> for boolean) with <code>this.x = x</code>.</li>
<li>Validation in the setter; constructor calls the setter.</li>
<li>Default, parameterised and copy constructors, chained with <code>this(...)</code>.</li>
<li>Auto-ID: <code>private static int nextId = 1001;</code> and <code>id = nextId++;</code> in the constructor.</li>
<li><code>toString()</code> for printing an object; <code>equals(Object o)</code> for comparing; <code>.equals</code> for Strings.</li>
<li>Read the expected output for types (<code>.0</code> ⇒ double) and copy strings exactly.</li>
<li>Wrap arithmetic in parentheses inside a println.</li></ol>`
      }
    ]
  });
})();

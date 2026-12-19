// Lab Mid (Classes 1, 2, 3, 4, 6): write-a-program problems, one or more per topic, grouped by lab class.
// Outputs come from real Java (verify/ → lab-outputs.js).
(function () {
  const { code } = OOP;
  const add = OOP.labAdd;

  // ====================================================================== CLASS 1
  add('lm-t1', [
    {
      id: 'w1-1', title: 'Class, object, constructors, this, default values', short: 'Book: default + parameterised constructor, display()',
      prompt: '<p>Write a class <b>Book</b> with fields title (String), author (String), pages (int), price (double) and available (boolean).</p><ul><li>A <b>default constructor</b> that sets nothing (so you can see the default values).</li><li>A <b>parameterised constructor</b> (title, author, pages, price) that uses <code>this</code> and sets available to true.</li><li><code>display()</code> prints all fields on one line.</li><li><code>applyDiscount(double percent)</code> reduces the price.</li></ul><p>In main: create one book with each constructor, display both, discount the second by 10% and display it again. Then make a second reference to the same book, change the title through it, and show that both references see the change.</p>',
      idea: '<p>Default values: String → <code>null</code>, int → <code>0</code>, double → <code>0.0</code>, boolean → <code>false</code>. <code>this.title = title</code> is needed because the parameter has the same name as the field. Copying a reference (<code>Book b3 = b2</code>) does <b>not</b> copy the object.</p>',
      code: code`
class Book {
    String title;
    String author;
    int pages;
    double price;
    boolean available;

    Book() { }                                   // default constructor

    Book(String title, String author, int pages, double price) {
        this.title = title;                      // this.field = parameter
        this.author = author;
        this.pages = pages;
        this.price = price;
        this.available = true;
    }

    void display() {
        System.out.println(title + " | " + author + " | " + pages + " pages | " + price + " Tk | available: " + available);
    }

    void applyDiscount(double percent) {
        price = price - price * percent / 100;
    }
}

public class Main {
    public static void main(String[] args) {
        Book b1 = new Book();
        Book b2 = new Book("Himu", "Humayun Ahmed", 120, 250);
        b1.display();
        b2.display();

        b2.applyDiscount(10);
        b2.display();

        Book b3 = b2;            // same object, two references
        b3.title = "Himu Rimande";
        b2.display();
        System.out.println(b2 == b3);
    }
}`,
      explain: '<p>b1 prints the defaults: <code>null | null | 0 pages | 0.0 Tk | available: false</code>. After the 10% discount the price is 225.0. b3 and b2 point to the same object, so <code>b2 == b3</code> is true and the title change shows through b2.</p>'
    },
    {
      id: 'w1-2', title: 'static variable and static method', short: 'Visitor: static counter gives each object an id',
      prompt: '<p>Write a class <b>Visitor</b> with a <code>static int count</code>, an instance field <code>id</code> and a name. Every new Visitor increases count and gets <code>id = count</code>. Add a <b>static</b> method <code>showCount()</code> and an instance method <code>show()</code>. In main: create 3 visitors, show each, call <code>Visitor.showCount()</code>, then show that <code>v1.count</code> and <code>Visitor.count</code> are the same variable.</p>',
      idea: '<p>A static variable has <b>one copy shared by all objects</b>; an instance variable has one copy per object. A static method can be called with the class name and cannot use instance fields (no <code>this</code>).</p>',
      code: code`
class Visitor {
    static int count = 0;     // shared by all objects
    int id;                   // one per object
    String name;

    Visitor(String name) {
        this.name = name;
        count++;
        id = count;
    }

    void show() {
        System.out.println("Visitor #" + id + ": " + name);
    }

    static void showCount() {
        System.out.println("Total visitors: " + count);
        // System.out.println(name);   // ERROR: non-static variable name cannot be referenced from a static context
    }
}

public class Main {
    public static void main(String[] args) {
        Visitor.showCount();
        Visitor v1 = new Visitor("Ayan");
        Visitor v2 = new Visitor("Bristy");
        Visitor v3 = new Visitor("Chayan");
        v1.show();
        v2.show();
        v3.show();
        Visitor.showCount();

        v1.count = 100;           // changes the ONE shared variable
        System.out.println(Visitor.count + " " + v2.count + " " + v3.count);
    }
}`,
      explain: '<p>Before any object exists, count is already 0 (static variables exist without objects). After <code>v1.count = 100</code>, every reference reads 100 because there is only one count.</p>'
    },
    {
      id: 'w1-3', title: 'static block, initialization block, constructor order + GC', short: 'Which prints first? How many objects are garbage?',
      prompt: '<p>Write a class <b>Lamp</b> with a static block, an instance initialization block and two constructors (no-arg and one taking a colour) that each print a line. In main: print "main starts", create two Lamps (one with each constructor), then set references so that some objects become eligible for garbage collection, and print how many.</p>',
      idea: '<p>Order: the <b>static block</b> runs once, when the class is first used. For every <code>new</code>: the <b>instance block</b> runs first, then the constructor body. An object is eligible for GC when no reference points to it.</p>',
      code: code`
class Lamp {
    String colour;
    static int made;

    static {
        System.out.println("static block: Lamp class loaded");
        made = 0;
    }

    {
        made++;
        System.out.println("init block: making lamp " + made);
    }

    Lamp() {
        colour = "white";
        System.out.println("Lamp() constructor: " + colour);
    }

    Lamp(String colour) {
        this.colour = colour;
        System.out.println("Lamp(String) constructor: " + colour);
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println("main starts");
        Lamp a = new Lamp();
        Lamp b = new Lamp("blue");
        Lamp c = new Lamp("red");

        a = b;          // the white lamp has no reference now → eligible for GC
        c = null;       // the red lamp has no reference now → eligible for GC
        System.out.println("Objects created: " + Lamp.made);
        System.out.println("Eligible for GC: 2 (white and red)");
        System.out.println("a and b both point to the " + a.colour + " lamp");
    }
}`,
      explain: '<p>"main starts" prints <b>before</b> the static block because Lamp is not loaded until it is first used (<code>new Lamp()</code>). The init block runs before each constructor. After <code>a = b</code> and <code>c = null</code>, the white and red lamps are unreachable.</p>'
    },
    {
      id: 'w1-4', title: 'final variables (constant, final field set in constructor)', short: 'Product: final static VAT, final id',
      prompt: '<p>Write a class <b>Product</b> with a constant <code>static final double VAT = 0.15</code>, a <code>final int id</code> set once in the constructor, a name and a price. Add <code>priceWithVat()</code> and <code>show()</code>. In main create two products and show them. Put comments on the lines that would not compile (changing VAT or id).</p>',
      idea: '<p>A <code>final</code> variable can be assigned only once. A <code>final</code> field without a value must be set in <b>every</b> constructor. <code>static final</code> = a class-wide constant, usually in CAPITALS.</p>',
      code: code`
class Product {
    static final double VAT = 0.15;   // constant
    static int nextId = 1;
    final int id;                     // blank final: must be set in the constructor
    String name;
    double price;

    Product(String name, double price) {
        id = nextId++;
        this.name = name;
        this.price = price;
    }

    double priceWithVat() {
        return price + price * VAT;
    }

    void show() {
        System.out.printf("#%d %s: %.2f (with VAT %.2f)%n", id, name, price, priceWithVat());
    }
}

public class Main {
    public static void main(String[] args) {
        Product p1 = new Product("Rice 5kg", 450);
        Product p2 = new Product("Oil 1L", 190);
        p1.show();
        p2.show();
        p2.price = 200;                   // OK: price is not final
        p2.show();
        // p1.id = 10;                    // ERROR: cannot assign a value to final variable id
        // Product.VAT = 0.10;            // ERROR: cannot assign a value to final variable VAT
        final int discount = 5;
        // discount = 10;                 // ERROR: final local variable
        System.out.println("Discount: " + discount + "%");
    }
}`,
      explain: '<p><code>nextId++</code> gives 1 to p1 and 2 to p2. 450 × 1.15 = 517.50. printf with <code>%.2f</code> prints two decimals.</p>'
    }
  ]);

  // ====================================================================== CLASS 2
  add('lm-t2', [
    {
      id: 'w2-1', title: '1D array + Scanner: sum, average, max, min, count', short: 'Read n numbers, then analyse them',
      prompt: '<p>Read <code>n</code>, then n integers into an array (Scanner). Print the numbers using a for-each loop, then the sum, the average (2 decimals), the maximum, the minimum and how many are even.</p>',
      idea: '<p>Create the array <b>after</b> reading n: <code>int[] a = new int[n];</code>. Start max and min at <code>a[0]</code> (not 0). Cast before dividing: <code>(double) sum / n</code>.</p>',
      stdin: '6\n12 7 25 -3 8 14',
      code: code`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("How many numbers? ");
        int n = sc.nextInt();
        int[] a = new int[n];
        System.out.print("Enter " + n + " numbers: ");
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println();

        System.out.print("Numbers:");
        for (int x : a) System.out.print(" " + x);
        System.out.println();

        int sum = 0, max = a[0], min = a[0], even = 0;
        for (int x : a) {
            sum += x;
            if (x > max) max = x;
            if (x < min) min = x;
            if (x % 2 == 0) even++;
        }
        System.out.println("Sum: " + sum);
        System.out.printf("Average: %.2f%n", (double) sum / n);
        System.out.println("Max: " + max + ", Min: " + min);
        System.out.println("Even numbers: " + even);
    }
}`,
      explain: '<p>Sum = 63, average 63 / 6 = 10.50. Without the cast, <code>sum / n</code> is integer division (10). Starting min at 0 would be wrong for all-positive input.</p>'
    },
    {
      id: 'w2-2', title: 'Array algorithms: reverse, search, second largest, copy', short: 'Classic operations on a hard-coded array',
      prompt: '<p>Given <code>int[] a = {4, 9, 2, 9, 7, 1}</code>: (1) make a <b>copy</b> (a real copy, not a second reference); (2) reverse the copy in place; (3) linear-search for 7 and for 5 (print the index or "not found"); (4) find the second largest <b>distinct</b> value; (5) print both arrays.</p>',
      idea: '<p><code>int[] b = a;</code> only copies the reference. Copy element by element (or <code>a.clone()</code>). Reverse: swap <code>b[i]</code> with <code>b[len-1-i]</code> for i &lt; len/2. Second largest: track largest and second, and skip values equal to the largest.</p>',
      code: code`
public class Main {
    static int search(int[] arr, int key) {
        for (int i = 0; i < arr.length; i++)
            if (arr[i] == key) return i;
        return -1;
    }

    public static void main(String[] args) {
        int[] a = {4, 9, 2, 9, 7, 1};

        int[] b = new int[a.length];               // real copy
        for (int i = 0; i < a.length; i++) b[i] = a[i];

        for (int i = 0; i < b.length / 2; i++) {    // reverse in place
            int t = b[i];
            b[i] = b[b.length - 1 - i];
            b[b.length - 1 - i] = t;
        }

        int[] keys = {7, 5};
        for (int k : keys) {
            int idx = search(a, k);
            System.out.println(k + (idx >= 0 ? " found at index " + idx : " not found"));
        }

        int largest = Integer.MIN_VALUE, second = Integer.MIN_VALUE;
        for (int x : a) {
            if (x > largest) { second = largest; largest = x; }
            else if (x > second && x != largest) second = x;
        }
        System.out.println("Largest: " + largest + ", second largest: " + second);

        System.out.print("Original:");
        for (int x : a) System.out.print(" " + x);
        System.out.print("\nReversed copy:");
        for (int x : b) System.out.print(" " + x);
        System.out.println();
    }
}`,
      explain: '<p>The original stays unchanged because b is a separate array. The second largest distinct value is 7 (the second 9 is skipped by <code>x != largest</code>).</p>'
    },
    {
      id: 'w2-3', title: 'Math class', short: 'sqrt, pow, abs, max, min, round, ceil, floor, PI, random',
      prompt: '<p>Write a program that uses the Math class: distance between points (1, 2) and (4, 6); area of a circle of radius 2.5 rounded to 2 decimals; <code>abs</code>, <code>max</code>, <code>min</code>; the difference between <code>round</code>, <code>ceil</code> and <code>floor</code> for 7.5 and −7.5; and a random dice roll between 1 and 6 (print only whether it is in range, since the value changes every run).</p>',
      idea: '<p>All Math methods are <b>static</b>: <code>Math.sqrt(x)</code>, no object. <code>Math.PI</code> is a constant, not a method. <code>Math.random()</code> gives 0.0 ≤ r &lt; 1.0, so <code>(int)(Math.random() * 6) + 1</code> gives 1–6. round returns a long; ceil and floor return doubles.</p>',
      code: code`
public class Main {
    public static void main(String[] args) {
        double d = Math.sqrt(Math.pow(4 - 1, 2) + Math.pow(6 - 2, 2));
        System.out.println("Distance: " + d);

        double area = Math.PI * Math.pow(2.5, 2);
        System.out.println("Area: " + area);
        System.out.println("Area rounded: " + Math.round(area * 100) / 100.0);

        System.out.println("abs(-12) = " + Math.abs(-12));
        System.out.println("max(3, 8) = " + Math.max(3, 8) + ", min(3, 8) = " + Math.min(3, 8));

        System.out.println("round(7.5) = " + Math.round(7.5) + ", ceil(7.5) = " + Math.ceil(7.5) + ", floor(7.5) = " + Math.floor(7.5));
        System.out.println("round(-7.5) = " + Math.round(-7.5) + ", ceil(-7.5) = " + Math.ceil(-7.5) + ", floor(-7.5) = " + Math.floor(-7.5));

        int dice = (int) (Math.random() * 6) + 1;
        System.out.println("Dice in 1..6: " + (dice >= 1 && dice <= 6));
    }
}`,
      explain: '<p>A 3-4-5 triangle → distance 5.0. <code>Math.round(-7.5)</code> is <b>−7</b> (it rounds half up, towards positive infinity). ceil(−7.5) = −7.0, floor(−7.5) = −8.0.</p>'
    },
    {
      id: 'w2-4', title: '2D array + Scanner: matrix row/column sums, diagonal, transpose', short: 'Read a 3×3 matrix',
      prompt: '<p>Read a 3×3 integer matrix with Scanner. Print it, the sum of each row, the sum of each column, the sum of the main diagonal, and the transpose.</p>',
      idea: '<p><code>m.length</code> = number of rows, <code>m[i].length</code> = columns in row i. For column sums, loop over columns on the outside. The transpose swaps indices: <code>t[j][i] = m[i][j]</code>.</p>',
      stdin: '1 2 3\n4 5 6\n7 8 9',
      code: code`
import java.util.Scanner;

public class Main {
    static void print(int[][] m) {
        for (int[] row : m) {
            for (int x : row) System.out.print(x + " ");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[][] m = new int[3][3];
        System.out.println("Enter a 3x3 matrix:");
        for (int i = 0; i < m.length; i++)
            for (int j = 0; j < m[i].length; j++)
                m[i][j] = sc.nextInt();

        print(m);
        for (int i = 0; i < m.length; i++) {
            int s = 0;
            for (int j = 0; j < m[i].length; j++) s += m[i][j];
            System.out.println("Row " + i + " sum: " + s);
        }
        for (int j = 0; j < m[0].length; j++) {
            int s = 0;
            for (int i = 0; i < m.length; i++) s += m[i][j];
            System.out.println("Column " + j + " sum: " + s);
        }
        int diag = 0;
        for (int i = 0; i < m.length; i++) diag += m[i][i];
        System.out.println("Diagonal sum: " + diag);

        int[][] t = new int[3][3];
        for (int i = 0; i < 3; i++)
            for (int j = 0; j < 3; j++)
                t[j][i] = m[i][j];
        System.out.println("Transpose:");
        print(t);
    }
}`,
      explain: '<p>Row sums 6, 15, 24; column sums 12, 15, 18; diagonal 1 + 5 + 9 = 15.</p>'
    },
    {
      id: 'w2-5', title: 'Jagged array: Pascal’s triangle', short: 'Rows of different lengths',
      prompt: '<p>Create a jagged array with 5 rows where row i has i + 1 elements, fill it as <b>Pascal’s triangle</b> (each value = the two values above it added, edges are 1), print it, and print the length of every row.</p>',
      idea: '<p><code>new int[5][]</code> creates only the row array (all rows null). Then <code>p[i] = new int[i + 1]</code> creates each row. Use <code>p[i].length</code> in the inner loop.</p>',
      code: code`
public class Main {
    public static void main(String[] args) {
        int[][] p = new int[5][];             // rows not created yet
        for (int i = 0; i < p.length; i++) {
            p[i] = new int[i + 1];
            p[i][0] = 1;
            p[i][i] = 1;
            for (int j = 1; j < i; j++)
                p[i][j] = p[i - 1][j - 1] + p[i - 1][j];
        }
        for (int[] row : p) {
            for (int x : row) System.out.print(x + " ");
            System.out.println();
        }
        for (int i = 0; i < p.length; i++)
            System.out.println("Row " + i + " has " + p[i].length + " elements");
    }
}`,
      explain: '<p>The last row is 1 4 6 4 1. Using <code>p.length</code> in the inner loop instead of <code>p[i].length</code> would go past the end of the shorter rows (ArrayIndexOutOfBoundsException).</p>'
    }
  ]);

  // ====================================================================== CLASS 3
  add('lm-t3', [
    {
      id: 'w3-1', title: 'Array of objects + Scanner + static method (topper)', short: 'Read 3 students, find the topper and class average',
      prompt: '<p>Class <b>Student</b>: name, id, <code>double[] marks</code>; <code>average()</code>; <code>display()</code>. In main read 3 students with Scanner (id, name, then 3 marks), store them in a <code>Student[]</code>, display all, and use a <b>static</b> method <code>Student topper(Student[] list)</code> to find and print the best student. Also print the class average.</p>',
      idea: '<p><code>new Student[3]</code> creates 3 <b>null</b> slots, not 3 students: each needs its own <code>new Student(...)</code>. Create a <b>new</b> marks array for every student (reusing one array would make all students share the same marks).</p>',
      stdin: '101 Ayan 78 85 90\n102 Bristy 92 88 95\n103 Chayan 70 65 80',
      code: code`
import java.util.Scanner;

class Student {
    int id;
    String name;
    double[] marks;

    Student(int id, String name, double[] marks) {
        this.id = id;
        this.name = name;
        this.marks = marks;
    }

    double average() {
        double sum = 0;
        for (double m : marks) sum += m;
        return sum / marks.length;
    }

    void display() {
        System.out.printf("%d %s average %.2f%n", id, name, average());
    }

    static Student topper(Student[] list) {
        Student best = list[0];
        for (Student s : list)
            if (s.average() > best.average()) best = s;
        return best;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Student[] list = new Student[3];
        for (int i = 0; i < list.length; i++) {
            int id = sc.nextInt();
            String name = sc.next();
            double[] marks = new double[3];          // a NEW array for every student
            for (int j = 0; j < 3; j++) marks[j] = sc.nextDouble();
            list[i] = new Student(id, name, marks);
        }

        for (Student s : list) s.display();
        Student t = Student.topper(list);
        System.out.println("Topper: " + t.name + " (" + t.id + ")");

        double total = 0;
        for (Student s : list) total += s.average();
        System.out.printf("Class average: %.2f%n", total / list.length);
    }
}`,
      explain: '<p>Bristy has the highest average (91.67). The static method receives the array and returns a <b>reference</b> to the best Student object (no copy is made).</p>'
    },
    {
      id: 'w3-2', title: 'Objects inside objects: Point and Circle', short: 'Circle has a Point centre; contains(), overlaps()',
      prompt: '<p>Class <b>Point</b> (x, y) with <code>distance(Point other)</code>. Class <b>Circle</b> with a <code>Point center</code> and a radius; methods <code>area()</code>, <code>contains(Point p)</code> (point inside or on the circle) and <code>overlaps(Circle other)</code>. In main test with a few points and circles. Then move one circle’s centre and show the effect.</p>',
      idea: '<p>A Circle stores a <b>reference</b> to a Point. Two circles overlap when the distance between their centres ≤ the sum of the radii. If two circles share the same Point object, moving it moves both.</p>',
      code: code`
class Point {
    double x, y;
    Point(double x, double y) { this.x = x; this.y = y; }
    double distance(Point o) {
        return Math.sqrt((x - o.x) * (x - o.x) + (y - o.y) * (y - o.y));
    }
    String show() { return "(" + x + ", " + y + ")"; }
}

class Circle {
    Point center;
    double radius;
    Circle(Point center, double radius) { this.center = center; this.radius = radius; }
    double area() { return Math.PI * radius * radius; }
    boolean contains(Point p) { return center.distance(p) <= radius; }
    boolean overlaps(Circle o) { return center.distance(o.center) <= radius + o.radius; }
}

public class Main {
    public static void main(String[] args) {
        Point origin = new Point(0, 0);
        Circle c1 = new Circle(origin, 5);
        Circle c2 = new Circle(new Point(8, 0), 2);
        System.out.printf("c1 area: %.2f%n", c1.area());
        System.out.println("c1 contains (3, 4)? " + c1.contains(new Point(3, 4)));
        System.out.println("c1 contains (4, 4)? " + c1.contains(new Point(4, 4)));
        System.out.println("c1 overlaps c2? " + c1.overlaps(c2));

        Circle c3 = new Circle(origin, 1);    // shares the SAME Point object as c1
        origin.x = 6;                         // moves c1 and c3
        System.out.println("c1 center " + c1.center.show() + ", c3 center " + c3.center.show());
        System.out.println("c1 overlaps c2 now? " + c1.overlaps(c2));
    }
}`,
      explain: '<p>(3, 4) is exactly 5 away → on the circle → true. After moving the shared origin to (6, 0), both c1 and c3 report the new centre.</p>'
    },
    {
      id: 'w3-3', title: 'Passing and returning objects, copy constructor', short: 'Rectangle: scaled() returns a new object, swap fails',
      prompt: '<p>Class <b>Rectangle</b> (width, height): a normal constructor, a <b>copy constructor</b> <code>Rectangle(Rectangle other)</code>, <code>area()</code>, <code>Rectangle scaled(double f)</code> that returns a <b>new</b> rectangle, and <code>boolean isBigger(Rectangle other)</code>. In main show that the copy is independent, use scaled(), and show that a static <code>swap(Rectangle a, Rectangle b)</code> that swaps the parameters does <b>not</b> swap the caller’s variables, but <code>grow(Rectangle r)</code> that changes a field <b>does</b> change the object.</p>',
      idea: '<p>Java passes <b>copies of references</b>. Reassigning a parameter changes only the local copy; changing a field through the parameter changes the shared object.</p>',
      code: code`
class Rectangle {
    double width, height;
    Rectangle(double width, double height) { this.width = width; this.height = height; }
    Rectangle(Rectangle other) { this(other.width, other.height); }   // copy constructor
    double area() { return width * height; }
    Rectangle scaled(double f) { return new Rectangle(width * f, height * f); }
    boolean isBigger(Rectangle other) { return area() > other.area(); }
    String show() { return width + "x" + height; }
}

public class Main {
    static void swap(Rectangle a, Rectangle b) {   // swaps only the local copies
        Rectangle t = a; a = b; b = t;
    }
    static void grow(Rectangle r) {                // changes the real object
        r.width += 1;
    }

    public static void main(String[] args) {
        Rectangle r1 = new Rectangle(2, 3);
        Rectangle r2 = new Rectangle(r1);          // independent copy
        r2.height = 10;
        System.out.println("r1 " + r1.show() + ", r2 " + r2.show());

        Rectangle big = r1.scaled(3);
        System.out.println("scaled " + big.show() + ", area " + big.area());
        System.out.println("big bigger than r2? " + big.isBigger(r2));

        swap(r1, r2);
        System.out.println("after swap: r1 " + r1.show() + ", r2 " + r2.show());
        grow(r1);
        System.out.println("after grow: r1 " + r1.show());
    }
}`,
      explain: '<p>r2 is a copy, so changing r2.height leaves r1 as 2.0x3.0. swap() has no effect on main’s variables. grow() changes r1’s width to 3.0 because both references point to the same object.</p>'
    },
    {
      id: 'w3-4', title: 'A class that holds an array of objects', short: 'Playlist of Song[]: add, total, longest, search',
      prompt: '<p>Class <b>Song</b> (title, artist, seconds). Class <b>Playlist</b> with a name, <code>Song[] songs = new Song[4]</code> and <code>int count</code>. Methods: <code>addSong(Song s)</code> (print "Playlist full" when full), <code>totalDuration()</code> (as m:ss), <code>longest()</code>, <code>findByArtist(String artist)</code> and <code>show()</code>. In main add 5 songs (the 5th must fail) and call everything.</p>',
      idea: '<p>Loop to <code>count</code>, not <code>songs.length</code> (the unused slots are null). Compare Strings with <code>.equals()</code>. <code>String.format("%d:%02d", m, s)</code> pads the seconds.</p>',
      code: code`
class Song {
    String title, artist;
    int seconds;
    Song(String title, String artist, int seconds) {
        this.title = title; this.artist = artist; this.seconds = seconds;
    }
}

class Playlist {
    String name;
    Song[] songs = new Song[4];
    int count = 0;

    Playlist(String name) { this.name = name; }

    void addSong(Song s) {
        if (count < songs.length) songs[count++] = s;
        else System.out.println("Playlist full, cannot add " + s.title);
    }
    String totalDuration() {
        int total = 0;
        for (int i = 0; i < count; i++) total += songs[i].seconds;
        return String.format("%d:%02d", total / 60, total % 60);
    }
    Song longest() {
        Song best = songs[0];
        for (int i = 1; i < count; i++)
            if (songs[i].seconds > best.seconds) best = songs[i];
        return best;
    }
    void findByArtist(String artist) {
        System.out.print("Songs by " + artist + ":");
        for (int i = 0; i < count; i++)
            if (songs[i].artist.equals(artist)) System.out.print(" " + songs[i].title);
        System.out.println();
    }
    void show() {
        System.out.println(name + " (" + count + " songs, " + totalDuration() + ")");
        for (int i = 0; i < count; i++)
            System.out.println("  " + (i + 1) + ". " + songs[i].title + " - " + songs[i].artist);
    }
}

public class Main {
    public static void main(String[] args) {
        Playlist p = new Playlist("Study Mix");
        p.addSong(new Song("Tumi Robe Nirobe", "Rabindranath", 245));
        p.addSong(new Song("Ekla Cholo Re", "Rabindranath", 198));
        p.addSong(new Song("Bhalobashi", "Shironamhin", 312));
        p.addSong(new Song("Hasimukh", "Shironamhin", 260));
        p.addSong(new Song("Extra", "Someone", 100));
        p.show();
        System.out.println("Longest: " + p.longest().title);
        p.findByArtist("Shironamhin");
    }
}`,
      explain: '<p>Total = 1015 seconds = 16:55. <code>songs[count++] = s</code> stores at index count, then increments it.</p>'
    }
  ]);

  // ====================================================================== CLASS 4
  add('lm-t4', [
    {
      id: 'w4-1', title: 'Encapsulation: private fields, validated setters, private helper', short: 'BankAccount with read-only account number',
      prompt: '<p>Class <b>BankAccount</b>: private accountNo (read-only: getter, no setter), private holder, private balance. Constructor (accountNo, holder, opening balance) that uses validation. <code>deposit</code> and <code>withdraw</code> use a <b>private</b> helper <code>isValid(double amount)</code>; withdraw also refuses overdrafts. <code>setHolder</code> refuses an empty name. In main show valid and invalid operations and print the balance after each.</p>',
      idea: '<p>Encapsulation = <b>controlled</b> access: the class decides what may change and how. Outside code can’t write <code>acc.balance = -500</code> (compile error: balance has private access).</p>',
      code: code`
class BankAccount {
    private final String accountNo;
    private String holder;
    private double balance;

    public BankAccount(String accountNo, String holder, double opening) {
        this.accountNo = accountNo;
        setHolder(holder);
        if (isValid(opening)) balance = opening;
    }

    public String getAccountNo() { return accountNo; }      // read-only: no setter
    public String getHolder() { return holder; }
    public double getBalance() { return balance; }

    public void setHolder(String holder) {
        if (holder != null && !holder.isEmpty()) this.holder = holder;
        else System.out.println("Holder name cannot be empty");
    }

    public void deposit(double amount) {
        if (isValid(amount)) balance += amount;
        else System.out.println("Invalid deposit: " + amount);
    }

    public void withdraw(double amount) {
        if (!isValid(amount)) System.out.println("Invalid withdrawal: " + amount);
        else if (amount > balance) System.out.println("Insufficient balance for " + amount);
        else balance -= amount;
    }

    private boolean isValid(double amount) {                // private helper
        return amount > 0;
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount acc = new BankAccount("UIU-1001", "Rafi", 5000);
        acc.deposit(1500);
        acc.deposit(-200);
        acc.withdraw(10000);
        acc.withdraw(2500);
        acc.setHolder("");
        System.out.println(acc.getAccountNo() + " " + acc.getHolder() + ": " + acc.getBalance());
        // acc.balance = 1000000;   // ERROR: balance has private access in BankAccount
        // acc.isValid(5);          // ERROR: isValid(double) has private access
    }
}`,
      explain: '<p>5000 + 1500 − 2500 = 4000.0. The invalid deposit, the overdraft and the empty name are rejected with messages and change nothing.</p>'
    },
    {
      id: 'w4-2', title: 'Encapsulation: constructor uses setters', short: 'Student with validated name and marks, grade()',
      prompt: '<p>Class <b>Student</b> with private name and private marks (0–100). Setters validate (name not empty, marks in range). The constructor calls the setters, so invalid values can’t come in through <code>new</code> either. <code>getGrade()</code> returns A (≥80), B (≥65), C (≥50) or F. In main create a valid and an invalid student and change marks with valid/invalid values.</p>',
      idea: '<p>If the constructor did <code>this.marks = marks</code> directly, <code>new Student("X", 150)</code> would bypass the validation.</p>',
      code: code`
class Student {
    private String name = "Unknown";
    private int marks;

    public Student(String name, int marks) {
        setName(name);
        setMarks(marks);
    }

    public String getName() { return name; }
    public int getMarks() { return marks; }

    public void setName(String name) {
        if (name != null && !name.isEmpty()) this.name = name;
        else System.out.println("Invalid name, keeping " + this.name);
    }

    public void setMarks(int marks) {
        if (marks >= 0 && marks <= 100) this.marks = marks;
        else System.out.println("Invalid marks " + marks + " for " + name);
    }

    public char getGrade() {
        if (marks >= 80) return 'A';
        if (marks >= 65) return 'B';
        if (marks >= 50) return 'C';
        return 'F';
    }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student("Mitu", 86);
        Student s2 = new Student("", 150);
        System.out.println(s1.getName() + " " + s1.getMarks() + " " + s1.getGrade());
        System.out.println(s2.getName() + " " + s2.getMarks() + " " + s2.getGrade());
        s2.setMarks(72);
        s2.setName("Nabil");
        s1.setMarks(-5);
        System.out.println(s1.getName() + " " + s1.getMarks() + " " + s1.getGrade());
        System.out.println(s2.getName() + " " + s2.getMarks() + " " + s2.getGrade());
    }
}`,
      explain: '<p>s2 starts as "Unknown" with marks 0 (grade F). After valid updates it becomes Nabil 72 B. s1’s invalid update is ignored.</p>'
    },
    {
      id: 'w4-3', title: 'Inheritance: extends, super(...), constructor order, multilevel', short: 'Vehicle → Car → ElectricCar',
      prompt: '<p>Class <b>Vehicle</b> (brand, year) with a constructor that prints a message and <code>info()</code>. <b>Car extends Vehicle</b> adds seats; its constructor calls <code>super(brand, year)</code> and prints. <b>ElectricCar extends Car</b> adds batteryKwh. Each class has its own method (honk, charge). In main create an ElectricCar, call inherited and own methods, and observe the constructor order. Show which calls are not allowed on a Vehicle object.</p>',
      idea: '<p>Constructors run <b>top-down</b>: Vehicle’s body finishes first, then Car’s, then ElectricCar’s, because each child constructor starts with <code>super(...)</code>. A child has everything its parents have; a parent doesn’t have the child’s additions.</p>',
      code: code`
class Vehicle {
    String brand;
    int year;
    Vehicle(String brand, int year) {
        this.brand = brand;
        this.year = year;
        System.out.println("Vehicle constructor");
    }
    void info() { System.out.println(brand + " (" + year + ")"); }
}

class Car extends Vehicle {
    int seats;
    Car(String brand, int year, int seats) {
        super(brand, year);                 // must be the first line
        this.seats = seats;
        System.out.println("Car constructor");
    }
    void honk() { System.out.println(brand + " goes beep beep"); }
}

class ElectricCar extends Car {
    int batteryKwh;
    ElectricCar(String brand, int year, int seats, int batteryKwh) {
        super(brand, year, seats);
        this.batteryKwh = batteryKwh;
        System.out.println("ElectricCar constructor");
    }
    void charge() { System.out.println("Charging " + batteryKwh + " kWh battery"); }
}

public class Main {
    public static void main(String[] args) {
        ElectricCar e = new ElectricCar("Tesla", 2024, 5, 75);
        e.info();            // from Vehicle
        e.honk();            // from Car
        e.charge();          // its own
        System.out.println("Seats: " + e.seats);

        Vehicle v = new Vehicle("Bajaj", 2019);
        v.info();
        // v.honk();         // ERROR: cannot find symbol (Vehicle has no honk)
    }
}`,
      explain: '<p>Creating the ElectricCar prints Vehicle constructor, Car constructor, ElectricCar constructor, in that order. Removing <code>super(brand, year)</code> from Car would not compile: Vehicle has no no-arg constructor.</p>'
    },
    {
      id: 'w4-4', title: 'Inheritance with private parent fields', short: 'Employee (private) → Manager uses getters',
      prompt: '<p>Class <b>Employee</b>: private name, private salary (≥ 0), constructor, getters/setters, <code>getDetails()</code>. <b>Manager extends Employee</b>: private bonus; constructor using super; <code>totalPay()</code> = salary + bonus; its own <code>getDetails()</code> that reuses the parent’s with <code>super.getDetails()</code>. In main show a raise via the setter (one invalid).</p>',
      idea: '<p>A Manager object <b>contains</b> name and salary, but Manager’s code can’t write <code>salary</code> (private in Employee). Use <code>getSalary()</code>.</p>',
      code: code`
class Employee {
    private String name;
    private double salary;

    Employee(String name, double salary) {
        this.name = name;
        setSalary(salary);
    }
    public String getName() { return name; }
    public double getSalary() { return salary; }
    public void setSalary(double salary) {
        if (salary >= 0) this.salary = salary;
        else System.out.println("Invalid salary " + salary);
    }
    public String getDetails() { return name + ", salary " + salary; }
}

class Manager extends Employee {
    private double bonus;

    Manager(String name, double salary, double bonus) {
        super(name, salary);
        this.bonus = bonus;
    }
    double totalPay() {
        return getSalary() + bonus;          // 'salary' is private in Employee
    }
    public String getDetails() {
        return "Manager " + super.getDetails() + ", bonus " + bonus + ", total " + totalPay();
    }
}

public class Main {
    public static void main(String[] args) {
        Employee e = new Employee("Karim", 40000);
        Manager m = new Manager("Nadia", 70000, 15000);
        System.out.println(e.getDetails());
        System.out.println(m.getDetails());
        m.setSalary(-1);
        m.setSalary(80000);                  // inherited setter
        System.out.println(m.getDetails());
    }
}`,
      explain: '<p><code>super.getDetails()</code> returns the parent’s text, and Manager adds to it. setSalary is inherited, so the validation applies to managers too.</p>'
    }
  ]);

  // ====================================================================== CLASS 6
  add('lm-t6', [
    {
      id: 'w6-1', title: 'Method overloading (and constructor overloading)', short: 'AreaCalculator: area(int), area(int,int), area(double)…',
      prompt: '<p>Class <b>Calculator</b> with overloaded methods: <code>area(int side)</code> (square), <code>area(int l, int w)</code> (rectangle), <code>area(double r)</code> (circle), <code>area(double a, double b, double c)</code> (triangle, Heron’s formula); and overloaded <code>sum</code>: (int, int), (double, double), (int, int, int). Also two constructors: <code>Calculator()</code> and <code>Calculator(String owner)</code>. In main call every version, including <code>sum(5, 2.5)</code> and <code>sum(\'A\', 1)</code> (widening).</p>',
      idea: '<p>Overloading = same name, <b>different parameter list</b>; the compiler chooses by the arguments. If there is no exact match, Java widens (int → long → double): <code>sum(5, 2.5)</code> calls sum(double, double). A different return type alone is <b>not</b> an overload.</p>',
      code: code`
class Calculator {
    String owner;

    Calculator() { this("Anonymous"); }               // constructor overloading
    Calculator(String owner) { this.owner = owner; }

    int area(int side) { return side * side; }
    int area(int l, int w) { return l * w; }
    double area(double r) { return Math.PI * r * r; }
    double area(double a, double b, double c) {
        double s = (a + b + c) / 2;
        return Math.sqrt(s * (s - a) * (s - b) * (s - c));
    }

    int sum(int a, int b) { System.out.print("[int,int] "); return a + b; }
    double sum(double a, double b) { System.out.print("[double,double] "); return a + b; }
    int sum(int a, int b, int c) { System.out.print("[int,int,int] "); return a + b + c; }
    // double sum(int a, int b) { ... }   // ERROR: already defined (return type alone is not enough)
}

public class Main {
    public static void main(String[] args) {
        Calculator c = new Calculator();
        Calculator mine = new Calculator("Fardin");
        System.out.println(c.owner + ", " + mine.owner);

        System.out.println("Square: " + c.area(4));
        System.out.println("Rectangle: " + c.area(4, 6));
        System.out.printf("Circle: %.2f%n", c.area(2.0));
        System.out.println("Triangle: " + c.area(3.0, 4.0, 5.0));

        System.out.println(c.sum(2, 3));
        System.out.println(c.sum(2.5, 3.5));
        System.out.println(c.sum(1, 2, 3));
        System.out.println(c.sum(5, 2.5));        // 5 widens to 5.0
        System.out.println(c.sum('A', 1));        // char widens to int (65)
    }
}`,
      explain: '<p><code>area(2.0)</code> picks the double version (circle). <code>area(2)</code> would pick the int square version. <code>sum(\'A\', 1)</code> → \'A\' is 65 → <code>[int,int] 66</code>.</p>'
    },
    {
      id: 'w6-2', title: 'Method overriding + super.method()', short: 'Notification → Email / SMS: send() overridden, print() extended',
      prompt: '<p>Class <b>Notification</b> (to, message) with <code>send()</code> ("Sending notification…") and <code>print()</code> (prints to and message). <b>EmailNotification</b> adds subject, overrides <code>send()</code> and overrides <code>print()</code> by calling <code>super.print()</code> first, then printing the subject. <b>SMSNotification</b> overrides only <code>send()</code>. In main call send() and print() on all three types.</p>',
      idea: '<p>Overriding = same signature in the child; the child’s version replaces the parent’s for child objects. <code>super.print()</code> runs the parent’s version from inside the override, so you extend it instead of rewriting it. A class that doesn’t override (SMS for print) uses the parent’s method.</p>',
      code: code`
class Notification {
    String to, message;
    Notification(String to, String message) { this.to = to; this.message = message; }
    void send() { System.out.println("Sending notification to " + to); }
    void print() {
        System.out.println("To: " + to);
        System.out.println("Message: " + message);
    }
}

class EmailNotification extends Notification {
    String subject;
    EmailNotification(String to, String subject, String message) {
        super(to, message);
        this.subject = subject;
    }
    @Override
    void send() { System.out.println("Emailing " + to + " via SMTP"); }
    @Override
    void print() {
        super.print();                          // parent part first
        System.out.println("Subject: " + subject);
    }
}

class SMSNotification extends Notification {
    SMSNotification(String to, String message) { super(to, message); }
    @Override
    void send() { System.out.println("Texting " + to + " (" + message.length() + " chars)"); }
}

public class Main {
    public static void main(String[] args) {
        Notification n = new Notification("all@uiu.ac.bd", "Lab mid on Sunday");
        EmailNotification e = new EmailNotification("rafi@uiu.ac.bd", "Lab Mid", "Room 504, 8:30");
        SMSNotification s = new SMSNotification("01711-000000", "Bring your ID card");
        n.send(); n.print();
        System.out.println("---");
        e.send(); e.print();
        System.out.println("---");
        s.send(); s.print();
    }
}`,
      explain: '<p>e.print() prints To and Message (from <code>super.print()</code>) and then Subject. s.print() uses Notification’s print() because SMS didn’t override it.</p>'
    },
    {
      id: 'w6-3', title: 'Subclass polymorphism + typecasting + instanceof', short: 'Parent reference, child object (Class 6 Code3 pattern)',
      prompt: '<p><b>Student</b> has <code>read()</code> and <code>eat()</code>. <b>SPLStudent</b> overrides <code>read()</code> and adds <code>code()</code>. <b>ThesisStudent</b> overrides <code>read()</code> and adds <code>research()</code>. In main: (1) parent reference → parent object; (2) child reference → child object; (3) <b>parent reference → child object</b>: call eat() and read() and explain which runs; (4) call the child-only method with a cast; (5) loop over a <code>Student[]</code> holding all three types and use <code>instanceof</code> to call each child-only method safely.</p>',
      idea: '<p>The <b>reference type</b> decides which methods you may call (checked at compile time). The <b>object type</b> decides which overridden version runs (at run time). A child-only method needs a cast: <code>((SPLStudent) s3).code()</code>. Casting to the wrong type throws ClassCastException, so check with <code>instanceof</code> first.</p>',
      code: code`
class Student {
    void read() { System.out.println("Student reads study material"); }
    void eat() { System.out.println("Student eats food"); }
}

class SPLStudent extends Student {
    @Override
    void read() { System.out.println("SPL student reads C Programming"); }
    void code() { System.out.println("Coding in Codeblocks"); }
}

class ThesisStudent extends Student {
    @Override
    void read() { System.out.println("Thesis student reads research papers"); }
    void research() { System.out.println("Running experiments"); }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();          // parent ref, parent object
        s1.read();

        SPLStudent s2 = new SPLStudent();    // child ref, child object
        s2.eat();                            // inherited
        s2.read();                           // overridden
        s2.code();                           // child only

        Student s3 = new SPLStudent();       // parent ref, child object
        s3.eat();
        s3.read();                           // the OBJECT decides: SPL version
        // s3.code();                        // ERROR: cannot find symbol (Student has no code())
        ((SPLStudent) s3).code();            // typecasting

        System.out.println("--- Student[] ---");
        Student[] all = { new Student(), new SPLStudent(), new ThesisStudent() };
        for (Student s : all) {
            s.read();
            if (s instanceof SPLStudent) ((SPLStudent) s).code();
            else if (s instanceof ThesisStudent) ((ThesisStudent) s).research();
        }
        System.out.println(all[1] instanceof Student);   // a child IS-A parent
        System.out.println(all[0] instanceof SPLStudent);
    }
}`,
      explain: '<p><code>s3.read()</code> prints the SPL version although s3 is a Student reference. <code>all[1] instanceof Student</code> is true (an SPLStudent IS-A Student); <code>all[0] instanceof SPLStudent</code> is false. Writing <code>((ThesisStudent) all[1]).research()</code> would compile but crash with ClassCastException.</p>'
    },
    {
      id: 'w6-4', title: 'Static factory method returning a parent type', short: 'PizzaShop.make(order) → Margherita / Pepperoni (Class 6 Code4 pattern)',
      prompt: '<p>Class <b>Pizza</b> with <code>bake()</code> and <code>price()</code>. Subclasses <b>Margherita</b>, <b>Pepperoni</b> and <b>Veggie</b> override both. Class <b>PizzaShop</b> has a <code>static Pizza make(String order)</code> that returns the right subclass object, or <code>null</code> for an unknown order. In main, order several pizzas (one unknown), bake each, add up the bill, and handle the null.</p>',
      idea: '<p>The return type is the <b>parent</b> (Pizza), so one method can return any child object. Compare Strings with <code>.equals()</code>: the instructor’s Code4 uses <code>==</code>, which only works because both sides are string literals. With input from Scanner, <code>==</code> would fail and return null. Check for null before calling a method, or you get a NullPointerException.</p>',
      code: code`
class Pizza {
    void bake() { System.out.println("Baking a plain pizza"); }
    double price() { return 300; }
}
class Margherita extends Pizza {
    @Override void bake() { System.out.println("Baking Margherita: tomato + mozzarella"); }
    @Override double price() { return 450; }
}
class Pepperoni extends Pizza {
    @Override void bake() { System.out.println("Baking Pepperoni: extra spicy"); }
    @Override double price() { return 650; }
}
class Veggie extends Pizza {
    @Override void bake() { System.out.println("Baking Veggie: capsicum, onion, olives"); }
    @Override double price() { return 520; }
}

class PizzaShop {
    static Pizza make(String order) {          // return type is the PARENT
        if (order.equals("Margherita")) return new Margherita();
        if (order.equals("Pepperoni")) return new Pepperoni();
        if (order.equals("Veggie")) return new Veggie();
        return null;
    }
}

public class Main {
    public static void main(String[] args) {
        String[] orders = {"Pepperoni", "Veggie", "Hawaiian", "Margherita"};
        double bill = 0;
        for (String o : orders) {
            Pizza p = PizzaShop.make(o);
            if (p == null) {
                System.out.println("Sorry, no " + o + " today");
                continue;
            }
            p.bake();
            bill += p.price();
        }
        System.out.println("Total bill: " + bill);

        String typed = new String("Veggie");            // like text from Scanner
        System.out.println("typed == \"Veggie\": " + (typed == "Veggie"));
        System.out.println("typed.equals(\"Veggie\"): " + typed.equals("Veggie"));
    }
}`,
      explain: '<p>Bill = 650 + 520 + 450 = 1620.0. "Hawaiian" returns null and is skipped. The last two lines show why <code>==</code> is a trap: same text, different objects → <b>false</b>; <code>.equals()</code> compares the text → true.</p>'
    },
    {
      id: 'w6-5', title: 'Overloading + overriding together', short: 'Zoo: feed() overloaded, sound() overridden, Animal[] counts',
      prompt: '<p>Class <b>Animal</b> (name) with <code>sound()</code> and overloaded <code>feed()</code>, <code>feed(String food)</code>, <code>feed(String food, int grams)</code>. <b>Lion</b>, <b>Elephant</b> and <b>Parrot</b> override <code>sound()</code>; Parrot also adds <code>talk(String words)</code>. A static method <code>countLions(Animal[] zoo)</code> in Main. In main: an <code>Animal[]</code> with 5 animals; print each sound, feed them with different overloads, count the lions and make the parrot talk.</p>',
      idea: '<p>Overloads are inherited, so every subclass can call all three <code>feed</code> versions. Overriding changes <code>sound()</code> per object; overloading picks <code>feed</code> by the arguments.</p>',
      code: code`
class Animal {
    String name;
    Animal(String name) { this.name = name; }
    void sound() { System.out.println(name + " makes a sound"); }
    void feed() { System.out.println(name + " eats its usual food"); }
    void feed(String food) { System.out.println(name + " eats " + food); }
    void feed(String food, int grams) { System.out.println(name + " eats " + grams + " g of " + food); }
}
class Lion extends Animal {
    Lion(String n) { super(n); }
    @Override void sound() { System.out.println(name + " roars"); }
}
class Elephant extends Animal {
    Elephant(String n) { super(n); }
    @Override void sound() { System.out.println(name + " trumpets"); }
}
class Parrot extends Animal {
    Parrot(String n) { super(n); }
    @Override void sound() { System.out.println(name + " squawks"); }
    void talk(String words) { System.out.println(name + " says \"" + words + "\""); }
}

public class Main {
    static int countLions(Animal[] zoo) {
        int c = 0;
        for (Animal a : zoo) if (a instanceof Lion) c++;
        return c;
    }

    public static void main(String[] args) {
        Animal[] zoo = { new Lion("Simba"), new Elephant("Dumbo"), new Parrot("Mithu"), new Lion("Nala"), new Animal("Mystery") };
        for (Animal a : zoo) a.sound();

        zoo[0].feed("meat", 5000);
        zoo[1].feed("bananas");
        zoo[2].feed();

        System.out.println("Lions: " + countLions(zoo));
        for (Animal a : zoo)
            if (a instanceof Parrot) ((Parrot) a).talk("Lab mid e A+!");
    }
}`,
      explain: '<p>"Mystery" is a plain Animal, so it uses the parent’s sound(). The overloaded feed() calls work on any subclass because they are inherited.</p>'
    }
  ]);

  // ====================================================================== CLASS 6 CODE + DRILLS + MOCK 2
  add('lm-class', [
    {
      id: 'lm-c5', title: 'Class 6 Code1: method overloading', short: 'eat(), eat(String), eat(int)',
      prompt: '<p>Instructor’s Class 6 code: three <code>eat</code> methods with different parameter lists in one class.</p>',
      idea: '<p>Java picks the version that matches the argument: no argument, a String, or an int.</p>',
      code: code`
class Animal {
    void eat() {
        System.out.println("Animal eats food");
    }
    // Method Overloading
    void eat(String food) {
        System.out.println("Animal eats " + food);
    }
    // Method Overloading
    void eat(int amount) {
        System.out.println("Animal eats " + amount + " grams of food");
    }
}

public class Code1 {
    public static void main(String[] args) {
        Animal a1 = new Animal();
        a1.eat();
        a1.eat("Singara");
        a1.eat(100);
    }
}`,
      explain: '<p>All three methods are named eat; the parameter list (none / String / int) is what makes them different.</p>'
    },
    {
      id: 'lm-c6', title: 'Class 6 Code2: overloading + overriding + super.Print()', short: 'DomesticAnimal → Cat, Dog',
      prompt: '<p>Instructor’s Class 6 code. DomesticAnimal has an overloaded <code>makeSound</code>; Cat and Dog override <code>makeSound()</code>; Cat overrides <code>Print()</code> and calls <code>super.Print()</code>.</p>',
      idea: '<p><code>d1.makeSound("Woooofffff")</code>: Dog overrides only the no-argument version, so the String version is the inherited parent method.</p>',
      code: code`
class DomesticAnimal {
    String name;
    void makeSound() {
        System.out.println("Animal makes sound");
    }
    // Method Overloading
    void makeSound(String sound) {
        System.out.println("Animal makes " + sound);
    }
    void Print() {
        System.out.println("Name: " + name);
    }
}

class Cat extends DomesticAnimal {
    String breed;
    // Method Overriding
    void makeSound() {
        System.out.println("Cat makes sound meowwwwww");
    }
    void Print() {
        super.Print(); // calls the parent function
        System.out.println("Breed: " + breed);
    }
}

class Dog extends DomesticAnimal {
    void makeSound() {
        System.out.println("Dog makes barking sound");
    }
}

public class Code2 {
    public static void main(String[] args) {
        DomesticAnimal a1 = new DomesticAnimal();
        a1.makeSound();

        Dog d1 = new Dog();
        d1.makeSound();
        d1.makeSound("Woooofffff");

        Cat c1 = new Cat();
        c1.makeSound();
        c1.makeSound("Purrrrrrr");
        c1.name = "Tom";
        c1.breed = "Persian";
        c1.Print();
    }
}`,
      explain: '<p>"Animal makes Woooofffff": the overloaded String version was not overridden. Cat’s Print() prints the name through super.Print(), then the breed.</p>'
    },
    {
      id: 'lm-c7', title: 'Class 6 Code3: subclass polymorphism + typecasting', short: 'Student s3 = new SPLStudent();',
      prompt: '<p>Instructor’s Class 6 code: the three combinations (parent ref → parent object, child ref → child object, parent ref → child object) and typecasting.</p>',
      idea: '<p>With <code>Student s3 = new SPLStudent()</code>, <code>s3.read()</code> runs the child’s override, but <code>s3.code()</code> doesn’t compile. <code>((SPLStudent) s3).code()</code> fixes it.</p>',
      code: code`
class Student {
    void read() {
        System.out.println("Student reads study material");
    }
    void eat() {
        System.out.println("Student eats food");
    }
}

class SPLStudent extends Student {
    void read() { //Method Overriding
        System.out.println("Student reads C Programming");
    }
    void code() {
        System.out.println("Coding in Codeblocks");
    }
}

public class Code3 {
    public static void main(String[] args) {
        // Parent ref Parent obj
        Student s1 = new Student();
        s1.eat();
        s1.read();
        System.out.println("********************************");

        // Child ref Child obj
        SPLStudent s2 = new SPLStudent();
        s2.eat();  // Only parent method
        s2.read(); // Overridden method - Child
        s2.code(); // Only child method
        System.out.println("********************************");

        // Subclass Polymorphism: Parent ref - Child Obj
        Student s3 = new SPLStudent();
        s3.eat();  // Only Parent method
        s3.read(); // Overridden method - Child
        // s3.code(); // Only Child method - cannot access
        System.out.println("********************************");
        System.out.println("Typecasting");
        // Typecasting - only for subclass polymorphism
        ((SPLStudent) s3).code();
    }
}`,
      explain: '<p>“Typecasting only for subclass polymorphism”: you can cast s3 because the object really is an SPLStudent. Casting s1 (a real Student) to SPLStudent would compile but throw ClassCastException.</p>'
    },
    {
      id: 'lm-c8', title: 'Class 6 Code4: static factory method (NorthEnd coffee)', short: 'static Coffee makeCoffee(String order)',
      prompt: '<p>Instructor’s Class 6 code: <code>NorthEnd.makeCoffee</code> returns a Latte, Cappuchino or Mocha object through a Coffee return type.</p>',
      idea: '<p>The caller only knows it gets a Coffee; dynamic binding makes <code>drink()</code> run the right subclass version. Note: <code>order == "Latte"</code> works here only because both are literals; use <code>order.equals("Latte")</code>.</p>',
      code: code`
class NorthEnd {
    static Coffee makeCoffee(String order) {
        if (order == "Latte") return new Latte();
        if (order == "Cappuchino") return new Cappuchino();
        if (order == "Mocha") return new Mocha();
        return null;
    }
}

class Coffee {
    void drink() {
        System.out.println("Drinking Coffee");
    }
}
class Mocha extends Coffee {
    void drink() {
        System.out.println("Drinking Mocha");
    }
}
class Cappuchino extends Coffee {
    void drink() {
        System.out.println("Drinking Cappuchino");
    }
}
class Latte extends Coffee {
    void drink() {
        System.out.println("Drinking Latte");
    }
}

public class Code4 {
    public static void main(String[] args) {
        Coffee c1 = NorthEnd.makeCoffee("Latte");
        c1.drink();
        Coffee c2 = NorthEnd.makeCoffee("Mocha");
        c2.drink();
    }
}`,
      explain: '<p>If you call <code>NorthEnd.makeCoffee("Tea")</code>, it returns null and <code>drink()</code> throws a NullPointerException. In the exam, use <code>.equals()</code> and check for null.</p>'
    }
  ]);

  const { highlight } = OOP;
  const quick = (id, title, short, src, hint, explain) => ({
    id, title, short,
    prompt: '<p>What is the exact output?</p>' + highlight(src),
    idea: '<p>' + hint + '</p>', code: src, explain
  });
  add('lm-quick', [
    quick('lq-9', 'Overloading is chosen by the REFERENCE type', 'Overloaded method with parent and child parameters', code`
class Animal { }
class Dog extends Animal { }
class Vet {
    void treat(Animal a) { System.out.println("treating an animal"); }
    void treat(Dog d) { System.out.println("treating a dog"); }
}
public class Main {
    public static void main(String[] args) {
        Vet v = new Vet();
        Animal a = new Dog();
        Dog d = new Dog();
        v.treat(a);
        v.treat(d);
        v.treat((Dog) a);
        v.treat(new Animal());
    }
}`, 'Overloading is decided at compile time from the declared type of the argument, not the object.', '<p><code>v.treat(a)</code>: a is declared Animal → "treating an animal", even though the object is a Dog. Overriding looks at the object; overloading looks at the reference type. With the cast, the Dog version is chosen.</p>'),
    quick('lq-10', 'Overriding through a parent reference + super call', 'Which version runs?', code`
class Coffee {
    String name() { return "Coffee"; }
    void drink() { System.out.println("Drinking " + name()); }
}
class Latte extends Coffee {
    String name() { return "Latte"; }
}
class Mocha extends Coffee {
    void drink() { System.out.print("Chocolate! "); super.drink(); }
}
public class Main {
    public static void main(String[] args) {
        Coffee[] cups = { new Coffee(), new Latte(), new Mocha() };
        for (Coffee c : cups) c.drink();
    }
}`, 'Inside the inherited drink(), name() still goes to the object’s version.', '<p>Latte doesn’t override drink(), but drink() calls name(), and Latte overrides name() → "Drinking Latte". Mocha prints "Chocolate! " then the parent’s drink() → name() is Coffee’s → "Drinking Coffee".</p>'),
    quick('lq-11', 'Static + constructor + inheritance mix', 'Class 1 and Class 4 together', code`
class Base {
    static int count = 0;
    int id;
    { System.out.print("[init] "); }
    Base() { count++; id = count; System.out.println("Base " + id); }
}
class Child extends Base {
    Child() { System.out.println("Child " + id); }
}
public class Main {
    public static void main(String[] args) {
        new Base();
        new Child();
        Base b = new Child();
        System.out.println(Base.count + " " + b.id);
    }
}`, 'Child() starts with an implicit super(); the parent’s init block runs before the parent constructor.', '<p>new Base(): [init] Base 1. new Child(): super() → [init] Base 2, then Child 2. The third: [init] Base 3, Child 3. count is 3 and b.id is 3.</p>'),
    quick('lq-12', 'instanceof and casting checks', 'Which casts are safe?', code`
class Shape { }
class Circle extends Shape { }
class Square extends Shape { }
public class Main {
    public static void main(String[] args) {
        Shape[] s = { new Circle(), new Square(), new Shape() };
        for (Shape x : s) {
            System.out.print(x instanceof Shape);
            System.out.print(" " + (x instanceof Circle));
            System.out.println(" " + (x instanceof Square));
        }
        Shape y = s[0];
        Circle c = (Circle) y;
        System.out.println(c == s[0]);
    }
}`, 'Every child IS-A parent; a parent object is not a child.', '<p>Every element is a Shape (true). Only s[0] is a Circle, only s[1] is a Square, and the plain Shape is neither. The cast <code>(Circle) y</code> is safe because y points to the Circle; it doesn’t create a new object, so <code>c == s[0]</code> is true.</p>')
  ]);

  add('lm-paper', [
    {
      id: 'lm-mock2', title: 'Mock Lab Mid 2: Food Delivery (all 5 classes, incl. Class 6)', short: 'static ids, final, encapsulation, inheritance, overloading, overriding, factory, casting',
      prompt: `<p><b>[25 marks, 75 min]</b> A mock that uses every syllabus topic, including Class 6.</p><ol>
<li><b>FoodItem</b> [5]: private name, private price (must be &gt; 0, otherwise keep the old value); a <code>static int totalItems</code> counter; a <code>final int code</code> assigned from the counter; getters, setPrice; <code>double finalPrice()</code> = price; <code>String describe()</code> → "#code name: finalPrice Tk".</li>
<li><b>Burger extends FoodItem</b> [3]: boolean extraCheese; <code>finalPrice()</code> overridden: +40 if extraCheese. <code>describe()</code> overridden: the parent’s text + " (cheese)" when extraCheese.</li>
<li><b>Drink extends FoodItem</b> [3]: int ml; <code>finalPrice()</code>: 10% off when ml ≥ 1000. Adds <code>chill()</code>, which prints "Chilling name".</li>
<li><b>Order</b> [6]: customer, <code>FoodItem[] items</code> (size 4), count. Overloaded <code>add(FoodItem item)</code> and <code>add(FoodItem item, int qty)</code> (adds it qty times; "Order full" when full). <code>total()</code>, <code>printBill()</code>.</li>
<li><b>Menu</b> [3]: a static factory <code>FoodItem make(String name)</code> that returns "Burger" (250, no cheese), "Cheese Burger" (250, cheese), "Coke" (60, 500 ml), "Coke 1L" (100, 1000 ml), or null.</li>
<li><b>Main</b> [5]: build an order with the factory (include one unknown name and one item added with qty 3 so the order overflows); try an invalid price; print the bill; loop over the items and call <code>chill()</code> on every Drink using instanceof + a cast; print totalItems.</li></ol>`,
      idea: '<p>Every requirement maps to one class topic: static counter + final (Class 1), array with a counter (Classes 2–3), private + validation + super (Class 4), overriding, overloading, factory and casting (Class 6).</p>',
      code: code`
class FoodItem {
    static int totalItems = 0;
    private final int code;
    private String name;
    private double price;

    FoodItem(String name, double price) {
        totalItems++;
        code = totalItems;
        this.name = name;
        setPrice(price);
    }
    public String getName() { return name; }
    public double getPrice() { return price; }
    public int getCode() { return code; }
    public void setPrice(double price) {
        if (price > 0) this.price = price;
        else System.out.println("Invalid price " + price + " for " + name);
    }
    public double finalPrice() { return price; }
    public String describe() { return "#" + code + " " + name + ": " + finalPrice() + " Tk"; }
}

class Burger extends FoodItem {
    boolean extraCheese;
    Burger(String name, double price, boolean extraCheese) {
        super(name, price);
        this.extraCheese = extraCheese;
    }
    @Override
    public double finalPrice() { return extraCheese ? getPrice() + 40 : getPrice(); }
    @Override
    public String describe() { return super.describe() + (extraCheese ? " (cheese)" : ""); }
}

class Drink extends FoodItem {
    int ml;
    Drink(String name, double price, int ml) {
        super(name, price);
        this.ml = ml;
    }
    @Override
    public double finalPrice() { return ml >= 1000 ? getPrice() * 0.9 : getPrice(); }
    void chill() { System.out.println("Chilling " + getName()); }
}

class Order {
    String customer;
    FoodItem[] items = new FoodItem[4];
    int count = 0;

    Order(String customer) { this.customer = customer; }

    void add(FoodItem item) {
        if (count < items.length) items[count++] = item;
        else System.out.println("Order full, cannot add " + item.getName());
    }
    void add(FoodItem item, int qty) {               // overloading
        for (int i = 0; i < qty; i++) add(item);
    }
    double total() {
        double t = 0;
        for (int i = 0; i < count; i++) t += items[i].finalPrice();
        return t;
    }
    void printBill() {
        System.out.println("Bill for " + customer + ":");
        for (int i = 0; i < count; i++) System.out.println("  " + items[i].describe());
        System.out.println("  Total: " + total() + " Tk");
    }
}

class Menu {
    static FoodItem make(String name) {               // factory: returns the PARENT type
        if (name.equals("Burger")) return new Burger("Burger", 250, false);
        if (name.equals("Cheese Burger")) return new Burger("Cheese Burger", 250, true);
        if (name.equals("Coke")) return new Drink("Coke", 60, 500);
        if (name.equals("Coke 1L")) return new Drink("Coke 1L", 100, 1000);
        return null;
    }
}

public class Main {
    public static void main(String[] args) {
        Order order = new Order("Rafi");
        String[] wanted = {"Cheese Burger", "Pizza", "Coke 1L"};
        for (String w : wanted) {
            FoodItem f = Menu.make(w);
            if (f == null) System.out.println("Not on the menu: " + w);
            else order.add(f);
        }
        order.add(Menu.make("Coke"), 3);                // fills the last 2 slots, then overflows

        order.items[0].setPrice(-50);                   // invalid, ignored
        order.printBill();

        for (int i = 0; i < order.count; i++)
            if (order.items[i] instanceof Drink) ((Drink) order.items[i]).chill();

        System.out.println("Food items created: " + FoodItem.totalItems);
    }
}`,
      explain: `<ul><li><b>Codes:</b> Cheese Burger #1, Coke 1L #2, Coke #3. "Pizza" returns null, so no object and no code is used.</li>
<li><b>add(item, 3)</b> adds the <b>same</b> Coke object up to 3 times: slots 3 and 4 fit, the third prints "Order full". Both bill lines show <b>#3</b> because they are one object (one <code>new</code>), stored twice.</li>
<li><b>Prices:</b> Cheese Burger 250 + 40 = 290.0; Coke 1L 100 × 0.9 = 90.0; Coke 60.0 twice. Total 500.0. Only 3 FoodItem objects were created.</li>
<li>Burger can’t read the private price, so it uses <code>getPrice()</code>. <code>super.describe()</code> calls <code>finalPrice()</code>, which is dynamically bound, so the burger’s description already shows 290.0.</li></ul>`,
      tips: ['If time is short, write Main task by task with comments: partial marks are given per task.']
    }
  ]);
})();

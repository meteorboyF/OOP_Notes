// Arrays theory page + its visualiser traces and quizzes.
// Every trace's `expect` is checked against real Java by verify/run.sh + verify/check-traces.js
// (the programs live in verify/demo_<trace id>/).
(function () {
  const { code, T, page, highlight } = OOP;
  const S = (l, n, ...o) => ({ l, n, o });
  const Qz = OOP.Widgets.quizzes;
  const c = (src) => highlight(src);
  const PP = (s) => '<span class="badge paper">📝 ' + s + '</span>';

  // ================================================================== traces

  T('ar-copy', {
    code: code`
public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] alias = a;
        int[] copy = new int[a.length];
        for (int i = 0; i < a.length; i++) {
            copy[i] = a[i];
        }
        int[] cl = a.clone();
        a[0] = 99;
        System.out.println(alias[0] + " " + copy[0] + " " + cl[0]);
        System.out.println((alias == a) + " " + (copy == a));
    }
}`,
    expect: '99 1 1\ntrue false',
    steps: (function () {
      const st = [
        S('public static void main', '', ['call', 'main()']),
        S('int[] a = {1, 2, 3};', 'An initializer list creates the array object and fills it.', ['arr', 'A', 'int', ['1', '2', '3']], ['v', 'a', '@A']),
        S('int[] alias = a;', '<b>Not a copy.</b> Assignment copies the arrow, so there is still only one array, with two names.', ['v', 'alias', '@A']),
        S('int[] copy = new int[a.length];', 'A real copy starts with a <b>new</b> array of the same length…', ['arr', 'C', 'int', ['0', '0', '0']], ['v', 'copy', '@C'])
      ];
      [1, 2, 3].forEach((v, i) => {
        st.push(S('for (int i = 0; i < a.length; i++) {', 'i = ' + i, ['v', 'i', String(i)], ['ptr', 'A', 'i', i], ['ptr', 'C', 'i', i]));
        st.push(S('copy[i] = a[i];', i === 0 ? '…then copies every element across.' : '', ['f', 'C', i, String(v)]));
      });
      st.push(
        S('for (int i = 0; i < a.length; i++) {', 'i = 3 is not &lt; 3, loop ends.', ['vd', 'i'], ['ptr', 'A', 'i', null], ['ptr', 'C', 'i', null]),
        S('int[] cl = a.clone();', '<code>clone()</code> does the same in one line: a new array with the same elements.', ['arr', 'L', 'int', ['1', '2', '3']], ['v', 'cl', '@L']),
        S('a[0] = 99;', 'Only array #1 changes. <code>alias</code> points to #1, so it sees 99. The two copies don’t.', ['f', 'A', 0, '99']),
        S('System.out.println(alias[0]', '', ['p', '99 1 1']),
        S('System.out.println((alias == a)', '<code>==</code> on arrays compares the <b>arrows</b>, not the contents. copy has the same numbers but is a different object → false.', ['p', 'true false'])
      );
      return st;
    })()
  });

  T('ar-method', {
    code: code`
public class Main {
    static void doubleAll(int[] arr) {
        for (int i = 0; i < arr.length; i++) {
            arr[i] *= 2;
        }
        arr = new int[]{0, 0};
    }
    static int[] makeRange(int n) {
        int[] r = new int[n];
        for (int i = 0; i < n; i++) {
            r[i] = i + 1;
        }
        return r;
    }
    public static void main(String[] args) {
        int[] nums = {5, 7};
        doubleAll(nums);
        System.out.println(nums[0] + " " + nums[1] + " " + nums.length);
        int[] r = makeRange(3);
        System.out.println(r[2] + " " + r.length);
    }
}`,
    expect: '10 14 2\n3 3',
    steps: (function () {
      const st = [
        S('public static void main', '', ['call', 'main()']),
        S('int[] nums = {5, 7};', '', ['arr', 'N', 'int', ['5', '7']], ['v', 'nums', '@N']),
        S('doubleAll(nums);', 'The parameter <code>arr</code> gets a <b>copy of the arrow</b>, not a copy of the array.', ['call', 'doubleAll(int[] arr)', { arr: '@N' }])
      ];
      [5, 7].forEach((v, i) => {
        st.push(S('for (int i = 0; i < arr.length', '', ['v', 'i', String(i)], ['ptr', 'N', 'i', i]));
        st.push(S('arr[i] *= 2;', i === 0 ? 'Writing through the arrow changes <b>main’s</b> array.' : '', ['f', 'N', i, String(v * 2)]));
      });
      st.push(
        S('for (int i = 0; i < arr.length', '', ['vd', 'i'], ['ptr', 'N', 'i', null]),
        S('arr = new int[]{0, 0};', 'Re-pointing the parameter moves only the method’s copy of the arrow. main’s <code>nums</code> still points to #1.', ['arr', 'Z', 'int', ['0', '0']], ['v', 'arr', '@Z']),
        S('System.out.println(nums[0]', 'Back in main: the doubling stuck, the re-assignment didn’t. (Same rule as objects.)', ['ret'], ['p', '10 14 2']),
        S('int[] r = makeRange(3);', '', ['call', 'makeRange(int n)', { n: '3' }]),
        S('int[] r = new int[n];', 'An array’s size can come from a variable; it is fixed once created.', ['arr', 'R', 'int', ['0', '0', '0']], ['v', 'r', '@R'])
      );
      [0, 1, 2].forEach(i => {
        st.push(S('for (int i = 0; i < n; i++) {', '', ['v', 'i', String(i)], ['ptr', 'R', 'i', i]));
        st.push(S('r[i] = i + 1;', '', ['f', 'R', i, String(i + 1)]));
      });
      st.push(
        S('return r;', 'Returning an array returns the arrow.', ['vd', 'i'], ['ptr', 'R', 'i', null]),
        S('int[] r = makeRange(3);', 'makeRange’s frame is gone, but the array survives because main’s <code>r</code> now points to it.', ['ret'], ['v', 'r', '@R']),
        S('System.out.println(r[2]', '', ['p', '3 3'])
      );
      return st;
    })()
  });

  T('ar-2d', {
    code: code`
public class Main {
    public static void main(String[] args) {
        int[][] m = new int[2][3];
        m[1][2] = 7;
        int[][] j = new int[3][];
        j[0] = new int[1];
        j[1] = new int[3];
        j[1][0] = 5;
        j[2] = j[1];
        j[2][0] = 8;
        System.out.println(m.length + " " + m[0].length + " " + j[1][0]);
        System.out.println(j[0].length + " " + j[2].length);
    }
}`,
    expect: '2 3 8\n1 3',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('int[][] m = new int[2][3];', '<code>new int[2][3]</code> makes <b>3 objects</b>: an outer array holding 2 arrows, and 2 row arrays of 3 ints each.', ['arr', 'M', 'int[]', ['@M0', '@M1'], 'm (outer array)'], ['arr', 'M0', 'int', ['0', '0', '0'], 'row 0'], ['arr', 'M1', 'int', ['0', '0', '0'], 'row 1'], ['v', 'm', '@M']),
      S('m[1][2] = 7;', '<code>m[1]</code> follows the outer array’s arrow to row 1; <code>[2]</code> picks the cell in that row.', ['f', 'M1', 2, '7']),
      S('int[][] j = new int[3][];', 'Only the <b>number of rows</b> is given: one outer array whose 3 slots are <b>null</b>. No rows exist yet.', ['arr', 'J', 'int[]', ['null', 'null', 'null'], 'j (outer array)'], ['v', 'j', '@J']),
      S('j[0] = new int[1];', 'Each row is created separately, with its own length.', ['arr', 'J0', 'int', ['0'], 'row of length 1'], ['f', 'J', 0, '@J0']),
      S('j[1] = new int[3];', 'Rows of different lengths = a <b>jagged</b> array.', ['arr', 'J1', 'int', ['0', '0', '0'], 'row of length 3'], ['f', 'J', 1, '@J1']),
      S('j[1][0] = 5;', '', ['f', 'J1', 0, '5']),
      S('j[2] = j[1];', 'Copies the arrow: slots 1 and 2 now point to the <b>same</b> row object.', ['f', 'J', 2, '@J1']),
      S('j[2][0] = 8;', 'So writing through j[2] changes j[1] as well.', ['f', 'J1', 0, '8']),
      S('System.out.println(m.length', '<code>m.length</code> = number of rows (2). <code>m[0].length</code> = length of row 0 (3).', ['p', '2 3 8']),
      S('System.out.println(j[0].length', 'In a jagged array every row has its own length.', ['p', '1 3'])
    ]
  });

  T('ar-fill', {
    code: code`
public class Main {
    public static void main(String[] args) {
        int[][] a = new int[3][];
        for (int i = 0; i < a.length; i++) {
            a[i] = new int[i + 1];
        }
        int value = 0;
        for (int i = 0; i < a.length; i++) {
            for (int j = 0; j < a[i].length; j++) {
                a[i][j] = value++;
            }
        }
        for (int i = 0; i < a.length; i++) {
            for (int j = 0; j < a[i].length; j++) {
                System.out.print(a[i][j] + " ");
            }
            System.out.println();
        }
    }
}`,
    expect: '0 \n1 2 \n3 4 5',
    steps: (function () {
      const rows = [1, 2, 3];
      const st = [
        S('public static void main', '', ['call', 'main()']),
        S('int[][] a = new int[3][];', 'Step 1: the outer array, 3 null rows.', ['arr', 'A', 'int[]', ['null', 'null', 'null'], 'a (outer array)'], ['v', 'a', '@A'])
      ];
      rows.forEach((n, i) => {
        st.push(S('for (int i = 0; i < a.length; i++) {@1', 'i = ' + i, ['v', 'i', String(i)], ['ptr', 'A', 'i', i]));
        st.push(S('a[i] = new int[i + 1];', 'Row ' + i + ' gets length ' + n + '.', ['arr', 'R' + i, 'int', Array(n).fill('0'), 'row ' + i], ['f', 'A', i, '@R' + i]));
      });
      st.push(S('int value = 0;', 'Step 2: fill with a counter.', ['vd', 'i'], ['ptr', 'A', 'i', null], ['v', 'value', '0']));
      let v = 0;
      rows.forEach((n, i) => {
        st.push(S('for (int i = 0; i < a.length; i++) {@2', 'Row i = ' + i + '. The inner loop must stop at <code>a[' + i + '].length</code> = ' + n + ', the length of <b>this</b> row.', ['v', 'i', String(i)], ['ptr', 'A', 'i', i]));
        for (let j = 0; j < n; j++) {
          st.push(S('a[i][j] = value++;', 'a[' + i + '][' + j + '] = ' + v + ', then value becomes ' + (v + 1) + ' (post-increment).', ['v', 'j', String(j)], ['ptr', 'R' + i, 'j', j], ['f', 'R' + i, j, String(v)], ['v', 'value', String(v + 1)], ['mark', 'R' + i, j, 'done']));
          v++;
        }
        st.push(S('for (int j = 0; j < a[i].length; j++) {@1', 'j = ' + n + ' is not &lt; ' + n + ' → this row is done.' + (i === 0 ? ' With <code>j &lt; a.length</code> (3) instead, j would reach 1 here and <code>a[0][1]</code> would throw ArrayIndexOutOfBoundsException.' : ''), ['vd', 'j'], ['ptr', 'R' + i, 'j', null]));
      });
      st.push(S('for (int i = 0; i < a.length; i++) {@3', 'Step 3: print. Same two loops.', ['vd', 'i'], ['ptr', 'A', 'i', null]));
      v = 0;
      rows.forEach((n, i) => {
        const ops = [['v', 'i', String(i)], ['ptr', 'A', 'i', i]];
        for (let j = 0; j < n; j++) ops.push(['pr', (v++) + ' ']);
        st.push(S('System.out.print(a[i][j] + " ");', '<code>print</code> (no newline) for every cell of row ' + i + '…', ...ops));
        st.push(S('System.out.println();', '…then one <code>println()</code> after the inner loop to end the line.', ['p', '']));
      });
      return st;
    })()
  });

  T('ar-foreach-obj', {
    code: code`
class Student {
    String name;
    double cgpa;
    Student(String name, double cgpa) {
        this.name = name;
        this.cgpa = cgpa;
    }
}
public class Main {
    public static void main(String[] args) {
        Student[] list = new Student[3];
        list[0] = new Student("Ana", 3.5);
        list[1] = new Student("Ben", 3.0);
        for (Student s : list) {
            if (s != null) {
                s.cgpa = s.cgpa + 0.5;
            }
        }
        for (Student s : list) {
            s = new Student("New", 4.0);
        }
        System.out.println(list[0].cgpa + " " + list[1].name + " " + list[2]);
    }
}`,
    expect: '4.0 Ben null',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('Student[] list = new Student[3];', 'One array object with 3 <b>null</b> slots. <b>Zero</b> Students exist.', ['arr', 'L', 'Student', ['null', 'null', 'null']], ['v', 'list', '@L']),
      S('list[0] = new Student("Ana", 3.5);', 'Each slot needs its own <code>new Student(...)</code>.', ['new', 'a', 'Student', { name: '"Ana"', cgpa: '3.5' }], ['f', 'L', 0, '@a']),
      S('list[1] = new Student("Ben", 3.0);', 'Slot 2 is never filled, so it stays null.', ['new', 'b', 'Student', { name: '"Ben"', cgpa: '3.0' }], ['f', 'L', 1, '@b']),
      S('for (Student s : list) {@1', 'for-each copies each element into <code>s</code>. The element is an <b>arrow</b>, so s points to the same Student.', ['v', 's', '@a'], ['ptr', 'L', 's', 0]),
      S('s.cgpa = s.cgpa + 0.5;', '<code>s.field = …</code> follows the arrow → the real object changes. ✅', ['f', 'a', 'cgpa', '4.0']),
      S('for (Student s : list) {@1', '', ['v', 's', '@b'], ['ptr', 'L', 's', 1]),
      S('s.cgpa = s.cgpa + 0.5;', '', ['f', 'b', 'cgpa', '3.5']),
      S('for (Student s : list) {@1', 's = null here.', ['v', 's', 'null'], ['ptr', 'L', 's', 2]),
      S('if (s != null) {', 'Without this check, <code>s.cgpa</code> on null would throw <b>NullPointerException</b>. Arrays of objects that are only partly filled need it.'),
      S('for (Student s : list) {@2', 'Second loop: a new <code>s</code>.', ['vd', 's'], ['v', 's', '@a'], ['ptr', 'L', 's', 0]),
      S('s = new Student("New", 4.0);', '<code>s = …</code> re-points only the loop’s copy. <code>list[0]</code> still points to Ana. ❌', ['new', 'n1', 'Student', { name: '"New"', cgpa: '4.0' }], ['v', 's', '@n1']),
      S('for (Student s : list) {@2', 'The new object is already garbage.', ['v', 's', '@b'], ['ptr', 'L', 's', 1]),
      S('s = new Student("New", 4.0);', '', ['new', 'n2', 'Student', { name: '"New"', cgpa: '4.0' }], ['v', 's', '@n2']),
      S('for (Student s : list) {@2', '', ['v', 's', 'null'], ['ptr', 'L', 's', 2]),
      S('s = new Student("New", 4.0);', 'Even the null slot stays null: the array was never written to.', ['new', 'n3', 'Student', { name: '"New"', cgpa: '4.0' }], ['v', 's', '@n3']),
      S('System.out.println(list[0].cgpa', 'A null element joined to a String prints <code>null</code>. (Writing <code>list[2].name</code> would throw NullPointerException.)', ['vd', 's'], ['ptr', 'L', 's', null], ['p', '4.0 Ben null'])
    ]
  });

  T('ar-objs', {
    code: code`
class Student {
    String name;
    float cgpa;
    Student(String name, float cgpa) {
        this.name = name;
        this.cgpa = cgpa;
    }
}
class School {
    Student[] students;
    School() {
        students = new Student[3];
    }
    void addStudent(int id, String name, float cgpa) {
        students[id] = new Student(name, cgpa);
    }
    void printStudentDetail(int id) {
        if (students[id] == null) {
            System.out.println("No student at " + id);
        } else {
            System.out.println(students[id].name + " " + students[id].cgpa);
        }
    }
}
public class SchoolDemo {
    public static void main(String[] args) {
        School school = new School();
        school.addStudent(0, "Alice", 3.5f);
        school.addStudent(2, "Trudy", 3.2f);
        school.printStudentDetail(0);
        school.printStudentDetail(1);
        Student top = school.students[0];
        top.cgpa = 3.9f;
        school.printStudentDetail(0);
    }
}`,
    expect: 'Alice 3.5\nNo student at 1\nAlice 3.9',
    steps: [
      S('public static void main', '', ['call', 'main()']),
      S('School school = new School();', 'The School object has one field, an array reference, which starts as null.', ['new', 'S', 'School', { students: 'null' }], ['call', 'School()', { this: '@S' }]),
      S('students = new Student[3];', 'The constructor creates the array and stores its arrow in the field. Object → array → (later) students.', ['arr', 'A', 'Student', ['null', 'null', 'null']], ['f', 'S', 'students', '@A']),
      S('School school = new School();', '', ['ret'], ['v', 'school', '@S']),
      S('school.addStudent(0, "Alice", 3.5f);', '', ['call', 'addStudent(int id, String name, float cgpa)', { this: '@S', id: '0', name: '"Alice"', cgpa: '3.5' }]),
      S('students[id] = new Student(name, cgpa);', 'The id is used directly as the index. The constructor must accept (String, float) because that is how it is called here.', ['new', 'al', 'Student', { name: '"Alice"', cgpa: '3.5' }], ['f', 'A', 0, '@al']),
      S('school.addStudent(2, "Trudy", 3.2f);', '', ['ret'], ['call', 'addStudent(int id, String name, float cgpa)', { this: '@S', id: '2', name: '"Trudy"', cgpa: '3.2' }]),
      S('students[id] = new Student(name, cgpa);', 'Slot 1 is skipped, so it stays null.', ['new', 'tr', 'Student', { name: '"Trudy"', cgpa: '3.2' }], ['f', 'A', 2, '@tr']),
      S('school.printStudentDetail(0);@1', '', ['ret'], ['call', 'printStudentDetail(int id)', { this: '@S', id: '0' }]),
      S('System.out.println(students[id].name', 'students[0] is not null, so we can read its fields.', ['p', 'Alice 3.5']),
      S('school.printStudentDetail(1);', '', ['ret'], ['call', 'printStudentDetail(int id)', { this: '@S', id: '1' }]),
      S('if (students[id] == null) {', 'students[1] is null. <code>students[1].name</code> would throw NullPointerException, so check first.'),
      S('System.out.println("No student at "', '', ['p', 'No student at 1']),
      S('Student top = school.students[0];', 'Reading an element copies the <b>arrow</b>. top and students[0] are two references to one Student.', ['ret'], ['v', 'top', '@al']),
      S('top.cgpa = 3.9f;', 'Changing it through top changes the object inside the array.', ['f', 'al', 'cgpa', '3.9']),
      S('school.printStudentDetail(0);@2', '', ['call', 'printStudentDetail(int id)', { this: '@S', id: '0' }]),
      S('System.out.println(students[id].name', '', ['p', 'Alice 3.9']),
      S('school.printStudentDetail(0);@2', '', ['ret'])
    ]
  });

  // ================================================================== quizzes
  Qz.a1 = { q: '<p>Which line does <b>not</b> compile?</p>', opts: ['<code>int[] a = {1, 2, 3};</code>', '<code>int[] a; a = {1, 2, 3};</code>', '<code>int[] a; a = new int[]{1, 2, 3};</code>', '<code>int[] a = new int[0];</code>'], ans: 1, why: '<p>A bare <code>{…}</code> list is allowed only in the declaration. Later you must write <code>new int[]{…}</code>. A length-0 array is legal.</p>' };
  Qz.a2 = { q: '<p>What does this print?</p>' + c('int[] a = {1, 2, 3};\nint[] b = {1, 2, 3};\nSystem.out.println(a == b);'), opts: ['true', 'false', 'Compile error', '[1, 2, 3]'], ans: 1, why: '<p><code>==</code> compares references. These are two different array objects. To compare contents use <code>Arrays.equals(a, b)</code> (true).</p>' };
  Qz.a3 = { q: '<p>What does <code>System.out.println(new int[]{4, 5});</code> print?</p>', opts: ['4 5', '[4, 5]', 'Something like [I@1b6d3586', 'Compile error'], ans: 2, why: '<p>Arrays don’t have a readable toString. You get the type code (<code>[I</code> = int array) and a hash. Use <code>Arrays.toString(arr)</code> or a loop.</p>' };
  Qz.a4 = { q: '<p><code>int[][] m = new int[3][4];</code> How many <b>objects</b> did that create?</p>', opts: ['1', '3', '4', '12'], ans: 2, why: '<p>One outer array plus 3 row arrays = 4 objects. <code>new int[3][]</code> would create only 1 (rows null).</p>' };
  Qz.a5 = { q: '<p>Which is legal?</p>', opts: ['<code>new int[3][]</code>', '<code>new int[][3]</code>', '<code>new int[][]</code>', '<code>new int[3]{1, 2, 3}</code>'], ans: 0, why: '<p>The first size (number of rows) is required; the later ones can be left out. You can’t give both a size and an initializer list.</p>' };
  Qz.a6 = { q: '<p><code>int sum = 7, n = 2;</code> What is <code>double avg = sum / n;</code>?</p>', opts: ['3.5', '3.0', '3', 'Compile error'], ans: 1, why: '<p><code>sum / n</code> is int ÷ int = 3, <b>then</b> it is widened to 3.0. Cast first: <code>(double) sum / n</code> = 3.5 ' + PP('Summer 2019 Q3(b)') + '.</p>' };
  Qz.a7 = { q: '<p>Inside <code>for (Student s : list)</code>, which line changes the array’s contents?</p>', opts: ['<code>s.cgpa = 4.0;</code> changes a Student in the array', '<code>s = new Student();</code> replaces the element', 'Both', 'Neither'], ans: 0, why: '<p>s is a copy of the element, which is an arrow. Following it (<code>s.cgpa</code>) changes the real object; re-pointing it (<code>s = …</code>) changes only the copy.</p>' };
  Qz.a8 = { q: '<p><code>int[][] a = {{1}, {2, 3}, {4, 5, 6}};</code> What is <code>a[1].length</code>?</p>', opts: ['3', '2', '1', '6'], ans: 1, why: '<p><code>a.length</code> = 3 rows. <code>a[1]</code> is the row <code>{2, 3}</code>, so its length is 2.</p>' };

  // ================================================================== page
  page('arrays', {
    title: '🔢 Arrays',
    intro: `<p class="muted">Arrays are objects. Once you see them that way, 2D arrays, arrays of objects and “array passed to a method” questions all follow the same rules as the Class &amp; Object chapter. The <span class="badge paper">📝 Fall 2018</span> tags mark tricks taken from past mid questions. The last section is a checklist of every trick by question type.</p>`,
    sections: [
      {
        id: 'basics', title: 'Declare, create, initialise', qlinks: 'array-1d',
        html: `${c(`int[] a;                         // declare a reference (no array yet)
a = new int[5];                  // create: 5 ints, all 0
int[] b = {4, 8, 15};            // declare + create + initialise (only in a declaration)
int[] c = new int[]{4, 8, 15};   // anonymous array: works anywhere, e.g. as an argument
double[] d = new double[3];      // {0.0, 0.0, 0.0}
String[] s = new String[2];      // {null, null}`)}
<ul><li>Size is fixed at creation. Valid indexes: <code>0 … a.length - 1</code>. Anything else → <code>ArrayIndexOutOfBoundsException</code> at runtime.</li>
<li><code>a.length</code> is a <b>field</b> (no parentheses), and it is final: <code>a.length = 10;</code> doesn’t compile.</li>
<li>The size can be a variable (<code>new int[n]</code>) and can be 0. A negative size compiles but throws <code>NegativeArraySizeException</code> when it runs.</li></ul>
<h3>Legal or not?</h3>
<div class="table-wrap"><table><tr><th>Code</th><th>Result</th></tr>
<tr><td><code>int[] a = {1, 2, 3};</code></td><td>✅</td></tr>
<tr><td><code>int[] a; a = {1, 2, 3};</code></td><td>❌ a bare <code>{…}</code> is allowed only in the declaration</td></tr>
<tr><td><code>a = new int[]{1, 2, 3};</code></td><td>✅ anonymous array, works anywhere</td></tr>
<tr><td><code>new int[3]{1, 2, 3}</code></td><td>❌ size and initializer list together</td></tr>
<tr><td><code>int a[] = new int[3];</code></td><td>✅ C-style brackets also work</td></tr>
<tr><td><code>int c[], x;</code></td><td>c is an array, <b>x is a plain int</b></td></tr>
<tr><td><code>int[] c, x;</code></td><td>both are arrays</td></tr>
<tr><td><code>Cake cake[];</code> then <code>cake.length</code></td><td>❌ only declared, never created (${PP('Spring 2023 Q6')})</td></tr></table></div>
<div class="callout note"><b class="t">${PP('Fall 2017 Q4(a), Fall 2018 Q1(b)')} Theory question</b>“What is the difference between <code>int c[], x;</code> and <code>int[] c, x;</code>?” Brackets after the <b>variable name</b> apply to that variable only; brackets after the <b>type</b> apply to every variable on the line.</div>
<h3>Default values of elements</h3>
<p>Array elements always get defaults, even when the array is a local variable: <code>0</code> for int/long/short/byte, <code>0.0</code> for double/float, <code>false</code> for boolean, <code>'\\u0000'</code> for char, <code>null</code> for String and every other object type.</p>
<div data-trace="demo-arr"></div>
<div data-widget="quiz" data-id="a1"></div>`
      },
      {
        id: 'copy', title: 'Copying, comparing and printing arrays',
        html: `<p>Because an array is an object, <code>b = a</code> does <b>not</b> copy it. It copies the arrow, and you get two names for one array (an <b>alias</b>). A real copy needs a new array.</p>
<div data-trace="ar-copy"></div>
<div class="table-wrap"><table><tr><th>You want</th><th>Write</th><th>Note</th></tr>
<tr><td>A second name for the same array</td><td><code>int[] b = a;</code></td><td>changes through b show in a</td></tr>
<tr><td>A real copy</td><td>a loop: <code>c[i] = a[i]</code></td><td>what exam answers expect</td></tr>
<tr><td></td><td><code>a.clone()</code></td><td>new array, same elements</td></tr>
<tr><td></td><td><code>Arrays.copyOf(a, a.length)</code></td><td>needs <code>import java.util.Arrays;</code></td></tr>
<tr><td>Compare contents</td><td><code>Arrays.equals(a, b)</code> or a loop</td><td><code>a == b</code> compares the arrows</td></tr>
<tr><td>Print all elements</td><td>a loop, or <code>Arrays.toString(a)</code> → <code>[1, 2, 3]</code></td><td><code>println(a)</code> prints something like <code>[I@1b6d3586</code></td></tr></table></div>
<div class="callout trap"><b class="t">length, length() or size()?</b><code>arr.length</code> for arrays (a field). <code>str.length()</code> for Strings (a method). <code>list.size()</code> for ArrayLists. Mixing them up is a compile error ${PP('Fall 2020 Q2(b)')}.</div>
<div data-widget="quiz" data-id="a2"></div>
<div data-widget="quiz" data-id="a3"></div>`
      },
      {
        id: 'loops', title: 'for vs for-each',
        html: `<div class="table-wrap"><table><tr><th></th><th><code>for (int i = 0; i &lt; a.length; i++)</code></th><th><code>for (int x : a)</code></th></tr>
<tr><td>Gives you</td><td>the index i (and a[i])</td><td>a <b>copy</b> of each element</td></tr>
<tr><td>Can modify the array?</td><td>✅ <code>a[i] = …</code></td><td>❌ assigning x changes only the copy</td></tr>
<tr><td>Can go backwards / skip?</td><td>✅</td><td>❌ always first → last</td></tr>
<tr><td>Use when</td><td>you need positions, or need to write</td><td>you only read every element (sum, max, search)</td></tr></table></div>
<div class="callout tip"><b class="t">Exam wording</b>“Using enhanced for loop” / “for-each” → you must write <code>for (type x : array)</code>, or you lose the mark even if the logic is right. The element type must match: <code>for (double d : prices)</code>, <code>for (Student s : list)</code>.</div>
<h3>The four for-each answers the papers ask for</h3>
${c(`int min = arr[0];                         // minimum: start from arr[0], not 0
for (int x : arr) {
    if (x < min) min = x;                 // flip to > for maximum
}

int sum = 0;                              // sum and average
for (int x : arr) sum += x;
double avg = (double) sum / arr.length;   // cast BEFORE dividing

boolean found = false;                    // search with a flag
for (int x : arr) {
    if (x == target) { found = true; break; }
}
System.out.println(found ? "Found" : "Not found");   // decide AFTER the loop

double total = 0;                         // conditional sum
for (double d : prices) {
    if (d < 10.0) total += d;
}
System.out.println("Size: " + prices.length);`)}
<div class="callout trap"><b class="t">Traps seen in the papers</b><ul>
<li>${PP('Fall 2018 Q1(a)')} A for-each gives no index. If the question wants the <b>position</b> of the minimum, use a normal for loop.</li>
<li>${PP('Summer 2019 Q3(b)')} <code>sum / arr.length</code> with two ints drops the decimals. Write <code>(double) sum / arr.length</code>.</li>
<li>${PP('Fall 2019 Q5(b)')} Printing “Not found” <b>inside</b> the loop prints it once for every non-matching element. Use a flag and print once after the loop.</li>
<li>${PP('Fall 2020 Q2(b)')} A <code>double[]</code> needs <code>for (double d : arr)</code>, and its size is <code>arr.length</code> with no parentheses.</li></ul></div>
<div data-widget="quiz" data-id="a6"></div>`
      },
      {
        id: 'methods', title: 'Arrays in methods',
        html: `<p>Passing an array passes a copy of the <b>reference</b>, so a method can change the caller’s array contents (sorting, reversing). Returning an array returns a reference to it. It is the same rule as for any object: <code>arr[i] = …</code> is visible outside, <code>arr = new int[…]</code> is not.</p>
<div data-trace="ar-method"></div>
${c(`static void doubleAll(int[] arr) {      // changes the caller's array
    for (int i = 0; i < arr.length; i++) arr[i] *= 2;
}
static int[] copyOf(int[] arr) {        // returns a NEW array
    int[] c = new int[arr.length];
    for (int i = 0; i < arr.length; i++) c[i] = arr[i];
    return c;
}
printAll(new int[]{3, 1, 2});           // anonymous array as an argument`)}
<ul><li>A parameter written <code>int... nums</code> (varargs) is an array inside the method. See <a href="#/learn/class-object/varargs">varargs</a>.</li>
<li>An array can be a <b>field</b> of a class. The constructor usually creates it, and the methods loop over it: <code>for (int n : numbers) total += n;</code> ${PP('Spring 2023 Q3')}.</li></ul>
<p>More: <a href="#/p/p-copy">copy vs alias visualiser</a>, <a href="#/p/p-reverse">reverse in place</a>.</p>`
      },
      {
        id: 'jagged', title: '2D and jagged arrays', qlinks: 'array-2d',
        html: `<p>A 2D array is an <b>array of arrays</b>: the outer array holds references to row arrays. Because each row is its own object, rows can have different lengths. That is called a <b>jagged</b> (ragged) array.</p>
<p>This visualiser draws it the way Java stores it: one outer array whose cells are arrows to separate row arrays.</p>
<div data-trace="ar-2d"></div>
${c(`int[][] m = new int[3][4];          // 3 rows × 4 cols, all 0  (4 objects)
int[][] j = new int[3][];           // 3 rows, each row still null  (1 object)
j[0] = new int[2];
j[1] = new int[4];
j[2] = new int[1];
int[][] t = {{1}, {2, 3}, {4, 5, 6}};   // jagged, written directly

m.length        // number of rows
m[i].length     // number of columns in row i  (can differ per row)`)}
<div data-widget="quiz" data-id="q7"></div>
<div data-widget="quiz" data-id="a4"></div>
<div data-widget="quiz" data-id="a5"></div>
<h3>Filling and printing a jagged array with loops</h3>
<p>This is the <b>“create the following multidimensional array”</b> question ${PP('Fall 2017 Q6(a), Summer 2018 Q1(a), Fall 2018 Q1(c), Summer 2019 Q3(a)')}: allocate each row, then fill with a counter, then print row by row.</p>
<div data-trace="ar-fill"></div>
<div class="callout trap"><b class="t">Traps</b><ul>
<li>The inner loop must use <code>a[i].length</code>. Using <code>a.length</code> crashes on a short row with ArrayIndexOutOfBoundsException.</li>
<li><code>new int[4][]</code> is legal (rows later); <code>new int[][4]</code> is not.</li>
<li>${PP('Summer 2025 Q1')} If the expected output shows one row per line, use <code>print</code> inside the inner loop and <code>println()</code> after it.</li>
<li><code>value++</code> inside <code>a[i][j] = value++;</code> stores the old value, then adds 1. That is how the triangle 0, 1 2, 3 4 5 … gets filled.</li></ul></div>
<p>Build any picture from the papers here and get both ways of writing it:</p>
<div data-widget="jagged"></div>
<div data-widget="quiz" data-id="a8"></div>`
      },
      {
        id: 'objects', title: 'Arrays of objects', qlinks: 'array-obj',
        html: `<p><span class="badge lec">📘 Lecture 3</span> Arrays are <b>reference types</b>: <code>new</code> creates the array object on the heap and the variable stores a reference to it. Every element starts at its default value: <code>new int[10]</code> → ten 0s, <code>new Student[10]</code> → ten <b>null</b>s.</p>
<div class="table-wrap"><table><tr><th>Code</th><th><code>student.name</code> gives…</th></tr>
<tr><td><code>Student student = new Student("Rashid", "011153001", 3.0f, 50);</code></td><td><code>"Rashid"</code> (the object exists)</td></tr>
<tr><td><code>Student student = null;</code></td><td>❌ <b>NullPointerException</b>: no object to read from</td></tr></table></div>
<p>You can’t use a member through a reference when no object was created. Each array element must be given an object first.</p>
<div data-widget="quiz" data-id="q11"></div>
${c(`Student[] list = new Student[3];   // 3 null references, ZERO students
list[0] = new Student("Ana", 3.9); // now one Student exists
list[1].getName();                 // NullPointerException: list[1] is null

Student[] list2 = {                // create + fill in one go
    new Student("Ana", 3.9),
    new Student("Ben", 3.2)
};`)}
<h3>An array of objects inside a class</h3>
<p>A common “complete the class” question ${PP('Fall 2020 Q1(a)')}: a class holds an array field, the constructor creates it, and methods fill and read it by index. Watch the three levels: School object → array → Student objects.</p>
<div data-trace="ar-objs"></div>
<h3>for-each over objects</h3>
<p>With an array of objects, for-each <b>can</b> change the objects (through their fields), but still can’t replace an element.</p>
<div data-trace="ar-foreach-obj"></div>
<div data-widget="quiz" data-id="a7"></div>
<h3>A 2D (jagged) array of objects</h3>
<p>${PP('Fall 2025 Q1, Summer 2025 Q1')} combine both ideas: allocate each row, then create one object per cell inside nested loops.</p>
${c(`Student[][] s = new Student[3][];      // 3 rows, all null
s[0] = new Student[2];                 // each row: its own length, all null
s[1] = new Student[1];
s[2] = new Student[3];
for (int i = 0; i < s.length; i++) {
    for (int j = 0; j < s[i].length; j++) {      // s[i].length, not s.length
        String name = scn.next();                // read in the order the question gives
        int id = scn.nextInt();
        double cgpa = scn.nextDouble();
        s[i][j] = new Student(name, id, cgpa);   // the object for this cell
    }
}`)}
<h3>Arrays of a parent type (heterogeneous arrays)</h3>
<ul><li>An array of objects stores <b>references</b>. Sorting such an array swaps references; the objects don’t move.</li>
<li><b>Heterogeneous array</b>: the declared type is a parent, and the elements are different subclasses. <code>Shape[] s = {new Circle(), new Square()};</code> Calling <code>s[i].draw()</code> runs each object’s own version ${PP('Summer 2024 Q5, Fall 2024 Q5, Summer 2023 Q3')}.</li>
<li>To call a method that exists only in the child, check with <code>instanceof</code> and cast: <code>if (s instanceof Circle) ((Circle) s).radius()</code> ${PP('Spring 2026 Q4')}.</li>
<li>Which methods you may call depends on the <b>declared</b> type of the array; which version runs depends on the <b>object</b> ${PP('Fall 2025 Q5, Summer 2025 Q5')}. The details are on the <a href="#/learn/oop">Inheritance &amp; Polymorphism</a> page.</li></ul>
<div class="callout trap"><b class="t">Traps seen in the papers</b><ul>
<li>${PP('Summer 2022 Q4')} <code>new Person[3]</code> creates <b>zero</b> Person objects.</li>
<li>${PP('Summer 2025 Q1')} <code>Seat temp = hall[1][2]; temp.setTag("VIP");</code> changes the seat inside the array: two references, one object. <code>print(seat)</code> calls its <code>toString()</code>.</li>
<li>${PP('Summer 2023 Q3')} <code>4 / 3 * Math.PI * r * r * r</code> is wrong: <code>4 / 3</code> is integer division = 1. Write <code>4.0 / 3.0</code>.</li>
<li>${PP('Summer 2021 Q3')} With an int <code>discount</code>, <code>price * (discount / 100)</code> is 0. Multiply first: <code>price * discount / 100</code>.</li>
<li>${PP('Summer 2020 Q2(c)')} A double 3.70 prints as <code>3.7</code>.</li></ul></div>
<p>Practice: <a href="#/p/p-top-student">highest CGPA</a>, <a href="#/p/p-sort-students">sort students</a>, <a href="#/q/252-q1">Seat hall (Summer 2025)</a>.</p>`
      },
      {
        id: 'patterns', title: 'The patterns that solve 90% of array questions',
        html: `<div class="table-wrap"><table><tr><th>Pattern</th><th>Skeleton</th><th>Practice</th></tr>
<tr><td>Accumulate</td><td><code>sum += x</code></td><td><a href="#/p/p-sum-avg">sum/avg</a></td></tr>
<tr><td>Best so far</td><td><code>if (x &gt; max) max = x</code> (start at a[0])</td><td><a href="#/p/p-max-min">max/min</a></td></tr>
<tr><td>Flag</td><td><code>found = true; break;</code> decide after the loop</td><td><a href="#/p/p-linear-search">search</a></td></tr>
<tr><td>Two pointers</td><td><code>i = 0, j = n-1; while (i &lt; j)</code></td><td><a href="#/p/p-reverse">reverse</a>, <a href="#/p/p-palindrome">palindrome</a></td></tr>
<tr><td>Write pointer</td><td><code>arr[k++] = arr[i]</code></td><td><a href="#/p/p-remove-dup">dedupe</a>, <a href="#/p/p-move-zeros">move zeros</a></td></tr>
<tr><td>Nested pairs</td><td><code>for i … for j = i+1 …</code></td><td><a href="#/p/p-two-sum">pairs</a></td></tr>
<tr><td>Swap</td><td><code>t = a[i]; a[i] = a[j]; a[j] = t;</code></td><td><a href="#/p/p-bubble">sorts</a></td></tr>
<tr><td>2D walk</td><td><code>for i &lt; m.length, for j &lt; m[i].length</code></td><td><a href="#/p/p-2d-sum">2D sum</a></td></tr></table></div>`
      },
      {
        id: 'playbook', title: 'Exam playbook: every array trick, by question type',
        html: `<p>The tricks from all the past array questions, grouped by what the question asks you to do.</p>
<h3>✍️ “Write code using an array”</h3><ol>
<li>“Enhanced for” / “for-each” in the question ⇒ <code>for (type x : arr)</code>. Need the index? Use a normal for.</li>
<li>Max/min start from <code>arr[0]</code>, never 0.</li>
<li>Average: <code>(double) sum / arr.length</code>.</li>
<li>Search: a boolean flag in the loop, print once after it.</li>
<li><code>arr.length</code> without (), <code>str.length()</code> with ().</li>
<li>Jagged picture: <code>new int[rows][]</code>, allocate each row, fill with <code>value++</code>, inner bound <code>a[i].length</code>.</li>
<li>Row per line ⇒ <code>print</code> inside the inner loop, <code>println()</code> after it.</li></ol>
<h3>📦 “Array of objects”</h3><ol>
<li><code>new X[n]</code> makes n nulls. Every element needs its own <code>new X(...)</code> before you use it.</li>
<li>Declaring <code>X arr[];</code> is not creating; you still need <code>arr = new X[n];</code>.</li>
<li>Check for null before reading a field of an element that might be empty.</li>
<li>Copying an element (<code>X t = arr[i]</code>) copies the arrow; changes through t show in the array.</li>
<li>Parent-type array with child objects: call overridden methods directly; child-only methods need <code>instanceof</code> + cast.</li>
<li>Read Scanner input in the order given: <code>next()</code>, <code>nextInt()</code>, <code>nextDouble()</code>.</li>
<li>Watch integer division in formulas: <code>4.0 / 3.0</code>, <code>price * discount / 100</code>.</li></ol>
<h3>📝 “Write the output” / theory</h3><ol>
<li><code>b = a</code> → one array, two names. <code>a == b</code> compares arrows.</li>
<li>A method can change the caller’s elements, not re-point the caller’s array.</li>
<li>for-each over primitives can’t change the array; over objects it can change the objects’ fields.</li>
<li><code>int c[], x;</code> → x is a plain int.</li>
<li><code>new int[3][4]</code> = 4 objects; <code>new int[3][]</code> = 1 object with 3 null rows.</li>
<li>Index outside <code>0 … length-1</code> → ArrayIndexOutOfBoundsException (runtime, not compile time).</li></ol>`
      }
    ]
  });
})();

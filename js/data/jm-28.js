// Java Mastery · Module 28: coding problem bank.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;
  const L = (n, t) => '<a href="#/learn/jm-' + n + '">' + t + '</a>';

  Qz.jm28a = { q: '<p>The input has n = 100,000 elements and the limit is about one second. Which complexity is the slowest that still fits?</p>', opts: ['O(n³)', 'O(n²)', 'O(n log n)', 'only O(1)'], ans: 2, why: '<p>Rule of thumb: about 10⁸ simple steps per second. n² would be 10¹⁰, far too many. n log n is about 1.7 million. So the input size already hints at the intended solution.</p>' };

  page('jm-28', {
    title: 'Module 28 · Coding problem bank',
    intro: `<p>The last module: 20 new problems of the kind asked in interviews, sorted by pattern. The other modules already hold more than 100 problems; the table below links to them, so you can train one pattern at a time.</p>
${note('How to use this page', `<p>Set a timer: 25 minutes for medium, 45 for advanced. Write the code in an empty file and run it. Open the hint only after 10 minutes. After reading a solution, close it and <b>write it again the next day</b>. That second time is where you learn.</p>`)}`,
    sections: [
      {
        id: 'method', title: 'What to do in the interview',
        html: `<ol><li><b>Repeat</b> the problem in your own words, and ask: size of the input? negative numbers? duplicates? empty input?</li>
<li>Work through one <b>small example</b> by hand.</li>
<li>Say the <b>simple solution</b> and its cost. It is a safe base.</li>
<li><b>Improve:</b> what is computed again and again? Which pattern fits?</li>
<li>Agree on the plan, <b>then</b> write. Talk while you write.</li>
<li><b>Test</b> with your example and an edge case, line by line.</li>
<li>State time and memory cost.</li></ol>
<div data-widget="quiz" data-id="jm28a"></div>
<div class="table-wrap"><table><tr><th>If you see…</th><th>think of</th><th>Practise</th></tr>
<tr><td>sorted array, “find”</td><td>binary search, two pointers</td><td>${L('04', 'M4')}, ${L('05', 'M5')}</td></tr>
<tr><td>“contiguous”, “substring”, “window”</td><td>sliding window, prefix sums</td><td>${L('05', 'M5')}, ${L('06', 'M6')}, ${L('16', 'M16')}</td></tr>
<tr><td>“have I seen this?”, counting</td><td>HashSet, HashMap</td><td>${L('15', 'M15')}, ${L('16', 'M16')}</td></tr>
<tr><td>“k largest”, “most frequent”</td><td>heap, quickselect</td><td>${L('13', 'M13')}, A3, A4</td></tr>
<tr><td>brackets, “next greater”</td><td>stack</td><td>${L('13', 'M13')}, A2, C2</td></tr>
<tr><td>linked list, cycle, middle</td><td>slow and fast pointers</td><td>${L('14', 'M14')}</td></tr>
<tr><td>“all combinations”</td><td>backtracking</td><td>${L('04', 'M4')}, B4</td></tr>
<tr><td>“fewest”, “how many ways”, overlapping choices</td><td>dynamic programming</td><td>B5, B6</td></tr>
<tr><td>grid, network, “shortest”</td><td>BFS; with weights Dijkstra</td><td>B2, B3</td></tr>
<tr><td>“before / after”, dependencies</td><td>topological sort</td><td>${L('27', 'M27')}</td></tr>
<tr><td>words with the same beginning</td><td>trie</td><td>C1</td></tr></table></div>`
      },
      {
        id: 'arrays', title: 'A · Arrays, stacks, heaps',
        html: `<div class="jm-probs">
${prob('m28-p-sorts', 'Merge sort and quicksort', `<p>Write both. Check them against <code>Arrays.sort</code> with random data.</p>`, code`
import java.util.*;

public class Main {
    static void mergeSort(int[] a) { mergeSort(a, new int[a.length], 0, a.length); }
    private static void mergeSort(int[] a, int[] tmp, int lo, int hi) {          // hi is exclusive
        if (hi - lo < 2) return;
        int mid = (lo + hi) >>> 1;
        mergeSort(a, tmp, lo, mid); mergeSort(a, tmp, mid, hi);
        for (int i = lo, j = mid, k = lo; k < hi; k++)
            tmp[k] = j >= hi || (i < mid && a[i] <= a[j]) ? a[i++] : a[j++];      // <= keeps it stable
        System.arraycopy(tmp, lo, a, lo, hi - lo);
    }
    private static final Random RND = new Random(7);
    static void quickSort(int[] a) { quickSort(a, 0, a.length - 1); }
    private static void quickSort(int[] a, int lo, int hi) {
        while (lo < hi) {
            int p = a[lo + RND.nextInt(hi - lo + 1)], lt = lo, i = lo, gt = hi;   // three parts: < p, == p, > p
            while (i <= gt) {
                if (a[i] < p) swap(a, lt++, i++);
                else if (a[i] > p) swap(a, i, gt--);
                else i++;
            }
            if (lt - lo < hi - gt) { quickSort(a, lo, lt - 1); lo = gt + 1; }     // recurse into the smaller part only
            else { quickSort(a, gt + 1, hi); hi = lt - 1; }
        }
    }
    private static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }
    public static void main(String[] args) {
        Random r = new Random(1);
        for (int round = 0; round < 2000; round++) {
            int[] a = r.ints(r.nextInt(60), -20, 20).toArray(), b = a.clone(), expected = a.clone();
            Arrays.sort(expected); mergeSort(a); quickSort(b);
            if (!Arrays.equals(a, expected) || !Arrays.equals(b, expected)) throw new AssertionError(Arrays.toString(expected));
        }
        int[] same = new int[200_000];
        quickSort(same);
        System.out.println("2000 random arrays correct, 200000 equal values: no problem");
    }
}`, { num: 'A1', sub: 'divide and conquer', level: 'medium', explain: '<p>Merge sort: always O(n log n), stable, needs O(n) memory. Quicksort: O(n log n) on average, O(n²) in the worst case, in place, not stable. The random pivot avoids the worst case on sorted data, the three parts avoid it with many equal values, and recursing into the smaller part keeps the stack at O(log n). Java uses a quicksort for primitives and TimSort (a merge sort) for objects, because objects need stability.</p>' })}
${prob('m28-p-stack', 'Next warmer day, and trapped rain water', `<p>(a) For each day, how many days until a warmer one? (0 if none.) (b) Given wall heights, how much rain water stays between them?</p>`, code`
import java.util.*;

public class Main {
    static int[] warmer(int[] t) {
        int[] ans = new int[t.length];
        Deque<Integer> waiting = new ArrayDeque<>();                 // days with no warmer day yet; their values never rise
        for (int i = 0; i < t.length; i++) {
            while (!waiting.isEmpty() && t[waiting.peek()] < t[i]) { int d = waiting.pop(); ans[d] = i - d; }
            waiting.push(i);
        }
        return ans;
    }
    static int water(int[] h) {
        int l = 0, r = h.length - 1, maxL = 0, maxR = 0, sum = 0;
        while (l < r) {
            if (h[l] < h[r]) { maxL = Math.max(maxL, h[l]); sum += maxL - h[l++]; }
            else { maxR = Math.max(maxR, h[r]); sum += maxR - h[r--]; }
        }
        return sum;
    }
    public static void main(String[] args) {
        System.out.println(Arrays.toString(warmer(new int[]{73, 74, 75, 71, 69, 72, 76, 73})));
        System.out.println(water(new int[]{0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1}) + " " + water(new int[]{4, 2, 0, 3, 2, 5}) + " " + water(new int[0]));
    }
}`, { num: 'A2', sub: 'monotonic stack, two pointers; LeetCode 739, 42', level: 'medium', hint: '<p>(a) Keep a stack of days still waiting for an answer.</p>', explain: '<p>(a) Each day is pushed and popped once: O(n), although there is a loop in a loop. (b) The water above a wall is limited by the <b>lower</b> of the highest walls on both sides. If the left wall is lower, the left maximum decides, whatever is in the middle.</p>' })}
${prob('m28-p-select', 'k-th largest element, two ways', `<p>Once with a heap, once with quickselect. Compare the costs.</p>`, code`
import java.util.*;

public class Main {
    static int byHeap(int[] a, int k) {
        PriorityQueue<Integer> smallest = new PriorityQueue<>();     // holds the k largest so far, smallest on top
        for (int x : a) { smallest.add(x); if (smallest.size() > k) smallest.remove(); }
        return smallest.element();
    }
    static int bySelect(int[] input, int k) {
        int[] a = input.clone();
        int target = a.length - k, lo = 0, hi = a.length - 1;
        Random r = new Random(3);
        while (true) {
            int p = a[lo + r.nextInt(hi - lo + 1)], lt = lo, i = lo, gt = hi;
            while (i <= gt) {
                if (a[i] < p) { int t = a[lt]; a[lt++] = a[i]; a[i++] = t; }
                else if (a[i] > p) { int t = a[gt]; a[gt--] = a[i]; a[i] = t; }
                else i++;
            }
            if (target < lt) hi = lt - 1; else if (target > gt) lo = gt + 1; else return p;
        }
    }
    public static void main(String[] args) {
        int[] a = {3, 2, 3, 1, 2, 4, 5, 5, 6};
        System.out.println(byHeap(a, 4) + " " + bySelect(a, 4));
        Random r = new Random(5);
        for (int i = 0; i < 2000; i++) {
            int[] x = r.ints(1 + r.nextInt(30), -9, 9).toArray(); int k = 1 + r.nextInt(x.length);
            int[] s = x.clone(); Arrays.sort(s);
            if (byHeap(x, k) != s[s.length - k] || bySelect(x, k) != s[s.length - k]) throw new AssertionError();
        }
        System.out.println("2000 random checks ok");
    }
}`, { num: 'A3', sub: 'LeetCode 215', level: 'medium', explain: '<p>Heap: O(n log k), works on a stream, little memory. Quickselect: O(n) on average, O(n²) worst case, needs the whole array. Quickselect is quicksort that follows only one side.</p>' })}
${prob('m28-p-median', 'Median of a stream', `<p>Numbers arrive one at a time. After each, the median must be available in O(1).</p>`, code`
import java.util.*;

public class Main {
    static class MedianFinder {
        private final PriorityQueue<Integer> low = new PriorityQueue<>(Comparator.reverseOrder());   // smaller half, largest on top
        private final PriorityQueue<Integer> high = new PriorityQueue<>();                           // larger half, smallest on top
        void add(int x) {
            low.add(x);
            high.add(low.remove());                      // the largest of low moves up: every low <= every high
            if (high.size() > low.size()) low.add(high.remove());
        }
        double median() {
            if (low.isEmpty()) throw new IllegalStateException("no numbers");
            return low.size() > high.size() ? low.element() : ((double) low.element() + high.element()) / 2;
        }
    }
    public static void main(String[] args) {
        MedianFinder m = new MedianFinder();
        for (int x : new int[]{5, 2, 9, 1, 7, 7}) { m.add(x); System.out.print(m.median() + " "); }
        System.out.println();
    }
}`, { num: 'A4', sub: 'two heaps, LeetCode 295', level: 'advanced', hint: '<p>You need only the two middle values. Which structure gives quick access to the largest of a group?</p>', explain: '<p>Adding costs O(log n). Sending every number through <code>low</code> first looks wasteful, but it removes all special cases.</p>' })}
</div>`
      },
      {
        id: 'graphs', title: 'B · Trees, graphs, dynamic programming',
        html: `<div class="jm-probs">
${prob('m28-p-tree', 'Binary tree interview set', `<p>Height, level order, “is it a valid search tree?”, and the lowest common ancestor.</p>`, code`
import java.util.*;

public class Main {
    record Node(int v, Node l, Node r) { Node(int v) { this(v, null, null); } }
    static int height(Node n) { return n == null ? 0 : 1 + Math.max(height(n.l()), height(n.r())); }
    static List<List<Integer>> levels(Node root) {
        List<List<Integer>> out = new ArrayList<>();
        Queue<Node> q = new ArrayDeque<>();
        if (root != null) q.add(root);
        while (!q.isEmpty()) {
            List<Integer> level = new ArrayList<>();
            for (int i = q.size(); i > 0; i--) {             // the size is read once: exactly this level
                Node n = q.remove();
                level.add(n.v());
                if (n.l() != null) q.add(n.l());
                if (n.r() != null) q.add(n.r());
            }
            out.add(level);
        }
        return out;
    }
    static boolean isBst(Node n, long min, long max) {       // long, so that Integer.MIN_VALUE is allowed as a value
        return n == null || (n.v() > min && n.v() < max && isBst(n.l(), min, n.v()) && isBst(n.r(), n.v(), max));
    }
    static Node lca(Node n, int a, int b) {
        if (n == null || n.v() == a || n.v() == b) return n;
        Node l = lca(n.l(), a, b), r = lca(n.r(), a, b);
        return l != null && r != null ? n : l != null ? l : r;   // found on both sides: this is the one
    }
    public static void main(String[] args) {
        Node t = new Node(8, new Node(3, new Node(1), new Node(6, new Node(4), new Node(7))), new Node(10, null, new Node(14)));
        System.out.println(height(t) + " " + levels(t));
        Node trick = new Node(8, new Node(3, null, new Node(9)), new Node(10));      // 9 is left of 8!
        System.out.println(isBst(t, Long.MIN_VALUE, Long.MAX_VALUE) + " " + isBst(trick, Long.MIN_VALUE, Long.MAX_VALUE));
        System.out.println(lca(t, 1, 7).v() + " " + lca(t, 4, 14).v() + " " + lca(t, 6, 7).v());
    }
}`, { num: 'B1', sub: 'recursion on trees', level: 'medium', explain: '<p>The typical mistake in the search-tree check is to compare only parent and child. In the second tree every pair looks right, but 9 is on the wrong side of 8. So pass the allowed range down.</p>' })}
${prob('m28-p-grid', 'Shortest way through a maze, and counting islands', `<p>(a) Fewest steps from S to E; # is a wall. (b) Count groups of connected land cells (1).</p>`, code`
import java.util.*;

public class Main {
    static final int[][] DIR = {{0, 1}, {1, 0}, {0, -1}, {-1, 0}};
    static int shortest(String... maze) {
        int rows = maze.length, cols = maze[0].length();
        int[][] dist = new int[rows][cols];
        for (int[] d : dist) Arrays.fill(d, -1);
        Queue<int[]> q = new ArrayDeque<>();
        for (int r = 0; r < rows; r++) for (int k = 0; k < cols; k++) if (maze[r].charAt(k) == 'S') { q.add(new int[]{r, k}); dist[r][k] = 0; }
        while (!q.isEmpty()) {
            int[] p = q.remove();
            if (maze[p[0]].charAt(p[1]) == 'E') return dist[p[0]][p[1]];
            for (int[] d : DIR) {
                int r = p[0] + d[0], k = p[1] + d[1];
                if (r < 0 || k < 0 || r >= rows || k >= cols || maze[r].charAt(k) == '#' || dist[r][k] != -1) continue;
                dist[r][k] = dist[p[0]][p[1]] + 1;           // mark when ADDING, or cells enter the queue many times
                q.add(new int[]{r, k});
            }
        }
        return -1;
    }
    static int islands(int[][] g) {
        int count = 0;
        for (int r = 0; r < g.length; r++) for (int k = 0; k < g[0].length; k++) if (g[r][k] == 1) { count++; sink(g, r, k); }
        return count;
    }
    private static void sink(int[][] g, int r, int k) {
        if (r < 0 || k < 0 || r >= g.length || k >= g[0].length || g[r][k] != 1) return;
        g[r][k] = 0;                                         // changes the input: say so
        for (int[] d : DIR) sink(g, r + d[0], k + d[1]);
    }
    public static void main(String[] args) {
        System.out.println(shortest("S.#.", "..#E", "#...") + " " + shortest("S#E"));
        System.out.println(islands(new int[][]{{1, 1, 0, 0}, {0, 1, 0, 1}, {1, 0, 0, 1}, {0, 0, 0, 0}}));
    }
}`, { num: 'B2', sub: 'BFS and DFS on a grid, LeetCode 200', level: 'medium', explain: '<p>BFS visits cells in order of distance, so the first time it reaches E is the shortest way. DFS would find <i>a</i> way. On very large grids the recursive version can overflow the stack; use your own stack there.</p>' })}
${prob('m28-p-dijkstra', 'Cheapest route (Dijkstra)', `<p>Roads with lengths between cities. Return the shortest route with its cities.</p>`, code`
import java.util.*;

public class Main {
    record Edge(String to, int km) { }
    record Entry(String city, int dist) { }
    static final Map<String, List<Edge>> G = new HashMap<>();
    static void road(String a, String b, int km) {
        G.computeIfAbsent(a, k -> new ArrayList<>()).add(new Edge(b, km));
        G.computeIfAbsent(b, k -> new ArrayList<>()).add(new Edge(a, km));
    }
    static String route(String from, String to) {
        Map<String, Integer> best = new HashMap<>(Map.of(from, 0));
        Map<String, String> previous = new HashMap<>();
        PriorityQueue<Entry> q = new PriorityQueue<>(Comparator.comparingInt(Entry::dist));
        q.add(new Entry(from, 0));
        while (!q.isEmpty()) {
            Entry e = q.remove();
            if (e.dist() > best.get(e.city())) continue;            // an old entry: a better way was found meanwhile
            if (e.city().equals(to)) {
                LinkedList<String> path = new LinkedList<>();
                for (String x = to; x != null; x = previous.get(x)) path.addFirst(x);
                return e.dist() + " km " + path;
            }
            for (Edge x : G.getOrDefault(e.city(), List.of())) {
                int d = e.dist() + x.km();
                if (d < best.getOrDefault(x.to(), Integer.MAX_VALUE)) { best.put(x.to(), d); previous.put(x.to(), e.city()); q.add(new Entry(x.to(), d)); }
            }
        }
        return "no way";
    }
    public static void main(String[] args) {
        road("A", "B", 4); road("A", "C", 1); road("C", "B", 2); road("B", "D", 5); road("C", "D", 9); road("X", "Y", 1);
        System.out.println(route("A", "D") + " | " + route("A", "A") + " | " + route("A", "X"));
    }
}`, { num: 'B3', sub: 'priority queue, graph', level: 'advanced', explain: '<p>O(E log E). Java’s PriorityQueue cannot change a priority, so we add a second entry and skip the outdated one. Dijkstra needs lengths that are not negative.</p>' })}
${prob('m28-p-queens', 'N queens', `<p>Place n queens on an n×n board so that none attacks another. Count the solutions, and print one for n = 6.</p>`, code`
import java.util.*;

public class Main {
    private final int n; private final int[] col; private final boolean[] usedCol, diag, anti;
    private int count; private int[] first;
    Main(int n) { this.n = n; col = new int[n]; usedCol = new boolean[n]; diag = new boolean[2 * n]; anti = new boolean[2 * n]; }
    void place(int row) {
        if (row == n) { if (count++ == 0) first = col.clone(); return; }
        for (int k = 0; k < n; k++) {
            if (usedCol[k] || diag[row + k] || anti[row - k + n]) continue;
            usedCol[k] = diag[row + k] = anti[row - k + n] = true; col[row] = k;       // choose
            place(row + 1);                                                             // explore
            usedCol[k] = diag[row + k] = anti[row - k + n] = false;                     // undo
        }
    }
    public static void main(String[] args) {
        for (int n = 1; n <= 8; n++) { Main m = new Main(n); m.place(0); System.out.print(m.count + " "); }
        System.out.println();
        Main m = new Main(6); m.place(0);
        for (int k : m.first) System.out.println(". ".repeat(k) + "Q " + ". ".repeat(5 - k));
    }
}`, { num: 'B4', sub: 'backtracking, LeetCode 51', level: 'advanced', hint: '<p>One queen per row. On one diagonal, row + column is constant; on the other, row − column.</p>', explain: '<p>Choose, explore, undo: the frame of every backtracking solution. The three boolean arrays make the check O(1).</p>' })}
${prob('m28-p-coins', 'Fewest coins, and number of ways', `<p>For coins {1, 3, 4} and amount 6: fewest coins = 2 (3+3), ways = 4. Greedy would take 4+1+1.</p>`, code`
import java.util.*;

public class Main {
    static int fewest(int[] coins, int amount) {
        int[] best = new int[amount + 1];
        Arrays.fill(best, amount + 1);                               // "impossible"; not MAX_VALUE, since +1 would overflow
        best[0] = 0;
        for (int a = 1; a <= amount; a++)
            for (int x : coins) if (x <= a) best[a] = Math.min(best[a], best[a - x] + 1);
        return best[amount] > amount ? -1 : best[amount];
    }
    static long ways(int[] coins, int amount) {
        long[] w = new long[amount + 1];
        w[0] = 1;
        for (int x : coins) for (int a = x; a <= amount; a++) w[a] += w[a - x];     // coins outside: order does not count
        return w[amount];
    }
    public static void main(String[] args) {
        int[] c = {1, 3, 4};
        System.out.println(fewest(c, 6) + " " + ways(c, 6) + " | " + fewest(new int[]{5, 10}, 3) + " " + fewest(c, 0));
        System.out.println(ways(new int[]{1, 2, 5, 10, 20, 50, 100}, 1000));
    }
}`, { num: 'B5', sub: 'dynamic programming, LeetCode 322, 518', level: 'medium', hint: '<p>If you knew the answers for all smaller amounts, how would you get the answer for this one?</p>', explain: '<p>Dynamic programming: define what a cell means, find the rule from smaller cells, set the start, choose the order. With the loops in <code>ways</code> swapped, 1+3 and 3+1 would count as different.</p>' })}
${prob('m28-p-edit', 'Edit distance and longest common subsequence', `<p>(a) Fewest insertions, deletions and replacements to turn one word into another. (b) The longest common subsequence as text.</p>`, code`
public class Main {
    static int edit(String a, String b) {
        int[][] d = new int[a.length() + 1][b.length() + 1];          // d[i][j]: first i letters of a -> first j of b
        for (int i = 0; i <= a.length(); i++) d[i][0] = i;
        for (int j = 0; j <= b.length(); j++) d[0][j] = j;
        for (int i = 1; i <= a.length(); i++)
            for (int j = 1; j <= b.length(); j++)
                d[i][j] = a.charAt(i - 1) == b.charAt(j - 1) ? d[i - 1][j - 1]
                        : 1 + Math.min(d[i - 1][j - 1], Math.min(d[i - 1][j], d[i][j - 1]));
        return d[a.length()][b.length()];
    }
    static String lcs(String a, String b) {
        int[][] L = new int[a.length() + 1][b.length() + 1];          // for the REST from i and j on
        for (int i = a.length() - 1; i >= 0; i--)
            for (int j = b.length() - 1; j >= 0; j--)
                L[i][j] = a.charAt(i) == b.charAt(j) ? 1 + L[i + 1][j + 1] : Math.max(L[i + 1][j], L[i][j + 1]);
        StringBuilder sb = new StringBuilder();
        for (int i = 0, j = 0; i < a.length() && j < b.length(); ) {
            if (a.charAt(i) == b.charAt(j)) { sb.append(a.charAt(i)); i++; j++; }
            else if (L[i + 1][j] >= L[i][j + 1]) i++;
            else j++;
        }
        return sb.toString();
    }
    public static void main(String[] args) {
        System.out.println(edit("kitten", "sitting") + " " + edit("", "abc") + " " + edit("same", "same"));
        System.out.println(lcs("ABCBDAB", "BDCABA") + " " + lcs("programming", "gaming"));
    }
}`, { num: 'B6', sub: 'two-dimensional DP, LeetCode 72, 1143', level: 'advanced', explain: '<p>O(n·m). Spell checkers and <code>git diff</code> use these ideas. Filling the LCS table from the end lets you read the answer from front to back, without reversing.</p>' })}
</div>`
      },
      {
        id: 'design', title: 'C · Data structures and object design',
        html: `<div class="jm-probs">
${prob('m28-p-trie', 'Autocomplete with a trie', `<p>Store words with a popularity. For a prefix, return the 3 most popular words.</p>`, code`
import java.util.*;

public class Main {
    static class Trie {
        private static class Node { final Map<Character, Node> next = new TreeMap<>(); int score = -1; }
        private final Node root = new Node();
        void add(String word, int score) {
            Node n = root;
            for (char ch : word.toCharArray()) n = n.next.computeIfAbsent(ch, k -> new Node());
            n.score = score;
        }
        List<String> suggest(String prefix, int k) {
            Node n = root;
            for (char ch : prefix.toCharArray()) if ((n = n.next.get(ch)) == null) return List.of();
            Map<String, Integer> found = new HashMap<>();
            collect(n, new StringBuilder(prefix), found);
            return found.entrySet().stream()
                .sorted(Map.Entry.<String, Integer>comparingByValue().reversed().thenComparing(Map.Entry.comparingByKey()))
                .limit(k).map(Map.Entry::getKey).toList();
        }
        private void collect(Node n, StringBuilder path, Map<String, Integer> out) {
            if (n.score >= 0) out.put(path.toString(), n.score);
            n.next.forEach((ch, child) -> { path.append(ch); collect(child, path, out); path.setLength(path.length() - 1); });
        }
    }
    public static void main(String[] args) {
        Trie t = new Trie();
        t.add("java", 90); t.add("javac", 40); t.add("javadoc", 40); t.add("jar", 70); t.add("jshell", 20); t.add("python", 95);
        System.out.println(t.suggest("ja", 3) + " " + t.suggest("jav", 3) + " " + t.suggest("x", 3) + " " + t.suggest("", 2));
    }
}`, { num: 'C1', sub: 'prefix tree, LeetCode 208', level: 'advanced', explain: '<p>Finding the prefix costs O(length), whatever the number of words. If requests are very frequent, store the top 3 in every node: more memory, no collecting.</p>' })}
${prob('m28-p-calc', 'Calculator with brackets', `<p>Evaluate <code>"2 * (3 + 4) - 10 / 4"</code> with the usual priorities, unary minus, and clear error messages.</p>`, code`
public class Main {
    static class Parser {                                      // one method per priority level
        private final String s; private int i;
        Parser(String s) { this.s = s; }
        static double eval(String s) {
            Parser p = new Parser(s);
            double v = p.sum();
            if (p.peek() != 0) throw p.error("unexpected '" + p.peek() + "'");
            return v;
        }
        private char peek() { while (i < s.length() && s.charAt(i) == ' ') i++; return i < s.length() ? s.charAt(i) : 0; }
        private boolean eat(char c) { if (peek() != c) return false; i++; return true; }
        private IllegalArgumentException error(String m) { return new IllegalArgumentException(m + " at " + i); }
        private double sum() {
            double v = product();
            while (true) { if (eat('+')) v += product(); else if (eat('-')) v -= product(); else return v; }
        }
        private double product() {
            double v = factor();
            while (true) { if (eat('*')) v *= factor(); else if (eat('/')) v /= factor(); else return v; }
        }
        private double factor() {
            if (eat('-')) return -factor();
            if (eat('(')) { double v = sum(); if (!eat(')')) throw error("missing )"); return v; }
            char c = peek();
            int start = i;
            while (i < s.length() && (Character.isDigit(s.charAt(i)) || s.charAt(i) == '.')) i++;
            if (start == i) throw error(c == 0 ? "unexpected end" : "unexpected '" + c + "'");
            return Double.parseDouble(s.substring(start, i));
        }
    }
    public static void main(String[] args) {
        for (String s : new String[]{"2 * (3 + 4) - 10 / 4", "10 - 3 - 2", "-(2 + 3) * -2", "2 * (3", "2 $ 3", "4 +"}) {
            try { System.out.println(s + " = " + Parser.eval(s)); }
            catch (IllegalArgumentException e) { System.out.println(s + " : " + e.getMessage()); }
        }
    }
}`, { num: 'C2', sub: 'recursive descent, LeetCode 772', level: 'advanced', hint: '<p>A sum consists of products, a product of factors, and a factor is a number or a sum in brackets.</p>', explain: '<p>The structure of the methods <b>is</b> the grammar, so priorities come for free. The loops make <code>10 - 3 - 2</code> = 5, from left to right. The other classic solution uses two stacks (shunting-yard).</p>' })}
${prob('m28-p-parking', 'Design a parking lot', `<p>Motorcycles, cars and trucks; spots of three sizes; a vehicle may use a larger spot if necessary. Tickets, a fee per started hour, a clear answer when full.</p>`, code`
import java.time.*;
import java.util.*;

public class Main {
    enum Size { SMALL, MEDIUM, LARGE }
    enum Vehicle {
        MOTORCYCLE(Size.SMALL, 10), CAR(Size.MEDIUM, 30), TRUCK(Size.LARGE, 80);
        final Size needs; final int perHour;
        Vehicle(Size s, int p) { needs = s; perHour = p; }
    }
    record Spot(int number, Size size) { }
    record Ticket(int id, String plate, Vehicle vehicle, Spot spot, Instant start) { }

    static class ParkingLot {
        private final Map<Size, Deque<Spot>> free = new EnumMap<>(Size.class);
        private final Map<Integer, Ticket> active = new HashMap<>();
        private final Set<String> inside = new HashSet<>();
        private final Clock clock; private int nextTicket = 1;
        ParkingLot(Map<Size, Integer> spots, Clock clock) {
            this.clock = clock;
            int number = 1;
            for (Size s : Size.values()) { free.put(s, new ArrayDeque<>()); for (int i = 0; i < spots.getOrDefault(s, 0); i++) free.get(s).add(new Spot(number++, s)); }
        }
        synchronized Optional<Ticket> park(String plate, Vehicle v) {
            if (inside.contains(plate)) throw new IllegalStateException(plate + " is already inside");
            for (Size s : EnumSet.range(v.needs, Size.LARGE)) {                 // the best fit first
                Spot spot = free.get(s).poll();
                if (spot == null) continue;
                Ticket t = new Ticket(nextTicket++, plate, v, spot, clock.instant());
                active.put(t.id(), t); inside.add(plate);
                return Optional.of(t);
            }
            return Optional.empty();
        }
        synchronized int leave(int ticketId) {
            Ticket t = active.remove(ticketId);                                  // a ticket works only once
            if (t == null) throw new IllegalArgumentException("unknown ticket " + ticketId);
            inside.remove(t.plate()); free.get(t.spot().size()).addFirst(t.spot());
            long minutes = Duration.between(t.start(), clock.instant()).toMinutes();
            return (int) Math.max(1, (minutes + 59) / 60) * t.vehicle().perHour;
        }
    }
    static class FakeClock extends Clock {
        Instant now = Instant.EPOCH;
        public Instant instant() { return now; }
        public ZoneId getZone() { return ZoneOffset.UTC; }
        public Clock withZone(ZoneId z) { return this; }
    }
    public static void main(String[] args) {
        FakeClock clock = new FakeClock();
        ParkingLot lot = new ParkingLot(Map.of(Size.SMALL, 1, Size.MEDIUM, 1, Size.LARGE, 1), clock);
        Ticket a = lot.park("A-1", Vehicle.CAR).get();
        Ticket b = lot.park("B-2", Vehicle.CAR).get();
        System.out.println(a.spot() + " " + b.spot() + ", truck: " + lot.park("T-1", Vehicle.TRUCK).isPresent());
        clock.now = clock.now.plus(Duration.ofMinutes(61));
        System.out.println("fee " + lot.leave(b.id()) + ", truck now: " + lot.park("T-1", Vehicle.TRUCK).isPresent());
        try { lot.leave(b.id()); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
        try { lot.park("A-1", Vehicle.CAR); } catch (IllegalStateException e) { System.out.println(e.getMessage()); }
    }
}`, { num: 'C3', sub: 'the classic design interview', level: 'advanced', explain: '<p>Start with the nouns (vehicle, spot, ticket, lot) and the actions (park, leave). Then talk about change: other fees → a <code>FeePolicy</code> interface; several entrances → the methods are synchronized; many floors → a list of lots. Do not build all that at once.</p>' })}
${prob('m28-p-tictac', 'Tic-tac-toe on an n×n board', `<p><code>move(player, row, col)</code> says in O(1) whether that move wins. Refuse illegal moves.</p>`, code`
public class Main {
    static class Game {
        private final int n; private final char[][] board; private final int[] rows, cols;
        private int diag, anti, moves; private char next = 'X'; private boolean over;
        Game(int n) { this.n = n; board = new char[n][n]; rows = new int[n]; cols = new int[n]; }
        String move(char player, int r, int c) {
            if (over) throw new IllegalStateException("game is over");
            if (player != next) throw new IllegalStateException("not your turn, " + player);
            if (r < 0 || c < 0 || r >= n || c >= n || board[r][c] != 0) throw new IllegalArgumentException("bad cell " + r + "," + c);
            board[r][c] = player; moves++; next = player == 'X' ? 'O' : 'X';
            int d = player == 'X' ? 1 : -1;                                     // a full line of X adds up to n, of O to -n
            rows[r] += d; cols[c] += d;
            if (r == c) diag += d;
            if (r + c == n - 1) anti += d;
            int goal = d * n;
            if (rows[r] == goal || cols[c] == goal || diag == goal || anti == goal) { over = true; return player + " wins"; }
            if (moves == n * n) { over = true; return "draw"; }
            return "go on";
        }
    }
    public static void main(String[] args) {
        Game g = new Game(3);
        g.move('X', 0, 2); g.move('O', 0, 0);
        try { g.move('O', 1, 1); } catch (IllegalStateException e) { System.out.println(e.getMessage()); }
        try { g.move('X', 0, 0); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
        g.move('X', 1, 1); g.move('O', 1, 0);
        System.out.println(g.move('X', 2, 0));
        Game d = new Game(3);
        String last = "";
        int[][] m = {{0, 0}, {1, 1}, {0, 1}, {0, 2}, {2, 0}, {1, 0}, {1, 2}, {2, 1}, {2, 2}};
        for (int i = 0; i < 9; i++) last = d.move(i % 2 == 0 ? 'X' : 'O', m[i][0], m[i][1]);
        System.out.println(last);
    }
}`, { num: 'C4', sub: 'LeetCode 348', level: 'medium', hint: '<p>Do you need to look at the whole row to know that it is full of X?</p>', explain: '<p>Check everything <b>before</b> changing anything: a refused move must leave the game as it was.</p>' })}
${prob('m28-p-split', 'Who owes whom?', `<p>Friends pay for shared things. Compute the balances and a short list of payments that settles everything. Not a cent may be lost.</p>`, code`
import java.util.*;

public class Main {
    static final Map<String, Integer> balance = new TreeMap<>();                 // in cents; positive = gets money back
    static void expense(String payer, int cents, String... people) {
        int share = cents / people.length, rest = cents % people.length;
        balance.merge(payer, cents, Integer::sum);
        for (int i = 0; i < people.length; i++) balance.merge(people[i], -(share + (i < rest ? 1 : 0)), Integer::sum);
    }
    static List<String> settle() {
        record P(String name, int cents) { }
        PriorityQueue<P> gets = new PriorityQueue<>(Comparator.comparingInt(P::cents).reversed().thenComparing(P::name));
        PriorityQueue<P> owes = new PriorityQueue<>(gets);
        balance.forEach((n, b) -> { if (b > 0) gets.add(new P(n, b)); else if (b < 0) owes.add(new P(n, -b)); });
        List<String> out = new ArrayList<>();
        while (!gets.isEmpty()) {                                                // largest debt with largest credit
            P g = gets.remove(), o = owes.remove();
            int x = Math.min(g.cents(), o.cents());
            out.add(o.name() + " -> " + g.name() + " " + String.format(Locale.ROOT, "%.2f", x / 100.0));
            if (g.cents() > x) gets.add(new P(g.name(), g.cents() - x));
            if (o.cents() > x) owes.add(new P(o.name(), o.cents() - x));
        }
        return out;
    }
    public static void main(String[] args) {
        expense("Rafi", 10_000, "Rafi", "Mitu", "Abir");
        expense("Mitu", 3_000, "Mitu", "Abir");
        System.out.println(balance + " sum " + balance.values().stream().mapToInt(x -> x).sum());
        System.out.println(settle());
    }
}`, { num: 'C5', sub: 'money, greedy, heaps', level: 'medium', explain: '<p>The sum of all balances is always 0: a good check. Each payment brings at least one person to zero, so n people need at most n − 1 payments. (Finding the true minimum is a hard problem; say so.)</p>' })}
</div>`
      },
      {
        id: 'data', title: 'D · Streams and concurrency',
        html: `<div class="jm-probs">
${prob('m28-p-log', 'Analyse a log with streams', `<p>Lines look like <code>2024-05-01T10:15:30 GET /home 200 35</code> (time, method, path, status, milliseconds). Report the error rate, average time per path, the busiest hour, and the slowest request. Skip broken lines.</p>`, code`
import java.time.*;
import java.util.*;
import java.util.stream.*;
import static java.util.stream.Collectors.*;

public class Main {
    record Hit(LocalDateTime time, String path, int status, int ms) {
        static Stream<Hit> parse(String line) {                         // zero or one result: made for flatMap
            String[] p = line.split(" ");
            try { return p.length == 5 ? Stream.of(new Hit(LocalDateTime.parse(p[0]), p[2], Integer.parseInt(p[3]), Integer.parseInt(p[4]))) : Stream.empty(); }
            catch (DateTimeException | NumberFormatException e) { return Stream.empty(); }
        }
    }
    public static void main(String[] args) {
        List<Hit> hits = Stream.of("2024-05-01T10:15:30 GET /home 200 35", "2024-05-01T10:59:00 GET /buy 500 900", "garbage",
            "2024-05-01T11:00:01 POST /buy 200 300", "2024-05-01T10:20:00 GET /home 200 45", "2024-05-01T11:05:00 GET /home 404 x").flatMap(Hit::parse).toList();
        double errors = hits.stream().collect(averagingInt(h -> h.status() >= 500 ? 1 : 0));
        Map<String, Double> avg = hits.stream().collect(groupingBy(Hit::path, TreeMap::new, averagingInt(Hit::ms)));
        Map.Entry<Integer, Long> busiest = hits.stream().collect(groupingBy(h -> h.time().getHour(), counting()))
            .entrySet().stream().max(Map.Entry.comparingByValue()).orElseThrow();
        System.out.println(hits.size() + " valid, error rate " + errors + ", " + avg);
        System.out.println("busiest hour " + busiest + ", slowest " + hits.stream().max(Comparator.comparingInt(Hit::ms)).map(Hit::path).orElse("-"));
    }
}`, { num: 'D1', sub: 'grouping and parsing', level: 'medium', explain: '<p>An average of ones and zeros is a rate. Parsing into a record first keeps all later steps short. For a real file, use <code>Files.lines</code> and collect everything in one pass (<code>Collectors.teeing</code>).</p>' })}
${prob('m28-p-pool', 'Write your own thread pool', `<p>A fixed number of workers, a bounded queue, <code>submit</code> with a result, and a clean <code>shutdown</code> that finishes accepted tasks. A failing task must not kill its worker.</p>`, code`
import java.util.*;
import java.util.concurrent.*;

public class Main {
    static class MiniPool {
        private static final Runnable STOP = () -> { };                    // poison pill, compared with ==
        private final BlockingQueue<Runnable> queue;
        private final List<Thread> workers = new ArrayList<>();
        private boolean closed;
        MiniPool(int threads, int capacity) {
            queue = new ArrayBlockingQueue<>(capacity);
            for (int i = 0; i < threads; i++) { Thread t = new Thread(this::work, "mini-" + i); workers.add(t); t.start(); }
        }
        private void work() {
            try { for (Runnable r; (r = queue.take()) != STOP; ) r.run(); }
            catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        }
        synchronized <T> Future<T> submit(Callable<T> c) throws InterruptedException {
            if (closed) throw new RejectedExecutionException("pool is closed");
            FutureTask<T> f = new FutureTask<>(c);                         // catches exceptions and keeps them for get()
            queue.put(f);                                                  // waits while full: back-pressure
            return f;
        }
        void shutdown() throws InterruptedException {
            synchronized (this) {
                if (closed) return;
                closed = true;
                for (int i = 0; i < workers.size(); i++) queue.put(STOP);  // after all accepted tasks
            }
            for (Thread t : workers) t.join();
        }
    }
    public static void main(String[] args) throws Exception {
        MiniPool pool = new MiniPool(3, 5);
        List<Future<Integer>> fs = new ArrayList<>();
        for (int i = 1; i <= 50; i++) { int k = i; fs.add(pool.submit(() -> k * k)); }
        Future<Integer> bad = pool.submit(() -> { throw new IllegalStateException("task failed"); });
        Future<Integer> after = pool.submit(() -> 7);
        pool.shutdown();
        int sum = 0;
        for (Future<Integer> f : fs) sum += f.get();
        try { bad.get(); } catch (ExecutionException e) { System.out.println(e.getCause().getMessage()); }
        System.out.println(sum + " " + after.get());
        try { pool.submit(() -> 1); } catch (RejectedExecutionException e) { System.out.println(e.getMessage()); }
    }
}`, { num: 'D2', sub: 'blocking queue + workers', level: 'advanced', explain: '<p>Waiting inside <code>synchronized</code> while the queue is full is safe here only because the workers never need that lock; mention it before the interviewer does. It also means other callers of <code>submit</code> wait too. A task that submits further tasks to a full pool could deadlock: that is true for real pools as well.</p>' })}
${prob('m28-p-crawler', 'Concurrent web crawler', `<p>Start at one page and visit every reachable page of the same site exactly once, in parallel. Stop when nothing is left. (Pages are simulated.)</p>`, code`
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

public class Main {
    static final Map<String, List<String>> WEB = Map.of(
        "a.com/", List.of("a.com/1", "a.com/2", "b.com/"), "a.com/1", List.of("a.com/2", "a.com/"),
        "a.com/2", List.of("a.com/3"), "a.com/3", List.of("a.com/", "a.com/gone"), "b.com/", List.of("a.com/secret"));
    static final AtomicInteger loads = new AtomicInteger();
    static List<String> load(String url) throws InterruptedException {
        loads.incrementAndGet();
        Thread.sleep(20);
        List<String> links = WEB.get(url);
        if (links == null) throw new IllegalStateException("404 " + url);
        return links;
    }
    static Set<String> crawl(String start) {
        String host = start.substring(0, start.indexOf('/') + 1);
        Set<String> seen = ConcurrentHashMap.newKeySet();
        Phaser open = new Phaser(1);                                       // counts unfinished pages, plus us
        try (ExecutorService ex = Executors.newVirtualThreadPerTaskExecutor()) {
            visit(start, host, seen, ex, open);
            open.arriveAndAwaitAdvance();                                  // until every page is done
        }
        return new TreeSet<>(seen);
    }
    private static void visit(String url, String host, Set<String> seen, ExecutorService ex, Phaser open) {
        if (!url.startsWith(host) || !seen.add(url)) return;               // check and mark in ONE atomic step
        open.register();                                                   // before the task starts, never inside it
        ex.submit(() -> {
            try { for (String next : load(url)) visit(next, host, seen, ex, open); }
            catch (IllegalStateException | InterruptedException e) { System.out.println("skipped: " + e.getMessage()); }
            finally { open.arriveAndDeregister(); }
        });
    }
    public static void main(String[] args) {
        System.out.println(crawl("a.com/") + ", loads " + loads);
    }
}`, { num: 'D3', sub: 'LeetCode 1242', level: 'advanced', hint: '<p>Two questions: how do you avoid visiting a page twice, and how do you know that you are finished?</p>', explain: '<p>“Queue empty” does not mean finished: a running task may add more. So count open tasks. A task registers its children <b>before</b> it reports itself done, so the count cannot reach zero too early. A real crawler also needs a limit per site, timeouts, and respect for robots.txt.</p>' })}
${prob('m28-p-limit', 'Rate limiter (token bucket)', `<p>Each user may send 3 requests at once, and gets one more every second. Thread-safe and testable.</p>`, code`
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;

public class Main {
    static class RateLimiter {
        private static final class Bucket { double tokens; long last; Bucket(double t, long l) { tokens = t; last = l; } }
        private final double capacity, perNano; private final LongSupplier nanos;
        private final ConcurrentMap<String, Bucket> buckets = new ConcurrentHashMap<>();
        RateLimiter(int capacity, double perSecond, LongSupplier nanos) { this.capacity = capacity; perNano = perSecond / 1e9; this.nanos = nanos; }
        boolean allow(String user) {
            Bucket b = buckets.computeIfAbsent(user, u -> new Bucket(capacity, nanos.getAsLong()));
            synchronized (b) {                                              // one lock per user, not one for all
                long now = nanos.getAsLong();
                b.tokens = Math.min(capacity, b.tokens + (now - b.last) * perNano);   // refill only when asked
                b.last = now;
                if (b.tokens < 1) return false;
                b.tokens--;
                return true;
            }
        }
    }
    public static void main(String[] args) throws Exception {
        AtomicLong time = new AtomicLong();
        RateLimiter r = new RateLimiter(3, 1, time::get);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 5; i++) sb.append(r.allow("rafi") ? "yes " : "no ");
        time.addAndGet(2_000_000_000L);
        sb.append("| 2 s later: ");
        for (int i = 0; i < 3; i++) sb.append(r.allow("rafi") ? "yes " : "no ");
        System.out.println(sb + "| other user: " + r.allow("mitu"));

        AtomicInteger ok = new AtomicInteger();
        try (ExecutorService ex = Executors.newFixedThreadPool(8)) { for (int i = 0; i < 1000; i++) ex.submit(() -> { if (r.allow("tania")) ok.incrementAndGet(); }); }
        System.out.println("1000 parallel requests, allowed: " + ok);
    }
}`, { num: 'D4', sub: 'system design in small', level: 'advanced', explain: '<p>No background thread is needed: the tokens are calculated from the time that has passed. The clock is passed in, so the test is exact. The map grows with every user; a real service removes old buckets. With several servers, the counters move to a shared store such as Redis.</p>' })}
${prob('m28-p-philo', 'Dining philosophers', `<p>Five philosophers, five forks, and each needs two to eat. No deadlock, and everyone eats 1000 times.</p>`, code`
import java.util.concurrent.locks.*;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        int n = 5, meals = 1000;
        Lock[] fork = new Lock[n];
        for (int i = 0; i < n; i++) fork[i] = new ReentrantLock();
        int[] eaten = new int[n];
        Thread[] ts = new Thread[n];
        for (int p = 0; p < n; p++) {
            int me = p, first = Math.min(p, (p + 1) % n), second = Math.max(p, (p + 1) % n);    // always the lower number first
            ts[p] = new Thread(() -> {
                for (int k = 0; k < meals; k++) {
                    fork[first].lock();
                    try {
                        fork[second].lock();
                        try { eaten[me]++; } finally { fork[second].unlock(); }
                    } finally { fork[first].unlock(); }
                }
            });
            ts[p].start();
        }
        for (Thread t : ts) t.join();
        System.out.println(java.util.Arrays.toString(eaten));
    }
}`, { num: 'D5', sub: 'deadlock avoidance, LeetCode 1226', level: 'medium', explain: '<p>If everyone took the left fork first, all could hold one and wait forever. With numbered forks, the last philosopher reaches for them the other way round, which breaks the circle. Another solution: let at most four sit down (a Semaphore).</p>' })}
</div>`
      },
      {
        id: 'plan', title: 'A four-week plan',
        html: `<div class="table-wrap"><table><tr><th>Week</th><th>Topics</th><th>Every day</th></tr>
<tr><td>1</td><td>Modules 2–6: language, arrays, strings</td><td>2 problems from ${L('05', 'M5')} and ${L('06', 'M6')}, plus their drills</td></tr>
<tr><td>2</td><td>Modules 7–12: OOP, exceptions, generics</td><td>1 problem, and 10 interview questions <b>out loud</b></td></tr>
<tr><td>3</td><td>Modules 13–18: collections, streams, modern Java</td><td>2 problems; HashMap explained from memory every second day</td></tr>
<tr><td>4</td><td>Modules 19–27, and this page</td><td>1 problem with a timer, 1 design problem, all 30 traps on the <a href="#/mastery">roadmap</a></td></tr></table></div>
${tip('Before the interview', `<p>Prepare two projects you can talk about for five minutes: the problem, your part, one hard decision, and what you would change. Prepare three questions for them. And if you do not know something, say so, then say how you would find out.</p>`)}`
      },
      {
        id: 'interview', title: '🎤 Questions about your solutions',
        html: `${iq('What is the complexity of your solution? Can it be better?', `<p>Name time and extra memory, and what n is. Then argue about a lower limit: “every element must be read at least once, so O(n) cannot be beaten”.</p>`)}
${iq('BFS or DFS?', `<p>BFS for shortest ways without weights and level by level; it needs memory for a whole level. DFS for “is there a way”, cycles, topological order and backtracking; it needs memory for one path.</p>`)}
${iq('How do you recognise dynamic programming?', `<p>The question asks for a best value or a count, choices lead to smaller versions of the same problem, and the same small problems come up again and again. Start with the recursive solution, add a cache, and turn it into a table if needed.</p>`)}
${iq('How did you test this?', `<p>The given example, empty and one-element input, duplicates, negative and very large values. For harder code: compare with a simple slow solution on random input, as in A1 and A3.</p>`)}`
      },
      {
        id: 'checklist', title: '✅ You have finished the roadmap when you can…',
        html: `<ul><li>Name the right pattern for a new problem within three minutes.</li>
<li>Write merge sort, BFS, binary search and a coin-change table without help.</li>
<li>Design a parking lot while talking about what may change.</li>
<li>Explain how a concurrent program knows that it is finished.</li>
<li>State the complexity of everything you write.</li>
<li>Solve every problem on this page a second time, from an empty file.</li></ul>
<p>Go back to the <a href="#/mastery">roadmap</a> and tick off what you really know.</p>
${J.doneButton('jm-28')}`
      }
    ]
  });
})();

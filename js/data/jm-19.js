// Java Mastery · Module 19: thread fundamentals.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm19a = { q: '<p>What happens when you call <code>t.run()</code> instead of <code>t.start()</code>?</p>', opts: ['the same thing', 'the code runs in the current thread, like any method call', 'a compile error', 'an IllegalThreadStateException'], ans: 1, why: '<p><code>start()</code> asks the JVM to create a new thread, which then calls <code>run()</code>. Calling <code>run()</code> yourself is an ordinary method call: no new thread, no concurrency.</p>' };
  Qz.jm19b = { q: '<p>A thread is waiting to enter a <code>synchronized</code> block that another thread holds. Its state is…</p>', opts: ['WAITING', 'BLOCKED', 'TIMED_WAITING', 'RUNNABLE'], ans: 1, why: '<p>BLOCKED means exactly one thing: waiting for a monitor (a <code>synchronized</code> lock). WAITING is for <code>wait()</code>, <code>join()</code> and <code>park()</code>. A thread waiting for a <code>ReentrantLock</code> is WAITING, not BLOCKED, because that lock uses <code>park()</code>.</p>' };
  Qz.jm19c = { q: '<p>What does <code>t.interrupt()</code> do to a thread that is busy calculating in a loop?</p>', opts: ['stops it at once', 'throws InterruptedException inside the loop', 'only sets a flag that the loop must check', 'nothing at all'], ans: 2, why: '<p>Interruption is a polite request. Only methods that wait (<code>sleep</code>, <code>wait</code>, <code>join</code>, queue operations) react with an exception. A calculating thread has to look at <code>Thread.currentThread().isInterrupted()</code> itself.</p>' };

  page('jm-19', {
    title: 'Module 19 · Thread fundamentals',
    intro: `<p>A <b>process</b> is a running program with its own memory. A <b>thread</b> is one line of execution inside it. Threads share the heap, but each has its own stack. That one sentence explains both why threads are useful (sharing is easy) and why they are dangerous (sharing is easy).</p>
${note('By the end you can explain', `<ul><li>the ways to create a thread, and which to prefer</li><li>start vs run, and why a thread starts only once</li><li>the six states and what moves a thread between them</li><li>sleep, join, interrupt, and how to stop a thread properly</li><li>daemon threads</li><li>race conditions: why <code>count++</code> is broken</li></ul>`)}`,
    sections: [
      {
        id: 'create', title: 'Creating threads',
        html: `<div class="table-wrap"><table><tr><th></th><th>Runnable</th><th>Callable&lt;V&gt;</th><th>extends Thread</th></tr>
<tr><td>Method</td><td><code>void run()</code></td><td><code>V call() throws Exception</code></td><td><code>void run()</code></td></tr>
<tr><td>Returns a result</td><td>no</td><td><b>yes</b>, through a Future</td><td>no</td></tr>
<tr><td>Checked exceptions</td><td>no</td><td><b>yes</b></td><td>no</td></tr>
<tr><td>Can extend another class</td><td>yes</td><td>yes</td><td>no</td></tr>
<tr><td>Works with thread pools</td><td>yes</td><td>yes</td><td>only as a Runnable</td></tr></table></div>
<p>Prefer Runnable or Callable: the <b>task</b> is then separate from the <b>worker</b> that runs it. In real applications you rarely write <code>new Thread</code>; you give tasks to an executor (Module 20).</p>
${run('m19-create', code`
import java.util.concurrent.*;

public class Main {
    static class Worker extends Thread {
        @Override public void run() { System.out.println("1 subclass in " + getName()); }
    }
    public static void main(String[] args) throws Exception {
        Thread a = new Worker();
        a.setName("worker-a");
        a.start(); a.join();                                   // join: wait until it has finished
        Thread b = new Thread(() -> System.out.println("2 Runnable in " + Thread.currentThread().getName()), "worker-b");
        b.start(); b.join();
        FutureTask<Integer> task = new FutureTask<>(() -> 6 * 7);   // wraps a Callable
        new Thread(task).start();
        System.out.println("3 Callable gave " + task.get());        // get() waits for the result
        Thread v = Thread.ofVirtual().start(() -> System.out.println("4 virtual, daemon: " + Thread.currentThread().isDaemon()));
        v.join();
        System.out.println("main is just a thread too: " + Thread.currentThread().getName());
    }
}`, { note: '<p>Give threads names. In a log or a thread dump, “payment-worker-3” helps and “Thread-17” does not.</p>' })}
<div data-widget="quiz" data-id="jm19a"></div>
${predict('m19-run', code`
public class Main {
    public static void main(String[] args) throws Exception {
        Thread t = new Thread(() -> System.out.println("in " + Thread.currentThread().getName()), "T");
        t.run();
        t.start();
        t.join();
        try { t.start(); }
        catch (IllegalThreadStateException e) { System.out.println("cannot start twice, state " + t.getState()); }
        Thread both = new Thread(() -> System.out.println("runnable")) {
            @Override public void run() { System.out.println("overridden"); }
        };
        both.start(); both.join();
    }
}`, '<p><code>run()</code> runs in main. A thread can be started only once, even after it has finished: create a new one. In the last case the subclass replaces <code>Thread.run()</code>, which is the method that would have called the Runnable, so the Runnable never runs.</p>')}`
      },
      {
        id: 'states', title: 'The six states',
        html: `<pre class="out diagram">NEW ── start() ──► RUNNABLE ── run() ends ──► TERMINATED
                     ▲  │
                     │  ▼
      BLOCKED  /  WAITING  /  TIMED_WAITING</pre>
<div class="table-wrap"><table><tr><th>State</th><th>How a thread gets in</th><th>How it gets out</th></tr>
<tr><td><b>BLOCKED</b></td><td>wants a <code>synchronized</code> lock that is taken</td><td>the lock becomes free</td></tr>
<tr><td><b>WAITING</b></td><td><code>wait()</code>, <code>join()</code>, <code>park()</code></td><td><code>notify</code>, the other thread ends, <code>unpark</code>, or an interrupt</td></tr>
<tr><td><b>TIMED_WAITING</b></td><td><code>sleep(ms)</code>, <code>wait(ms)</code>, <code>join(ms)</code></td><td>the same, or the time is over</td></tr></table></div>
<ul><li><b>RUNNABLE</b> covers both “running on a core” and “ready, waiting for a core”. Java does not tell you which. A thread reading from a socket the classic way also shows as RUNNABLE.</li>
<li><b>BLOCKED</b>: waiting for a <code>synchronized</code> lock.</li>
<li><b>WAITING</b>: waiting for another thread to do something, with no time limit.</li></ul>
${run('m19-states', code`
import java.util.concurrent.*;

public class Main {
    static volatile boolean go;
    static String until(Thread t, Thread.State s) throws InterruptedException {
        while (t.getState() != s) Thread.sleep(1);
        return s.toString();
    }
    public static void main(String[] args) throws Exception {
        Object lock = new Object();
        CountDownLatch latch = new CountDownLatch(1);
        Thread t = new Thread(() -> {
            while (!go) Thread.onSpinWait();
            try {
                Thread.sleep(200);
                synchronized (lock) { }
                latch.await();
            } catch (InterruptedException e) { }
        });
        System.out.println(t.getState());
        t.start();
        System.out.println(until(t, Thread.State.RUNNABLE) + "       busy loop");
        synchronized (lock) {
            go = true;
            System.out.println(until(t, Thread.State.TIMED_WAITING) + "  sleep");
            System.out.println(until(t, Thread.State.BLOCKED) + "        main holds the lock");
        }
        System.out.println(until(t, Thread.State.WAITING) + "        latch");
        latch.countDown();
        t.join();
        System.out.println(t.getState());
    }
}`)}
<div data-widget="quiz" data-id="jm19b"></div>`
      },
      {
        id: 'control', title: 'sleep, join, interrupt, daemon',
        html: `<ul><li><b><code>Thread.sleep(ms)</code></b> pauses the <b>current</b> thread, for at least that time. It keeps every lock it holds. It is static: <code>other.sleep(100)</code> compiles, but puts <i>you</i> to sleep.</li>
<li><b><code>t.join()</code></b> waits until t has finished. After it, you safely see everything t wrote.</li>
<li><b><code>Thread.yield()</code></b> and <b>priorities</b> are only hints. Never use them for correctness.</li>
<li><b><code>t.interrupt()</code></b> asks t to stop.</li></ul>
<div data-widget="quiz" data-id="jm19c"></div>
${run('m19-interrupt', code`
public class Main {
    public static void main(String[] args) throws Exception {
        Thread sleeper = new Thread(() -> {
            try { Thread.sleep(60_000); }
            catch (InterruptedException e) {
                System.out.println("woken up, flag is now " + Thread.currentThread().isInterrupted());
                Thread.currentThread().interrupt();                 // put it back for the code above us
                System.out.println("restored: " + Thread.currentThread().isInterrupted());
            }
        });
        sleeper.start();
        sleeper.interrupt();
        sleeper.join();

        Thread busy = new Thread(() -> {
            long n = 0;
            while (!Thread.currentThread().isInterrupted()) n++;     // must check by itself
            System.out.println("busy loop stopped cleanly");
        });
        busy.start();
        busy.interrupt();
        busy.join();

        Thread.currentThread().interrupt();
        System.out.println(Thread.interrupted() + " " + Thread.interrupted());   // reads AND clears
    }
}`, { note: '<p>Throwing InterruptedException <b>clears</b> the flag. If you catch it and carry on, the request is lost.</p>' })}
${trap('The empty catch block', `<p><code>catch (InterruptedException e) { }</code> is one of the most common mistakes in Java code. The thread was asked to stop and you threw the request away, so pools cannot shut down. Either declare <code>throws InterruptedException</code>, or call <code>Thread.currentThread().interrupt()</code> and return.</p>`)}
<h3>Daemon threads</h3>
<p>The JVM exits when the last <b>non-daemon</b> thread ends. Daemon threads (such as the garbage collector’s) are then simply cut off: not even their <code>finally</code> blocks run. Never let a daemon thread write files. Call <code>setDaemon(true)</code> <b>before</b> <code>start()</code>. A new thread inherits the setting from its creator. Virtual threads are always daemon.</p>
${run('m19-daemon', code`
public class Main {
    public static void main(String[] args) throws Exception {
        Thread d = new Thread(() -> {
            try { Thread.sleep(30_000); System.out.println("never printed"); }
            catch (InterruptedException e) { }
            finally { System.out.println("never printed either"); }
        });
        d.setDaemon(true);
        d.start();
        try { d.setDaemon(false); } catch (IllegalThreadStateException e) { System.out.println("too late to change"); }
        d.join(50);                                   // wait at most 50 ms
        System.out.println("still alive: " + d.isAlive() + ", main ends now");
    }
}`)}
${run('m19-exc', code`
public class Main {
    public static void main(String[] args) throws Exception {
        Thread t = new Thread(() -> { throw new IllegalStateException("boom"); }, "T");
        t.setUncaughtExceptionHandler((th, e) -> System.out.println(th.getName() + " died: " + e.getMessage()));
        try { t.start(); }
        catch (IllegalStateException e) { System.out.println("never here"); }
        t.join();
        System.out.println("main goes on");
    }
}`, { note: '<p>An exception ends only its own thread. A try/catch around <code>start()</code> cannot catch it, because it happens on another stack.</p>' })}`
      },
      {
        id: 'race', title: 'Race conditions',
        html: `<p><code>count++</code> looks like one step. It is three: <b>read</b>, <b>add</b>, <b>write</b>. Two threads can interleave them:</p>
<div class="table-wrap"><table><tr><th>Time</th><th>Thread A</th><th>Thread B</th><th>count</th></tr>
<tr><td>1</td><td>reads 0</td><td></td><td>0</td></tr>
<tr><td>2</td><td></td><td>reads 0</td><td>0</td></tr>
<tr><td>3</td><td>writes 1</td><td></td><td>1</td></tr>
<tr><td>4</td><td></td><td>writes 1</td><td><b>1</b>, one update lost</td></tr></table></div>
${run('m19-race', code`
import java.util.concurrent.*;

public class Main {
    static int count;
    static final Object LOCK = new Object();
    static void unsafe(CountDownLatch bothHaveRead) {
        int read = count;                              // step 1
        bothHaveRead.countDown();
        try { bothHaveRead.await(); } catch (InterruptedException e) { return; }
        count = read + 1;                              // steps 2 and 3, with an old value
    }
    static void inTwoThreads(Runnable r) throws InterruptedException {
        Thread a = new Thread(r), b = new Thread(r);
        a.start(); b.start(); a.join(); b.join();
    }
    public static void main(String[] args) throws InterruptedException {
        CountDownLatch latch = new CountDownLatch(2);
        inTwoThreads(() -> unsafe(latch));
        System.out.println("two increments, forced bad timing: " + count);
        count = 0;
        inTwoThreads(() -> { for (int i = 0; i < 100_000; i++) synchronized (LOCK) { count++; } });
        System.out.println("200000 increments with a lock: " + count);
    }
}`, { note: '<p>Here the latch forces the bad timing, so you can see it every time. In real code it happens rarely and at random, which is why these bugs survive testing. Try it: remove <code>synchronized</code> from the second part and run it a few times.</p>' })}
<ul><li><b>Race condition:</b> the result depends on timing.</li><li><b>Data race:</b> two threads access the same variable, at least one writes, and nothing orders them (no lock, no volatile).</li><li><b>Critical section:</b> the code that only one thread may run at a time.</li></ul>
<p>Two classic shapes: <b>read-modify-write</b> (<code>count++</code>) and <b>check-then-act</b> (<code>if (!map.containsKey(k)) map.put(k, v)</code>).</p>
${tip('Three ways to be safe', `<ol><li><b>Do not share.</b> Local variables live on each thread’s own stack and are always safe (the objects they point to may not be).</li><li><b>Do not change.</b> Immutable objects can be shared freely.</li><li><b>Synchronise</b> every access, reads included: locks, atomics, concurrent collections (Module 20).</li></ol><p>Try them in this order.</p>`)}`
      },
      {
        id: 'drills', title: '🎯 Drills: predict the output', html: `<p>Write the output on paper first. Then open the answer.</p>
${predict('m19-d1', code`
public class Main {
    public static void main(String[] args) throws Exception {
        Thread t = new Thread(() -> System.out.println("run"));
        t.join();
        System.out.println("join returned, alive " + t.isAlive());
        t.start(); t.join();
        System.out.println(t.isAlive() + " " + t.getState());
        Thread.currentThread().interrupt();
        try { Thread.sleep(10_000); System.out.println("slept"); }
        catch (InterruptedException e) { System.out.println("no sleep at all, flag " + Thread.currentThread().isInterrupted()); }
    }
}`, '<p>Joining a thread that has not started returns at once, because it is not alive: a silent bug. If the interrupt flag is already set, <code>sleep</code> throws immediately and clears it.</p>')}
${predict('m19-d2', code`
public class Main {
    static int shared = 0;
    static void work(int[] box) { int local = 0; local++; box[0]++; shared++; System.out.print(local + "" + box[0] + shared + " "); }
    public static void main(String[] args) throws Exception {
        int[] common = {0};
        for (int i = 0; i < 3; i++) {
            Thread t = new Thread(() -> work(common));
            t.start();
            t.join();
        }
        Thread u = new Thread(() -> work(new int[1]));
        u.start(); u.join();
        System.out.println();
    }
}`, '<p>Each call has its own <code>local</code>, always 1. The array lives on the heap and is shared by the first three threads; the last one gets its own. The static field is shared by all. Start followed directly by join means one after another, so there is no race here, and no parallelism either.</p>')}
${predict('m19-d3', code`
public class Main {
    public static void main(String[] args) throws Exception {
        Thread child = new Thread(() -> {
            try { System.out.println("in " + Thread.currentThread().getName()); throw new RuntimeException("x"); }
            finally { System.out.println("finally runs"); }
        }, "child");
        child.setUncaughtExceptionHandler((t, e) -> System.out.println("handler in " + Thread.currentThread().getName()));
        child.start();
        child.join();
        System.out.println("main ends normally, child " + child.getState());
    }
}`, '<p>The exception ends the child, after its finally block. The handler runs <b>in the dying thread</b>. <code>join</code> does not pass the exception on: main learns nothing. With a Future, <code>get()</code> would have reported it.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('Process vs thread?', `<p>A process has its own memory and is isolated by the operating system. Threads live in one process and share its heap and class data; each has its own stack and program counter. Threads are cheaper to create and to communicate with, but one can corrupt data for all.</p>`)}
${iq('Runnable vs Thread? Runnable vs Callable?', `<p>Runnable is a task, Thread is the worker. Implementing Runnable leaves your class free to extend something else, and lets pools run it. Callable returns a value and may throw checked exceptions; you get both through <code>Future.get()</code>.</p>`)}
${iq('start() vs run()? Can you start a thread twice?', `<p><code>start()</code> creates a new thread that calls <code>run()</code>. <code>run()</code> alone is a normal call. A second <code>start()</code> throws IllegalThreadStateException.</p>`)}
${iq('Name the thread states. BLOCKED vs WAITING?', `<p>NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED. BLOCKED waits for a monitor and continues by itself once it is free. WAITING needs another thread to act: notify, finish, or unpark.</p>`)}
${iq('How do you stop a thread?', `<p>You ask it: <code>interrupt()</code>, or a volatile flag. The thread checks and leaves cleanly. <code>Thread.stop()</code> could leave objects half changed, was deprecated for decades, and since Java 20 only throws UnsupportedOperationException.</p>`, ['Why is interrupt better than a flag? (It also wakes sleeping and waiting threads.)', 'What do you do in catch (InterruptedException)?'])}
${iq('What is a daemon thread?', `<p>A background thread that does not keep the JVM alive. When only daemon threads are left, the JVM exits without running their finally blocks.</p>`)}
${iq('What is a race condition? How do you fix one?', `<p>Correctness depends on the timing of threads, for example a lost update in <code>count++</code>. Fix it by not sharing, by immutability, or by making the whole sequence atomic with a lock or an atomic class.</p>`)}
${iq('How many threads should a program use?', `<p>For calculation: about the number of cores (<code>Runtime.getRuntime().availableProcessors()</code>). For work that mostly waits: more, roughly cores × (1 + wait time / compute time), or virtual threads. Then measure. Too many threads cost memory and context switches.</p>`)}
${iq('How does thread T3 run after T1 and T2 have finished?', `<p><code>t1.join(); t2.join(); t3.start();</code>, or a CountDownLatch, or CompletableFuture.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m19-p-sum', 'Parallel sum without shared state', `<p>Sum a large array with n threads. Each works on its own part and stores only its own result. No locks.</p>`, code`
public class Main {
    static long sum(int[] a, int threads) throws InterruptedException {
        long[] part = new long[threads];
        Thread[] ts = new Thread[threads];
        for (int t = 0; t < threads; t++) {
            int id = t;
            int from = (int) ((long) a.length * t / threads), to = (int) ((long) a.length * (t + 1) / threads);
            ts[t] = new Thread(() -> {
                long s = 0;                                  // local: nobody else sees it
                for (int i = from; i < to; i++) s += a[i];
                part[id] = s;                                // one write, to our own slot
            });
            ts[t].start();
        }
        long total = 0;
        for (int t = 0; t < threads; t++) { ts[t].join(); total += part[t]; }
        return total;
    }
    public static void main(String[] args) throws InterruptedException {
        int[] a = new int[1_000_003];
        for (int i = 0; i < a.length; i++) a[i] = i % 10;
        System.out.println(sum(a, 1) + " " + sum(a, 4) + " " + sum(a, 7) + " " + sum(new int[]{5}, 3));
    }
}`, { num: 'P1', sub: 'split, work alone, combine', level: 'medium', hint: '<p>Start all threads first, then join all. If you join inside the first loop, they run one after another.</p>', explain: '<p>The <code>long</code> casts avoid overflow in <code>length * t</code>, and this formula covers every element even when the length does not divide evenly. <code>join()</code> guarantees that main sees each result.</p>' })}
${prob('m19-p-order', 'Print in order', `<p>Three threads print “first”, “second”, “third”. They may be <b>started</b> in any order, but the output must always be in order.</p>`, code`
import java.util.concurrent.*;

public class Main {
    static final CountDownLatch oneDone = new CountDownLatch(1), twoDone = new CountDownLatch(1);
    static void await(CountDownLatch l) {
        try { l.await(); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
    }
    public static void main(String[] args) throws InterruptedException {
        Thread c = new Thread(() -> { await(twoDone); System.out.println("third"); });
        Thread b = new Thread(() -> { await(oneDone); System.out.println("second"); twoDone.countDown(); });
        Thread a = new Thread(() -> { System.out.println("first"); oneDone.countDown(); });
        c.start(); b.start(); a.start();
        c.join();
        System.out.println("done");
    }
}`, { num: 'P2', sub: 'signals between threads, LeetCode 1114', level: 'medium', explain: '<p>A latch works whether the signal comes before or after the wait. Using <code>sleep</code> to get the order right is always wrong: it only makes the bug less frequent.</p>' })}
${prob('m19-p-stop', 'A worker that stops cleanly', `<p>Write a <code>Worker</code> with <code>start()</code> and <code>stop()</code>. It repeats a job with a pause between rounds. <code>stop()</code> must take effect at once, even during the pause, and must return only when the worker has cleaned up.</p>`, code`
class Worker {
    private final Runnable job;
    private final Thread thread = new Thread(this::loop, "worker");
    Worker(Runnable job) { this.job = job; }
    void start() { thread.start(); }
    private void loop() {
        try {
            while (!Thread.currentThread().isInterrupted()) {
                job.run();
                Thread.sleep(60_000);                       // the pause; an interrupt ends it
            }
        } catch (InterruptedException e) {
            // asked to stop: fall through to the clean-up
        } finally {
            System.out.println("clean-up done");
        }
    }
    void stop() throws InterruptedException { thread.interrupt(); thread.join(); }
    boolean running() { return thread.isAlive(); }
}
public class Main {
    public static void main(String[] args) throws InterruptedException {
        java.util.concurrent.CountDownLatch ran = new java.util.concurrent.CountDownLatch(1);
        Worker w = new Worker(() -> { System.out.println("job"); ran.countDown(); });
        w.start();
        ran.await();
        long t0 = System.nanoTime();
        w.stop();
        System.out.println("running: " + w.running() + ", stopped quickly: " + (System.nanoTime() - t0 < 5_000_000_000L));
    }
}`, { num: 'P3', sub: 'interrupt + join', level: 'medium', explain: '<p>Swallowing the exception is fine here because we own the thread and it ends right away. With only a boolean flag, <code>stop()</code> would have to wait up to a minute for the sleep to finish.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Create a thread in four ways and say which you would use.</li>
<li>Draw the state diagram from memory.</li>
<li>Explain what <code>interrupt()</code> does in a sleeping and in a calculating thread.</li>
<li>Say what is wrong with an empty <code>catch (InterruptedException e)</code>.</li>
<li>Show the lost update in <code>count++</code> step by step.</li>
<li>Name the three ways to be thread-safe, in order of preference.</li></ul>
${J.doneButton('jm-19')}`
      }
    ]
  });
})();

// Java Mastery · Module 20: advanced concurrency.
(function () {
  const { code, page } = OOP;
  const J = OOP.JM;
  const { run, predict, iq, prob, trap, tip, note, c } = J;
  const Qz = OOP.Widgets.quizzes;

  Qz.jm20a = { q: '<p><code>volatile int count;</code> Two threads each run <code>count++</code> 1000 times. The final value is…</p>', opts: ['always 2000', 'at most 2000, possibly less', 'always less than 2000', 'a compile error'], ans: 1, why: '<p>volatile makes each single read and write visible, but <code>count++</code> is a read <b>and</b> a write. Another thread can act in between. Use AtomicInteger or a lock.</p>' };
  Qz.jm20b = { q: '<p>Thread A is inside <code>synchronized void f()</code> on an object. Can thread B run <code>static synchronized void g()</code> of the same class at that moment?</p>', opts: ['yes, the locks are different', 'no, both lock the object', 'no, both lock the class', 'only if g is final'], ans: 0, why: '<p>An instance method locks <code>this</code>; a static one locks the <code>Class</code> object. If both change the same static field, it is <b>not</b> protected.</p>' };
  Qz.jm20c = { q: '<p>A ThreadPoolExecutor has core size 2, maximum size 10 and an <b>unbounded</b> queue. 100 long tasks arrive. How many threads run?</p>', opts: ['100', '10', '2', '12'], ans: 2, why: '<p>Extra threads above the core size are created only when the queue is <b>full</b>. An unbounded queue never is, so the maximum size has no effect.</p>' };
  Qz.jm20d = { q: '<p>Why must <code>wait()</code> be called in a <code>while</code> loop rather than an <code>if</code>?</p>', opts: ['for speed', 'the condition may be false again when the thread continues', 'an if does not compile', 'to release the lock'], ans: 1, why: '<p>Between the notify and getting the lock back, another thread may have taken the item. A thread can also wake up without any notify (“spurious wakeup”). So check again.</p>' };

  page('jm-20', {
    title: 'Module 20 · Advanced concurrency',
    intro: `<p>This is the module that separates candidates. Four of the roadmap’s classic traps are answered here: sleep vs wait, volatile, deadlock, and happens-before.</p>
${note('By the end you can explain', `<ul><li>what <code>synchronized</code> locks, and its two effects</li><li>volatile: what it guarantees and what it does not</li><li>the Java Memory Model and happens-before</li><li>atomics and compare-and-swap</li><li>wait/notify, and sleep vs wait</li><li>explicit locks, deadlock and how to prevent it</li><li>thread pools, CompletableFuture, latches, barriers, semaphores</li></ul>`)}`,
    sections: [
      {
        id: 'sync', title: 'synchronized',
        html: `<p>Every object has a <b>monitor</b> (an intrinsic lock). <code>synchronized (obj) { … }</code> takes it at the start and releases it at the end, also after an exception. It gives <b>two</b> things:</p>
<ol><li><b>Mutual exclusion:</b> one thread at a time.</li><li><b>Visibility:</b> whoever takes the lock next sees everything written before it was released.</li></ol>
<div class="table-wrap"><table><tr><th>Form</th><th>Locks</th></tr><tr><td><code>synchronized void f()</code></td><td><code>this</code></td></tr><tr><td><code>static synchronized void g()</code></td><td>the <code>Class</code> object</td></tr><tr><td><code>synchronized (lock) { }</code></td><td>the object you choose</td></tr></table></div>
<div data-widget="quiz" data-id="jm20b"></div>
${run('m20-sync', code`
public class Main {
    synchronized void outer() {
        System.out.println("outer holds this: " + Thread.holdsLock(this) + ", the class: " + Thread.holdsLock(Main.class));
        inner();                                      // reentrant: the same thread may enter again
    }
    synchronized void inner() { System.out.println("inner entered too"); }
    static synchronized void g() { System.out.println("static holds the class: " + Thread.holdsLock(Main.class)); }
    public static void main(String[] args) {
        Main m = new Main();
        m.outer();
        g();
        try { synchronized (m) { throw new RuntimeException("x"); } }
        catch (RuntimeException e) { System.out.println("released after an exception: " + !Thread.holdsLock(m)); }
    }
}`)}
${tip('Choosing a lock object', `<p>Use <code>private final Object lock = new Object();</code>. <b>Private</b>, so outside code cannot lock it and block you. <b>Final</b>, because if the field changes, two threads lock two different objects. Never lock on a String literal or a boxed Integer: they are shared by unrelated code. Keep the block short, and guard <b>all</b> accesses to the same data with the <b>same</b> lock, including reads.</p>`)}`
      },
      {
        id: 'jmm', title: 'volatile and the Java Memory Model',
        html: `<p>For speed, the compiler and the processor may keep values in registers and reorder instructions. One thread never notices. Other threads can. The <b>Java Memory Model</b> (JMM) defines when one thread is <b>guaranteed</b> to see what another wrote.</p>
${run('m20-volatile', code`
public class Main {
    static volatile boolean stop;                     // remove volatile and try again
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {
            long n = 0;
            while (!stop) n++;
            System.out.println("worker saw stop");
        });
        t.setDaemon(true);
        t.start();
        Thread.sleep(500);
        stop = true;
        t.join(3000);
        System.out.println("still looping: " + t.isAlive());
    }
}`, { note: '<p>Tested <b>without</b> <code>volatile</code>, three runs on Java 21: the worker never saw the change and was still looping after 3 seconds, every time. The JIT compiler had moved the read out of the loop, which it may do because nothing says another thread writes the field. That result is typical, not guaranteed.</p>' })}
${note('Trap: what does volatile guarantee, and what not?', `<ul><li><b>Yes: visibility.</b> A read sees the latest write to that variable.</li><li><b>Yes: ordering.</b> Everything written before the volatile write is visible to a thread that reads the new value.</li><li><b>Yes:</b> reads and writes of <code>long</code> and <code>double</code> are atomic. (Without volatile, the specification allows them in two halves.)</li><li><b>No: atomicity of several steps.</b> <code>count++</code> and check-then-act stay broken.</li><li><b>No: the contents of an array or object.</b> <code>volatile int[] a</code> covers the reference, not <code>a[0]</code>.</li></ul><p>Good uses: a stop flag, or publishing a finished immutable object. One writer, many readers.</p>`)}
<div data-widget="quiz" data-id="jm20a"></div>
${note('Trap: what is happens-before?', `<p>A relation between two actions. If A <b>happens-before</b> B, then B is guaranteed to see the effects of A. Without it, there is no guarantee, whatever the clock says. The main rules:</p>
<ol><li>In one thread, each action happens-before the later ones.</li>
<li><b>Unlocking</b> a monitor happens-before every later <b>locking</b> of the same monitor.</li>
<li>A <b>volatile write</b> happens-before every later read of that variable.</li>
<li><code>t.start()</code> happens-before everything in t.</li>
<li>Everything in t happens-before another thread returns from <code>t.join()</code>.</li>
<li>It is transitive: A before B and B before C gives A before C.</li></ol>
<p>Concurrent collections, latches and futures give the same kind of guarantee: what you do before <code>put</code>, <code>countDown</code> or completing a future is visible after the matching <code>get</code> or <code>await</code>. Also, <b>final fields</b> are safely visible once the constructor has finished, if <code>this</code> did not escape from it. That is why immutable objects are safe to share.</p>`)}
${run('m20-hb', code`
public class Main {
    static int data;                                  // not volatile
    static volatile boolean ready;
    public static void main(String[] args) throws InterruptedException {
        Thread reader = new Thread(() -> {
            while (!ready) Thread.onSpinWait();       // volatile read
            System.out.println("data = " + data);     // guaranteed 42
        });
        reader.start();
        data = 42;                                    // rule 1: before the volatile write
        ready = true;                                 // rule 3: before the read that sees true
        reader.join();
    }
}`, { note: '<p>Without <code>volatile</code> on <code>ready</code>, the reader could loop forever, or in theory even print 0.</p>' })}`
      },
      {
        id: 'atomic', title: 'Atomics and compare-and-swap',
        html: `<p><b>CAS</b> is one processor instruction: “if the value is still X, make it Y, and tell me if it worked”. Atomic classes loop until it works. No lock, no blocking.</p>
${run('m20-atomic', code`
import java.util.concurrent.atomic.*;

public class Main {
    static void in4(Runnable r) throws InterruptedException {
        Thread[] ts = new Thread[4];
        for (int i = 0; i < 4; i++) (ts[i] = new Thread(() -> { for (int k = 0; k < 10_000; k++) r.run(); })).start();
        for (Thread t : ts) t.join();
    }
    static final AtomicInteger max = new AtomicInteger();
    static void offer(int x) {                                  // the CAS loop, by hand
        int old;
        do { old = max.get(); if (x <= old) return; } while (!max.compareAndSet(old, x));
    }
    public static void main(String[] args) throws InterruptedException {
        AtomicInteger a = new AtomicInteger();
        LongAdder adder = new LongAdder();
        in4(() -> { a.incrementAndGet(); adder.increment(); });
        System.out.println(a + " " + adder.sum());
        System.out.println(a.compareAndSet(5, 6) + " " + a.compareAndSet(40000, 1) + " " + a);
        System.out.println(a.getAndIncrement() + " " + a.incrementAndGet() + " " + a.updateAndGet(x -> x * 10));
        for (int x : new int[]{3, 9, 4}) offer(x);
        System.out.println(max + " " + max.accumulateAndGet(12, Math::max));
    }
}`, { note: '<p><b>LongAdder</b> spreads the count over several cells, so it is faster when many threads write and you rarely read. The function in <code>updateAndGet</code> may run more than once: no side effects in it. <b>ABA problem:</b> CAS cannot see that a value went from A to B and back to A; <code>AtomicStampedReference</code> adds a version number.</p>' })}`
      },
      {
        id: 'wait', title: 'wait and notify',
        html: `<p><code>wait()</code> means “let go of the lock and sleep until someone notifies me”. Both methods belong to <b>Object</b>, because every object has a monitor, and you must <b>hold</b> that monitor to call them.</p>
${c(`synchronized (lock) {
    while (!condition) lock.wait();     // always a loop
    // the condition holds, and we hold the lock
}
synchronized (lock) {
    // make the condition true
    lock.notifyAll();                   // wake everyone; each checks again
}`)}
<div data-widget="quiz" data-id="jm20d"></div>
${note('Trap: sleep() vs wait()', `<div class="table-wrap"><table><tr><th></th><th><code>sleep</code></th><th><code>wait</code></th></tr><tr><td>Class</td><td>Thread, static</td><td>Object</td></tr><tr><td>Lock</td><td><b>keeps</b> it</td><td><b>releases</b> that object’s lock</td></tr><tr><td>Needs <code>synchronized</code></td><td>no</td><td>yes, or IllegalMonitorStateException</td></tr><tr><td>Ends</td><td>after the time</td><td>notify, notifyAll, or the time limit if given</td></tr><tr><td>For</td><td>a pause</td><td>cooperation between threads</td></tr></table></div><p>Both end early on an interrupt.</p>`)}
${run('m20-sleepwait', code`
public class Main {
    static final Object lock = new Object();
    static Thread.State until(Thread t, Thread.State s) throws InterruptedException {
        while (t.getState() != s) Thread.sleep(1);
        return s;
    }
    public static void main(String[] args) throws InterruptedException {
        Thread sleeper = new Thread(() -> {
            synchronized (lock) { try { Thread.sleep(500); } catch (InterruptedException e) { } }
        });
        sleeper.start();
        until(sleeper, Thread.State.TIMED_WAITING);
        Thread b = new Thread(() -> { synchronized (lock) { System.out.println("b got the lock at last"); } });
        b.start();
        System.out.println("sleeper sleeps with the lock, b is " + until(b, Thread.State.BLOCKED));
        b.join();

        Thread waiter = new Thread(() -> {
            synchronized (lock) {
                try { lock.wait(); System.out.println("waiter continues"); } catch (InterruptedException e) { }
            }
        });
        waiter.start();
        until(waiter, Thread.State.WAITING);
        synchronized (lock) {
            System.out.println("waiter waits, main got the lock easily");
            lock.notify();
            System.out.println("notified, but main still holds the lock: waiter is " + until(waiter, Thread.State.BLOCKED));
        }
        waiter.join();
        try { lock.notify(); } catch (IllegalMonitorStateException e) { System.out.println("notify without the lock: " + e.getClass().getSimpleName()); }
    }
}`, { note: '<p><code>notify</code> does not hand over the lock. The waiter first has to get it back. (A real program would put <code>wait()</code> in a loop; with one waiter and one signal, this demo leaves it out.)</p>' })}
<p>In new code, prefer a <code>BlockingQueue</code>, a latch or a <code>Condition</code>. But you should be able to write a bounded buffer with wait/notify (P1).</p>`
      },
      {
        id: 'locks', title: 'Explicit locks, and deadlock',
        html: `<div class="table-wrap"><table><tr><th></th><th>synchronized</th><th>ReentrantLock</th></tr><tr><td>Release</td><td>automatic</td><td><b>you</b>, in <code>finally</code></td></tr><tr><td>Try, or give up after a time</td><td>no</td><td><code>tryLock()</code></td></tr><tr><td>Can be interrupted while waiting</td><td>no</td><td><code>lockInterruptibly()</code></td></tr><tr><td>Fair order</td><td>no</td><td>optional, slower</td></tr><tr><td>Wait conditions</td><td>one per object</td><td>several <code>Condition</code>s</td></tr></table></div>
<p>Use synchronized unless you need one of these features.</p>
${run('m20-locks', code`
import java.util.concurrent.*;
import java.util.concurrent.locks.*;

public class Main {
    static <T> T inOtherThread(Callable<T> c) throws Exception {
        FutureTask<T> f = new FutureTask<>(c);
        new Thread(f).start();
        return f.get();
    }
    public static void main(String[] args) throws Exception {
        ReentrantLock lock = new ReentrantLock();
        lock.lock();
        try {
            lock.lock();                                     // reentrant: now held twice
            System.out.println("held " + lock.getHoldCount() + " times, other thread gets it: "
                + inOtherThread(() -> lock.tryLock(50, TimeUnit.MILLISECONDS)));
            lock.unlock();
        } finally { lock.unlock(); }

        ReadWriteLock rw = new ReentrantReadWriteLock();     // many readers OR one writer
        rw.readLock().lock();
        System.out.println("while main reads: another reader " + inOtherThread(() -> rw.readLock().tryLock())
            + ", a writer " + inOtherThread(() -> rw.writeLock().tryLock()));
    }
}`)}
${note('Trap: what is a deadlock?', `<p>Two or more threads wait for each other forever. Thread A holds lock 1 and wants lock 2; B holds 2 and wants 1. All four conditions must hold: <b>mutual exclusion</b>, <b>hold and wait</b>, <b>no preemption</b> (nobody can take a lock away), and <b>circular wait</b>. Break one and deadlock is impossible.</p>
<ul><li><b>Always take locks in the same global order</b> (breaks the circle). The standard fix.</li><li>Use <code>tryLock</code> with a time limit, release everything, and try again.</li><li>Hold only one lock at a time, and never call unknown code while holding one.</li></ul>`)}
${run('m20-deadlock', code`
import java.lang.management.*;
import java.util.concurrent.*;

public class Main {
    static final Object L1 = new Object(), L2 = new Object();
    static Thread worker(String name, Object first, Object second, CountDownLatch both) {
        Thread t = new Thread(() -> {
            synchronized (first) {
                both.countDown();
                try { both.await(); } catch (InterruptedException e) { return; }    // both hold one lock now
                synchronized (second) { System.out.println("never reached"); }
            }
        }, name);
        t.setDaemon(true);                                   // so that this demo can end
        t.start();
        return t;
    }
    public static void main(String[] args) throws Exception {
        CountDownLatch both = new CountDownLatch(2);
        Thread a = worker("A", L1, L2, both), b = worker("B", L2, L1, both);
        ThreadMXBean mx = ManagementFactory.getThreadMXBean();
        long[] ids;
        while ((ids = mx.findDeadlockedThreads()) == null) Thread.sleep(5);
        System.out.println(ids.length + " threads in deadlock, A is " + a.getState() + ", B is " + b.getState());
        ThreadInfo info = mx.getThreadInfo(a.threadId());
        System.out.println("A waits for a lock held by " + info.getLockOwnerName());
    }
}`, { note: '<p>To find one in a running program, take a thread dump: <code>jstack &lt;pid&gt;</code> or <code>jcmd &lt;pid&gt; Thread.print</code>. It ends with “Found one Java-level deadlock”.</p>' })}
<p><b>Livelock:</b> threads keep reacting to each other but make no progress, like two people stepping aside in a corridor. <b>Starvation:</b> a thread never gets its turn, because others always win.</p>`
      },
      {
        id: 'pools', title: 'Executors and thread pools',
        html: `<p>Creating a thread per task is expensive and has no upper limit. A <b>pool</b> keeps some threads and feeds them from a queue.</p>
<div class="table-wrap"><table><tr><th>Factory</th><th>What it makes</th><th>Danger</th></tr><tr><td><code>newFixedThreadPool(n)</code></td><td>n threads</td><td><b>unbounded queue</b>: memory can run out</td></tr><tr><td><code>newCachedThreadPool()</code></td><td>as many as needed, reused for 60 s</td><td><b>unbounded threads</b></td></tr><tr><td><code>newSingleThreadExecutor()</code></td><td>one, tasks in order</td><td>unbounded queue</td></tr><tr><td><code>newScheduledThreadPool(n)</code></td><td>delayed and repeated tasks</td><td>an exception silently ends the repetition</td></tr><tr><td><code>newVirtualThreadPerTaskExecutor()</code></td><td>one virtual thread per task</td><td>no limit on outside resources</td></tr></table></div>
<p><b>How ThreadPoolExecutor decides</b> when a task arrives: fewer than <b>core</b> threads → new thread. Otherwise → <b>queue</b>. Queue full → new thread up to the <b>maximum</b>. Also full → <b>rejection</b>.</p>
${run('m20-pool', code`
import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        CountDownLatch gate = new CountDownLatch(1);
        ThreadPoolExecutor pool = new ThreadPoolExecutor(1, 2, 1, TimeUnit.SECONDS, new ArrayBlockingQueue<>(1));
        for (int i = 1; i <= 4; i++) {
            try {
                pool.execute(() -> { try { gate.await(); } catch (InterruptedException e) { } });
                System.out.println("task " + i + ": threads " + pool.getPoolSize() + ", queued " + pool.getQueue().size());
            } catch (RejectedExecutionException e) { System.out.println("task " + i + ": rejected"); }
        }
        gate.countDown();
        pool.shutdown();                                  // no new tasks; finish the old ones
        System.out.println(pool.awaitTermination(5, TimeUnit.SECONDS) + ", completed " + pool.getCompletedTaskCount());
    }
}`)}
<div data-widget="quiz" data-id="jm20c"></div>
${run('m20-exec', code`
import java.util.*;
import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        try (ExecutorService ex = Executors.newFixedThreadPool(3)) {      // closes itself since Java 19
            List<Callable<Integer>> jobs = List.of(() -> 1, () -> 2, () -> 3);
            int sum = 0;
            for (Future<Integer> f : ex.invokeAll(jobs)) sum += f.get();  // results in the order of the list
            System.out.println("sum " + sum);

            Future<?> bad = ex.submit(() -> { throw new IllegalStateException("lost?"); });
            System.out.println("nothing was printed by the failed task");
            try { bad.get(); } catch (ExecutionException e) { System.out.println("get() shows it: " + e.getCause()); }

            Future<?> slow = ex.submit(() -> { Thread.sleep(60_000); return 0; });
            try { slow.get(50, TimeUnit.MILLISECONDS); }
            catch (TimeoutException e) { System.out.println("timeout, cancelled: " + slow.cancel(true)); }
        }
    }
}`)}
${trap('submit() hides exceptions', `<p>With <code>execute()</code>, an exception reaches the thread’s uncaught-exception handler. With <code>submit()</code>, it is stored in the Future. If you never call <code>get()</code>, you never learn about it. Catch and log inside the task.</p>`)}
<p>An executor that is not shut down keeps the JVM alive. <code>shutdown()</code> finishes queued tasks; <code>shutdownNow()</code> interrupts running ones and returns those that never started.</p>`
      },
      {
        id: 'cf', title: 'CompletableFuture and coordination tools',
        html: `${run('m20-cf', code`
import java.util.*;
import java.util.concurrent.*;
import java.util.stream.*;

public class Main {
    static CompletableFuture<Integer> price(String item) { return CompletableFuture.supplyAsync(() -> item.length() * 10); }
    public static void main(String[] args) {
        System.out.println(price("tea").thenApply(p -> "price " + p).join());
        System.out.println(price("tea").thenCombine(price("cake"), Integer::sum).join());        // both, in parallel
        System.out.println(CompletableFuture.supplyAsync(() -> "milk").thenCompose(Main::price).join());   // one after the other

        CompletableFuture<Integer> bad = CompletableFuture.supplyAsync(() -> Integer.parseInt("x"));
        System.out.println(bad.exceptionally(e -> { System.out.println(e.getClass().getSimpleName() + " <- " + e.getCause().getClass().getSimpleName()); return -1; }).join());

        List<CompletableFuture<Integer>> all = Stream.of("a", "bb", "ccc").map(Main::price).toList();
        CompletableFuture.allOf(all.toArray(new CompletableFuture[0])).join();
        System.out.println(all.stream().map(CompletableFuture::join).toList());
        try { new CompletableFuture<String>().orTimeout(50, TimeUnit.MILLISECONDS).join(); }
        catch (CompletionException e) { System.out.println(e.getCause().getClass().getSimpleName()); }
    }
}`, { note: '<p><code>thenApply</code> is like <code>map</code>, <code>thenCompose</code> is like <code>flatMap</code>. Without an executor argument, tasks run in the shared common pool: pass your own for work that waits. <code>get()</code> throws checked exceptions, <code>join()</code> unchecked ones.</p>' })}
<div class="table-wrap"><table><tr><th>Tool</th><th>Use it when</th><th>Reusable</th></tr><tr><td><b>CountDownLatch</b>(n)</td><td>wait until n things have happened</td><td>no</td></tr><tr><td><b>CyclicBarrier</b>(n)</td><td>n threads wait for <b>each other</b>, round after round</td><td>yes</td></tr><tr><td><b>Semaphore</b>(n)</td><td>at most n threads may use something</td><td>yes</td></tr><tr><td><b>BlockingQueue</b></td><td>hand work from producers to consumers</td><td>yes</td></tr></table></div>
${run('m20-tools', code`
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Semaphore permits = new Semaphore(3);
        AtomicInteger now = new AtomicInteger(), max = new AtomicInteger();
        try (ExecutorService ex = Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 0; i < 20; i++) ex.submit(() -> {
                permits.acquire();
                try { max.accumulateAndGet(now.incrementAndGet(), Math::max); Thread.sleep(10); }
                finally { now.decrementAndGet(); permits.release(); }
                return null;
            });
        }
        System.out.println("20 tasks, never more than 3 at once: " + (max.get() <= 3));

        CyclicBarrier barrier = new CyclicBarrier(3, () -> System.out.println("round complete"));   // runs once per round
        Thread[] ts = new Thread[3];
        for (int i = 0; i < 3; i++) (ts[i] = new Thread(() -> {
            try { for (int round = 0; round < 2; round++) barrier.await(); } catch (Exception e) { throw new RuntimeException(e); }
        })).start();
        for (Thread t : ts) t.join();

        BlockingQueue<Integer> q = new ArrayBlockingQueue<>(2);
        Thread producer = new Thread(() -> { try { for (int i = 1; i <= 5; i++) q.put(i); q.put(-1); } catch (InterruptedException e) { } });
        producer.start();
        int sum = 0;
        for (int x; (x = q.take()) != -1; ) sum += x;       // -1 is the "poison pill": no more work
        System.out.println("consumed " + sum);
    }
}`)}
${predict('m20-tl', code`
import java.util.concurrent.*;

public class Main {
    static final ThreadLocal<String> USER = ThreadLocal.withInitial(() -> "nobody");
    public static void main(String[] args) throws Exception {
        try (ExecutorService ex = Executors.newSingleThreadExecutor()) {
            ex.submit(() -> USER.set("Rafi")).get();
            System.out.println(ex.submit(() -> USER.get()).get());
            ex.submit(() -> USER.remove()).get();
            System.out.println(ex.submit(() -> USER.get()).get() + " " + USER.get());
        }
    }
}`, '<p>A ThreadLocal has one value <b>per thread</b>. Pool threads are reused, so the second task sees the first task’s user: a real security bug in web servers, and a memory leak. Always <code>remove()</code> in a <code>finally</code>.</p>')}`
      },
      {
        id: 'drills', title: '🎯 Drills: predict the output', html: `<p>Write the output on paper first. Then open the answer.</p>
${predict('m20-d1', code`
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Semaphore s = new Semaphore(1);
        s.release(); s.release();
        System.out.println(s.availablePermits());
        CountDownLatch l = new CountDownLatch(1);
        l.countDown(); l.countDown();
        l.await();
        System.out.println(l.getCount());
        System.out.println(new AtomicInteger(1).equals(new AtomicInteger(1)));
        int[] calls = {0};
        FutureTask<Integer> f = new FutureTask<>(() -> ++calls[0]);
        f.run(); f.run();
        System.out.println(f.get() + " " + calls[0]);
    }
}`, '<p>A Semaphore does not remember who took a permit, and <code>release</code> can raise the number above the start value: a wrong extra release breaks your limit silently. A latch stops at 0. Atomic classes do not override <code>equals</code>. A FutureTask runs once.</p>')}
${predict('m20-d2', code`
import java.util.concurrent.locks.*;

public class Main {
    public static void main(String[] args) {
        ReentrantLock lock = new ReentrantLock();
        lock.lock(); lock.lock();
        lock.unlock();
        System.out.println(lock.isLocked() + " " + lock.getHoldCount());
        lock.unlock();
        try { lock.unlock(); } catch (IllegalMonitorStateException e) { System.out.println("not mine"); }
        ReentrantReadWriteLock rw = new ReentrantReadWriteLock();
        rw.readLock().lock();
        System.out.println("read to write: " + rw.writeLock().tryLock());
        rw.readLock().unlock();
        rw.writeLock().lock();
        System.out.println("write to read: " + rw.readLock().tryLock());
    }
}`, '<p>Every <code>lock</code> needs its own <code>unlock</code>. A thread that holds the read lock cannot get the write lock, not even when it is the only reader: with <code>lock()</code> instead of <code>tryLock()</code> it would wait for itself forever. The other direction, downgrading, is allowed.</p>')}
${predict('m20-d3', code`
import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) {
        CompletableFuture<String> f = new CompletableFuture<>();
        f.thenAccept(x -> System.out.println("A " + x));
        System.out.println("before");
        System.out.println(f.complete("1") + " " + f.complete("2"));
        f.thenAccept(x -> System.out.println("B " + x));
        CompletableFuture<Integer> g = CompletableFuture.completedFuture(4)
            .thenApply(x -> x / 0)
            .thenApply(x -> { System.out.println("skipped"); return x; })
            .handle((v, e) -> e == null ? v : -1);
        System.out.println(g.join() + " " + g.isCompletedExceptionally());
    }
}`, '<p>The waiting step A runs inside the call of <code>complete</code>, in that same thread. Only the first <code>complete</code> counts. B runs at once, because the value is there. After an error, normal steps are skipped until <code>handle</code> or <code>exceptionally</code> turns it into a value again.</p>')}`
      },
      {
        id: 'interview', title: '🎤 Interview questions',
        html: `${iq('synchronized vs volatile?', `<p>volatile: visibility and ordering for one variable, no lock, no atomic sequences. synchronized: visibility <b>and</b> mutual exclusion for a whole block, and threads may block. Flag → volatile. Counter → atomic. Several fields that belong together → lock.</p>`)}
${iq('sleep() vs wait()?', `<p>sleep is a static Thread method, pauses for a time and keeps locks. wait is an Object method, must be called while holding the object’s monitor, releases it, and waits for a notify.</p>`, ['Why are wait and notify in Object? (The lock belongs to the object, not to the thread.)', 'notify or notifyAll? (notifyAll, unless all waiters are equal and one is enough.)'])}
${iq('What is a deadlock, how do you find it, how do you prevent it?', `<p>Threads wait for each other in a circle. Find it with a thread dump. Prevent it with a fixed lock order, tryLock with a time limit, or fewer locks. Be ready to write one (see above).</p>`)}
${iq('Explain happens-before.', `<p>A guarantee of the memory model: if A happens-before B, B sees A’s writes. You get it from locks (unlock → lock), volatile (write → read), <code>start</code>, <code>join</code>, and within one thread. Without such an edge, a thread may see old values or see writes in a different order.</p>`)}
${iq('Write a thread-safe singleton. Why volatile in double-checked locking?', `<p>Best: an enum, or the holder idiom. In double-checked locking, <code>instance = new Singleton()</code> means allocate, construct, assign. Without volatile, another thread may see the reference before it sees the constructed fields, skip the lock, and use a half-built object. All variants are in Module 26.</p>`)}
${iq('What does a thread pool do when it is overloaded?', `<p>Core threads, then the queue, then up to the maximum, then the rejection policy: <b>AbortPolicy</b> (throws, the default), <b>CallerRunsPolicy</b> (the caller does the work, which slows it down: natural back-pressure), DiscardPolicy, DiscardOldestPolicy.</p>`, ['Why do many teams avoid Executors.newFixedThreadPool? (The unbounded queue can fill the memory.)'])}
${iq('Future vs CompletableFuture?', `<p>With a Future you can only block in <code>get()</code>. A CompletableFuture can be chained, combined, given error handling and a timeout, and completed by hand.</p>`)}
${iq('CountDownLatch vs CyclicBarrier?', `<p>A latch counts <b>events</b>, by any thread, and works once. A barrier makes a fixed number of <b>threads</b> wait for each other and resets itself.</p>`)}
${iq('What is CAS? Is it always better than a lock?', `<p>An atomic compare-and-set instruction, the basis of the atomic classes. Great for one variable with little competition. With heavy competition, many retries waste CPU (LongAdder helps). For several variables, use a lock.</p>`)}
${iq('How would you make this class thread-safe?', `<p>First ask whether it must be shared. Then: make it immutable; or hand the work to a concurrent collection; or guard all state with one private lock. Then look for sequences of calls (check-then-act) that need one lock around them, and for references to internal state that escape.</p>`)}`
      },
      {
        id: 'practice', title: '✍️ Write it yourself',
        html: `<div class="jm-probs">
${prob('m20-p-buffer', 'Bounded buffer with wait and notifyAll', `<p>The classic producer–consumer. <code>put</code> waits while the buffer is full, <code>take</code> while it is empty. Test it with 2 producers and 3 consumers.</p>`, code`
import java.util.*;
import java.util.concurrent.atomic.*;

class Buffer<T> {
    private final Queue<T> q = new ArrayDeque<>();
    private final int capacity;
    Buffer(int capacity) { this.capacity = capacity; }
    synchronized void put(T x) throws InterruptedException {
        while (q.size() == capacity) wait();
        q.add(x);
        notifyAll();
    }
    synchronized T take() throws InterruptedException {
        while (q.isEmpty()) wait();
        T x = q.remove();
        notifyAll();
        return x;
    }
}
public class Main {
    interface Job { void run() throws InterruptedException; }
    static Thread start(Job j) {
        Thread t = new Thread(() -> { try { j.run(); } catch (InterruptedException e) { } });
        t.start();
        return t;
    }
    public static void main(String[] args) throws InterruptedException {
        Buffer<Integer> b = new Buffer<>(2);
        AtomicLong sum = new AtomicLong(), count = new AtomicLong();
        List<Thread> producers = new ArrayList<>(), consumers = new ArrayList<>();
        for (int p = 0; p < 2; p++) producers.add(start(() -> { for (int i = 1; i <= 1000; i++) b.put(i); }));
        for (int k = 0; k < 3; k++) consumers.add(start(() -> {
            for (int x; (x = b.take()) != -1; ) { sum.addAndGet(x); count.incrementAndGet(); }
        }));
        for (Thread t : producers) t.join();
        for (int k = 0; k < 3; k++) b.put(-1);               // one poison pill per consumer
        for (Thread t : consumers) t.join();
        System.out.println(count + " items, sum " + sum);
    }
}`, { num: 'P1', sub: 'the most asked concurrency program', level: 'advanced', hint: '<p>Both methods lock the same object. Loop around <code>wait()</code>.</p>', explain: '<p>Why <code>notifyAll</code>? Producers and consumers wait on the same object. A single <code>notify</code> could wake another producer while a consumer was needed, and everybody would sleep forever. With a ReentrantLock and two Conditions (notFull, notEmpty) you can wake exactly the right kind.</p>' })}
${prob('m20-p-oddeven', 'Two threads print 1 to 10 in turn', `<p>One thread prints odd numbers, the other even numbers, in the right order.</p>`, code`
public class Main {
    private static final Object lock = new Object();
    private static int next = 1;
    static Runnable printer(int remainder, int max) {
        return () -> {
            synchronized (lock) {
                while (true) {
                    while (next <= max && next % 2 != remainder) {
                        try { lock.wait(); } catch (InterruptedException e) { return; }
                    }
                    if (next > max) { lock.notifyAll(); return; }     // let the other one finish too
                    System.out.print((remainder == 1 ? "odd:" : "even:") + next++ + " ");
                    lock.notifyAll();
                }
            }
        };
    }
    public static void main(String[] args) throws InterruptedException {
        Thread odd = new Thread(printer(1, 10)), even = new Thread(printer(0, 10));
        even.start(); odd.start();
        odd.join(); even.join();
        System.out.println();
    }
}`, { num: 'P2', sub: 'taking turns', level: 'medium', explain: '<p>The shared state “whose turn is it?” is simply <code>next</code>. The end is the tricky part: a thread that leaves without notifying can leave the other one waiting forever.</p>' })}
${prob('m20-p-bank', 'Bank transfer without deadlock', `<p>Many threads transfer money between accounts in both directions. No deadlock, no lost money.</p>`, code`
import java.util.*;

class Account {
    final int id; private long balance;
    Account(int id, long balance) { this.id = id; this.balance = balance; }
    synchronized long balance() { return balance; }
    static boolean transfer(Account from, Account to, long amount) {
        if (from == to || amount <= 0) return false;
        Account first = from.id < to.id ? from : to, second = first == from ? to : from;   // global order
        synchronized (first) {
            synchronized (second) {
                if (from.balance < amount) return false;
                from.balance -= amount;
                to.balance += amount;
                return true;
            }
        }
    }
}
public class Main {
    public static void main(String[] args) throws InterruptedException {
        Account[] acc = new Account[4];
        for (int i = 0; i < 4; i++) acc[i] = new Account(i, 1000);
        Thread[] ts = new Thread[8];
        for (int t = 0; t < ts.length; t++) {
            Random r = new Random(t);
            (ts[t] = new Thread(() -> { for (int i = 0; i < 20_000; i++) Account.transfer(acc[r.nextInt(4)], acc[r.nextInt(4)], r.nextInt(50)); })).start();
        }
        for (Thread t : ts) t.join();
        long total = 0; boolean negative = false;
        for (Account a : acc) { total += a.balance(); negative |= a.balance() < 0; }
        System.out.println("total " + total + ", any negative: " + negative);
    }
}`, { num: 'P3', sub: 'lock ordering', level: 'advanced', hint: '<p>If one thread locks A then B, and another locks B then A, they can block each other. What if both always lock the lower id first?</p>', explain: '<p>The check and both updates must be under <b>both</b> locks. Ids must be unique: with equal ids there is no order.</p>' })}
${prob('m20-p-memo', 'Compute once, even with many threads', `<p>Write <code>Memo&lt;K, V&gt;</code>: the first request for a key starts an expensive computation, and requests that arrive meanwhile wait for that same result. Different keys must not block each other.</p>`, code`
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;

class Memo<K, V> {
    private final ConcurrentHashMap<K, FutureTask<V>> cache = new ConcurrentHashMap<>();
    private final Function<K, V> f;
    Memo(Function<K, V> f) { this.f = f; }
    V get(K key) throws InterruptedException {
        FutureTask<V> mine = new FutureTask<>(() -> f.apply(key));
        FutureTask<V> old = cache.putIfAbsent(key, mine);     // atomic: only one wins
        FutureTask<V> task = old == null ? mine : old;
        if (old == null) mine.run();                          // the winner computes, outside any lock
        try { return task.get(); }                            // the others wait here
        catch (ExecutionException e) {
            cache.remove(key, task);                          // do not remember failures
            throw new IllegalStateException(e.getCause());
        }
    }
}
public class Main {
    public static void main(String[] args) throws Exception {
        AtomicInteger calls = new AtomicInteger();
        Memo<Integer, Integer> memo = new Memo<>(x -> {
            calls.incrementAndGet();
            try { Thread.sleep(50); } catch (InterruptedException e) { }
            return x * x;
        });
        Set<Integer> results = ConcurrentHashMap.newKeySet();
        try (ExecutorService ex = Executors.newFixedThreadPool(8)) {
            for (int i = 0; i < 40; i++) { int k = i % 4; ex.submit(() -> results.add(memo.get(k))); }
        }
        System.out.println(new TreeSet<>(results) + ", computed " + calls + " times for 40 requests");
    }
}`, { num: 'P4', sub: 'cache of futures', level: 'advanced', explain: '<p>The trick is to store the <b>future</b>, not the value: it can be put into the map before the work is done. <code>map.computeIfAbsent(k, f)</code> also computes once, but it holds a bucket lock during f, so it can block other keys and must not touch the map again.</p>' })}
</div>`
      },
      {
        id: 'checklist', title: '✅ You have mastered this module when you can…',
        html: `<ul><li>Say what each form of synchronized locks, and its two effects.</li>
<li>Explain what volatile does and does not give, with an example of each.</li>
<li>List five happens-before rules.</li>
<li>Write a CAS loop.</li>
<li>Compare sleep and wait in four points.</li>
<li>Write a deadlock, find it, and fix it with lock ordering.</li>
<li>Walk through what a pool does with a new task.</li>
<li>Combine two CompletableFutures and handle an error.</li>
<li>Write the bounded buffer from an empty file.</li></ul>
<p>Four traps on the <a href="#/mastery">roadmap</a> are answered here.</p>
${J.doneButton('jm-20')}`
      }
    ]
  });
})();

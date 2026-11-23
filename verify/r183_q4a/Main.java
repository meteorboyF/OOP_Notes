class A {
    private int ai;
    public A(int ai) { this.ai = ai; }
    void set() {
        this.ai = 0;
    }
    void set(int ai) {
        this.ai = ai;
    }
    int getAi() { return ai; }
}
class B extends A {
    private int bi;
    public B() { this(0, 0); }
    public B(int bi) {
        this(0, bi);
    }
    public B(int ai, int bi) {
        super(ai);
        this.bi = bi;
    }
    void set() {
        super.set();
        bi = 0;
    }
    void set(int ai, int bi) {
        super.set(ai);
        this.bi = bi;
    }
    public String toString() { return getAi() + " " + bi; }
}
public class Main {
    public static void main(String[] args) {
        B b = new B(7);
        System.out.println(b);
        b.set(3, 4);
        System.out.println(b);
        b.set();
        System.out.println(b);
    }
}

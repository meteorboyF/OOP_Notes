class Myparent {
    private int p;
    public Myparent() { }
    public Myparent(int p) { this.p = p; }
    public int myfunction() {
        return p * p;
    }
    public void set_p(int Q) { p = Q; }
    public int get_p() { return p; }
}
class Mychild extends Myparent {
    public Mychild(int K) { super(K); }
    public Mychild() { super(); }
    public final int myfunction() {
        return get_p() * get_p() + 1;
    }
    public double myroot() {
        return Math.sqrt(get_p());
    }
}
public class Mytest {
    public static void main(String[] args) {
        Myparent c1, c2;
        c1 = new Mychild(2);
        c2 = new Mychild();
        c2.set_p(2);
        int x = c2.myfunction();
        double y = ((Mychild) c1).myroot();
        System.out.println("x = " + x + ", y = " + y);
    }
}

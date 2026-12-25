interface Computable {
    int compute(int a, int b);
}
abstract class Processor {
    protected String id;
    public Processor(String id) {
        this.id = id;
    }
    public abstract void process();
    public void printId() {
        System.out.println("Processor ID: " + id);
    }
}
interface AdvancedComputable extends Computable {
    int max(int a, int b);
}
class Adder extends Processor implements AdvancedComputable {
    public Adder(String id) {
        super(id);
    }
    @Override
    public int compute(int a, int b) {
        return a + b;
    }
    @Override
    public int max(int a, int b) {
        return a > b ? a : b;
    }
    @Override
    public void process() {
        System.out.println("Processing Addition");
    }
}
public class Main {
    public static void main(String[] args) {
        Adder ad = new Adder("P-01");
        ad.printId();
        ad.process();
        System.out.println(ad.compute(12, 30));
        System.out.println(ad.max(12, 30));
    }
}

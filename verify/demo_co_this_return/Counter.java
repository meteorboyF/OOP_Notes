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
}

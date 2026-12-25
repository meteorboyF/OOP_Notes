interface Sample {
    int x = 10;
    void sample();
}
public class Outer {
    public static void main(String[] args) {
        // (i) a non-static inner class needs an Outer object first
        Outer o = new Outer();
        Outer.Inner in = o.new Inner();
        System.out.println(in.a + " " + in.b);

        // (ii) SampleClass is no longer needed
        Sample s = new Sample() {
            @Override
            public void sample() {
                System.out.println("sample is=" + x);
            }
        };
        s.sample();
    }
    class Inner {
        int a = 100;
        double b = 10.0;
    }
}

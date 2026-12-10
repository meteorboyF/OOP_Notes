public class ForwardRef {
    {
        System.out.println("block 1 sees this.a = " + this.a);
        a = 50;                    // LEGAL: writing a field declared below
        // System.out.println(a);  // COMPILE ERROR: illegal forward reference
    }

    int a = 10;

    {
        System.out.println("block 2 sees a = " + a);
    }

    public static void main(String[] args) {
        System.out.println(new ForwardRef().a);
    }
}

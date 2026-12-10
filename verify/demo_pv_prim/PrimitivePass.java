public class PrimitivePass {
    static void tryToChange(int num) {
        num = 99;   // modifies ONLY the local copy 'num'
    }

    public static void main(String[] args) {
        int x = 10;
        tryToChange(x);
        System.out.println("x = " + x);
    }
}

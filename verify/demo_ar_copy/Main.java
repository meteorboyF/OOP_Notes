public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] alias = a;
        int[] copy = new int[a.length];
        for (int i = 0; i < a.length; i++) {
            copy[i] = a[i];
        }
        int[] cl = a.clone();
        a[0] = 99;
        System.out.println(alias[0] + " " + copy[0] + " " + cl[0]);
        System.out.println((alias == a) + " " + (copy == a));
    }
}

public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] b = a;
        b[0] = 99;
        int x = a[1];
        x = 100;
        System.out.println(a[0] + " " + a[1]);

        String[] names = {"Ali", "Bina"};
        String[] copy = new String[2];
        copy[0] = names[0];
        copy[1] = names[1];
        copy[0] = "Zara";
        System.out.println(names[0] + " " + copy[0]);
    }
}

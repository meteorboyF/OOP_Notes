public class Main {
    static int search(int[] arr, int key) {
        for (int i = 0; i < arr.length; i++)
            if (arr[i] == key) return i;
        return -1;
    }

    public static void main(String[] args) {
        int[] a = {4, 9, 2, 9, 7, 1};

        int[] b = new int[a.length];               // real copy
        for (int i = 0; i < a.length; i++) b[i] = a[i];

        for (int i = 0; i < b.length / 2; i++) {    // reverse in place
            int t = b[i];
            b[i] = b[b.length - 1 - i];
            b[b.length - 1 - i] = t;
        }

        int[] keys = {7, 5};
        for (int k : keys) {
            int idx = search(a, k);
            System.out.println(k + (idx >= 0 ? " found at index " + idx : " not found"));
        }

        int largest = Integer.MIN_VALUE, second = Integer.MIN_VALUE;
        for (int x : a) {
            if (x > largest) { second = largest; largest = x; }
            else if (x > second && x != largest) second = x;
        }
        System.out.println("Largest: " + largest + ", second largest: " + second);

        System.out.print("Original:");
        for (int x : a) System.out.print(" " + x);
        System.out.print("\nReversed copy:");
        for (int x : b) System.out.print(" " + x);
        System.out.println();
    }
}

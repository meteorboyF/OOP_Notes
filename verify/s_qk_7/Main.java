public class Main {
    public static void main(String[] args) {
        int[] arr = {5, 10, 15};
        for (int x : arr) {
            x = x * 2;
        }
        for (int x : arr) System.out.print(x + " ");
        System.out.println();
        for (int i = 0; i < arr.length; i++) {
            arr[i] = arr[i] * 2;
        }
        for (int x : arr) System.out.print(x + " ");
        System.out.println();
    }
}

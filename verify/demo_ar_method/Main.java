public class Main {
    static void doubleAll(int[] arr) {
        for (int i = 0; i < arr.length; i++) {
            arr[i] *= 2;
        }
        arr = new int[]{0, 0};
    }
    static int[] makeRange(int n) {
        int[] r = new int[n];
        for (int i = 0; i < n; i++) {
            r[i] = i + 1;
        }
        return r;
    }
    public static void main(String[] args) {
        int[] nums = {5, 7};
        doubleAll(nums);
        System.out.println(nums[0] + " " + nums[1] + " " + nums.length);
        int[] r = makeRange(3);
        System.out.println(r[2] + " " + r.length);
    }
}

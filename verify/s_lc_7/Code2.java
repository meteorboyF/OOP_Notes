import java.util.Scanner;

public class Code2 {
    public static void main(String[] args) {
        int[] arr = {10, 20, 30, 40, 50};
        for (int x : arr) {
            System.out.print(x + " ");
        }
        System.out.println();

        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        System.out.println("a = " + a);
        float b = sc.nextFloat();
        System.out.println("b = " + b);
        String s1 = sc.next();          // until space/newline
        System.out.println("s1 = " + s1);
        String s2 = sc.nextLine();      // rest of the CURRENT line → "" here
        System.out.println("s2 = [" + s2 + "]");
        char ch = sc.next().charAt(0);  // character input
        System.out.println("ch = " + ch);
        while (sc.hasNextInt()) {       // loops until a non-integer is given
            int x = sc.nextInt();
            System.out.print(x + " ");
        }
        System.out.println();
    }
}

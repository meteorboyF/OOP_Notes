import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char grade = sc.next().charAt(0);
        int sum = 0, n = 0;
        while (sc.hasNextInt()) {
            sum += sc.nextInt();
            n++;
        }
        String rest = sc.next();
        System.out.println(grade + " " + n + " " + sum + " " + rest);
    }
}

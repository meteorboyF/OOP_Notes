import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int target = (int) (Math.random() * 100) + 1;
        int guess = 0, tries = 0;
        while (guess != target && sc.hasNextInt()) {
            System.out.print("Your guess: ");
            guess = sc.nextInt();
            tries++;
            if (guess > target) System.out.println("Too High");
            else if (guess < target) System.out.println("Too Low");
            else System.out.println("Correct! Found in " + tries + " tries");
        }
    }
}

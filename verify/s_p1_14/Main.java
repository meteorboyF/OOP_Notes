import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: ");
        String name = sc.nextLine();
        System.out.print("Age: ");
        int age = sc.nextInt();
        System.out.print("Favourite number: ");
        int fav = sc.nextInt();
        System.out.println();
        System.out.println("Hello " + name + "! You are " + age + " and you like " + fav + ".");
        System.out.println("Next year you will be " + (age + 1) + ".");
    }
}

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int age = sc.nextInt();
        String a = sc.nextLine();
        String name = sc.nextLine();
        System.out.println("age=" + age);
        System.out.println("a=[" + a + "]");
        System.out.println("name=[" + name + "]");
    }
}

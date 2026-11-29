import java.util.Scanner;

class Movie {
    String title;
    double rating;

    Movie(String title, double rating) {
        this.title = title;
        this.rating = rating;
    }

    void show() {
        System.out.println(title + " - " + rating);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Movie[] movies = new Movie[3];
        for (int i = 0; i < movies.length; i++) {
            System.out.print("Title: ");
            String t = sc.nextLine();
            System.out.print("Rating: ");
            double r = sc.nextDouble();
            sc.nextLine();
            movies[i] = new Movie(t, r);
        }
        System.out.println();
        for (Movie m : movies) {
            m.show();
        }
    }
}

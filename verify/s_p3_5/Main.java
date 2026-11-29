import java.util.Scanner;

class Book {
    int id;
    String title, author;
    boolean isIssued;

    {
        System.out.println("New Book Added to Library");
    }

    Book(int id, String title, String author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    void issueBook() {
        if (isIssued) System.out.println(title + " is already issued");
        else { isIssued = true; System.out.println(title + " issued"); }
    }

    void returnBook() {
        if (!isIssued) System.out.println(title + " is not issued");
        else { isIssued = false; System.out.println(title + " returned"); }
    }

    void displayBook() {
        System.out.println(id + ". " + title + " - " + author + " : " + (isIssued ? "Issued" : "Available"));
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Book[] books = {
            new Book(1, "Deyal", "Humayun Ahmed"),
            new Book(2, "Java: The Complete Reference", "Herbert Schildt"),
            new Book(3, "Head First Java", "Kathy Sierra"),
            new Book(4, "Clean Code", "Robert C. Martin"),
            new Book(5, "Pather Panchali", "Bibhutibhushan")
        };
        while (true) {
            System.out.print("Command (I id / R id / Q): ");
            char cmd = sc.next().charAt(0);
            if (cmd == 'Q') break;
            int id = sc.nextInt();
            if (id < 1 || id > books.length) { System.out.println("No such book"); continue; }
            if (cmd == 'I') books[id - 1].issueBook();
            else books[id - 1].returnBook();
        }
        for (Book b : books) b.displayBook();
    }
}

class Book {
    String title, author;
    boolean isIssued;

    {
        System.out.println("New Book Record Created");
    }

    Book(String title, String author) {
        this.title = title;
        this.author = author;
    }

    void issueBook() {
        if (isIssued) System.out.println(title + " is already issued");
        else { isIssued = true; System.out.println(title + " issued"); }
    }

    void returnBook() {
        if (!isIssued) System.out.println(title + " was not issued");
        else { isIssued = false; System.out.println(title + " returned"); }
    }

    void show() {
        System.out.println(title + " by " + author + (isIssued ? " [issued]" : " [available]"));
    }
}

public class Main {
    public static void main(String[] args) {
        Book[] shelf = {
            new Book("Deyal", "Humayun Ahmed"),
            new Book("Java", "Herbert Schildt"),
            new Book("Head First Java", "Kathy Sierra")
        };
        shelf[1].issueBook();
        shelf[1].issueBook();
        shelf[0].returnBook();
        shelf[1].returnBook();
        shelf[2].issueBook();
        for (Book b : shelf) b.show();
    }
}

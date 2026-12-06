class Book {
    private String title;
    private String author;
    private boolean issued;      // false by default

    Book(String title) { this(title, "Unknown"); }
    Book(String title, String author) {
        this.title = title;
        this.author = author;
    }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }
    public boolean isIssued() { return issued; }
    public void setIssued(boolean issued) { this.issued = issued; }

    public void issue() {
        if (!issued) issued = true;
        else System.out.println("Book already issued: " + title);
    }
    public void returnBook() {
        if (issued) issued = false;
        else System.out.println("Book is not issued: " + title);
    }
    public String getDetails() {
        return "Title: " + title + ", Author: " + author + ", Issued: " + issued;
    }
}

public class Main {
    public static void main(String[] args) {
        Book[] books = { new Book("Gitanjali"), new Book("Clean Code", "Robert Martin"), new Book("Lalsalu") };
        for (Book b : books) System.out.println(b.getDetails());

        books[0].issue();
        books[1].issue();
        books[1].issue();        // already issued
        books[0].returnBook();
        books[2].returnBook();   // never issued

        System.out.println("After changes:");
        for (Book b : books) System.out.println(b.getDetails());
    }
}

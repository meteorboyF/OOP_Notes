abstract class ReadingMaterial {
    private String title;
    private String author;
    private int year;
    public ReadingMaterial(String title, String author, int year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }
    public String getTitle() { return title; }
    public String getAuthor() { return author; }
    public int getYear() { return year; }
    public abstract void displayDetails();
}
class Book extends ReadingMaterial {
    private String genre;
    public Book(String title, String author, int year, String genre) {
        super(title, author, year);
        this.genre = genre;
    }
    @Override
    public void displayDetails() {
        System.out.println("Book: " + getTitle() + " by " + getAuthor() + " (" + getYear() + "), genre: " + genre);
    }
}
class Magazine extends ReadingMaterial {
    private int issueNumber;
    public Magazine(String title, String author, int year, int issueNumber) {
        super(title, author, year);
        this.issueNumber = issueNumber;
    }
    @Override
    public void displayDetails() {
        System.out.println("Magazine: " + getTitle() + " by " + getAuthor() + " (" + getYear() + "), issue #" + issueNumber);
    }
}
public class Library {
    public static void main(String[] args) {
        ReadingMaterial[] items = {
            new Book("Himu", "Humayun Ahmed", 1990, "Fiction"),
            new Magazine("Kishor Alo", "Prothom Alo", 2024, 112)
        };
        for (ReadingMaterial r : items) r.displayDetails();
    }
}

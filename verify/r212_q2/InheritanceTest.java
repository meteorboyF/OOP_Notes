class Book {
    public int chapters;
    public int pages;
    public Book(int chapters, int pages) {
        this.chapters = chapters;
        this.pages = pages;
    }
    public void printSummary() {
        System.out.println("Chapters: " + chapters);
        System.out.println("Pages: " + pages);
    }
}
class EBook extends Book {
    public String format;
    public EBook() {
        this(0, 0, "unknown");
    }
    public EBook(int chapters, int pages, String format) {
        super(chapters, pages);
        this.format = format;
    }
    @Override
    public void printSummary() {
        super.printSummary();
        System.out.println("Format: " + format);
    }
}
public class InheritanceTest {
    public static void main(String[] args) {
        EBook java = new EBook();
        int chapters = 8, pages = 500;
        EBook c = new EBook(chapters, pages, "pdf");
        Book b = java;
        b.printSummary();
        b = c;
        b.printSummary();
    }
}

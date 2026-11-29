class Book {
    String title;
    String author;

    Book(String title, String author) {
        this.title = title;
        this.author = author;
    }

    void displayInfo() {
        System.out.println("Title: " + title + ", Author: " + author);
    }
}

public class Main {
    public static void main(String[] args) {
        Book b1 = new Book("Himu", "Humayun Ahmed");
        Book b2 = new Book("Clean Code", "Robert C. Martin");
        b1.displayInfo();
        b2.displayInfo();
    }
}

class Book {
    String title;
    String author;
    int pages;
    double price;
    boolean available;

    Book() { }                                   // default constructor

    Book(String title, String author, int pages, double price) {
        this.title = title;                      // this.field = parameter
        this.author = author;
        this.pages = pages;
        this.price = price;
        this.available = true;
    }

    void display() {
        System.out.println(title + " | " + author + " | " + pages + " pages | " + price + " Tk | available: " + available);
    }

    void applyDiscount(double percent) {
        price = price - price * percent / 100;
    }
}

public class Main {
    public static void main(String[] args) {
        Book b1 = new Book();
        Book b2 = new Book("Himu", "Humayun Ahmed", 120, 250);
        b1.display();
        b2.display();

        b2.applyDiscount(10);
        b2.display();

        Book b3 = b2;            // same object, two references
        b3.title = "Himu Rimande";
        b2.display();
        System.out.println(b2 == b3);
    }
}

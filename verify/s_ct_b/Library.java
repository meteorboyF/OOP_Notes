class LibraryBook {
    final String libraryName;
    String bookTitle;
    boolean isAvailable;
    int bookID;

    static {
        System.out.println("Accessing Library Network...");
    }

    {
        libraryName = "UNKNOWN";
        System.out.println("Loading Book Metadata...");
    }

    LibraryBook() {
        System.out.println("Library System Initialized");
        bookTitle = "Untitled";
        isAvailable = true;
    }

    LibraryBook(int bookID, String bookTitle, boolean isAvailable) {
        this.bookID = bookID;
        this.bookTitle = bookTitle;
        this.isAvailable = isAvailable;
        System.out.println("Library System Initialized");
        displayBookInfo();
    }

    void borrowBook() {
        if (isAvailable) {
            isAvailable = false;
            System.out.println("\"" + bookTitle + "\" borrowed");
        } else {
            System.out.println("\"" + bookTitle + "\" is not available");
        }
    }

    void returnBook() {
        isAvailable = true;
        System.out.println("\"" + bookTitle + "\" returned");
    }

    void displayBookInfo() {
        System.out.println("Library: " + libraryName + " | ID: " + bookID
                + " | Title: " + bookTitle + " | Available: " + isAvailable);
    }

    void transferBook(LibraryBook b) {
        System.out.println("Transferring \"" + bookTitle + "\" <-> \"" + b.bookTitle + "\"");
        String tempTitle = this.bookTitle;
        this.bookTitle = b.bookTitle;
        b.bookTitle = tempTitle;

        boolean tempAvail = this.isAvailable;
        this.isAvailable = b.isAvailable;
        b.isAvailable = tempAvail;
        System.out.println("Transfer complete");
    }
}

public class Library {
    public static void main(String[] args) {
        LibraryBook b1 = new LibraryBook();
        LibraryBook b2 = new LibraryBook(7, "Harry Potter", true);

        b2.borrowBook();
        b2.displayBookInfo();

        b2.borrowBook();            // already borrowed
        b2.displayBookInfo();

        b2.returnBook();
        b2.displayBookInfo();

        b2.borrowBook();
        b1.transferBook(b2);
        b1.displayBookInfo();
        b2.displayBookInfo();
    }
}

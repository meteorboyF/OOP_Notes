class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        setAge(age);
    }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getAge() { return age; }
    public void setAge(int age) {
        if (age > 0 && age < 120) this.age = age;
        else System.out.println("Invalid age for " + name + ": " + age);
    }
    public String getDetails() {
        return "Person: " + name + ", " + age;
    }
}

class Member extends Person {
    String memberId;

    public Member(String name, int age, String memberId) {
        super(name, age);
        this.memberId = memberId;
    }
    @Override
    public String getDetails() {
        return "Member: " + getName() + ", " + getAge() + ", " + memberId;
    }
}

class Librarian extends Person {
    String shift;
    Member[] helpedMembers = new Member[3];
    int count = 0;

    public Librarian(String name, int age, String shift) {
        super(name, age);
        this.shift = shift;
    }
    @Override
    public String getDetails() {
        return "Librarian: " + getName() + ", " + getAge() + ", " + shift;
    }
    public void helpMember(Member m) {
        if (count < helpedMembers.length) helpedMembers[count++] = m;
        else System.out.println("List full, cannot add " + m.getName());
    }
    public void helpedInfo() {
        System.out.println(getName() + " helped " + count + " member(s):");
        for (int i = 0; i < count; i++)
            System.out.println("  " + helpedMembers[i].getDetails());
    }
}

class Book {
    private String isbn, title, author;

    public Book(String isbn, String title, String author) {
        this.isbn = isbn;
        this.title = title;
        this.author = author;
    }
    public Book(String isbn, String title) {
        this(isbn, title, "Anonymous");
    }
    public String getTitle() { return title; }
    public String bookInfo() {
        return "Book: " + title + " by " + author + " (" + isbn + ")";
    }
}

class Loan {
    Member member;
    Book book;
    Librarian librarian;
    double fine = -1;

    public Loan(Member member, Book book, Librarian librarian) {
        this.member = member;
        this.book = book;
        this.librarian = librarian;
    }
    public void returnBook(int lateDays) {
        if (lateDays >= 0) fine = lateDays * 5;
    }
    public String getReport() {
        String f = (fine == -1) ? "Not returned" : String.valueOf(fine);
        return member.getName() + " borrowed " + book.getTitle() + " from " + librarian.getName() + ": " + f;
    }
}

public class LibraryMain {
    public static void main(String[] args) {
        Person[] people = {
            new Member("Rafi", 19, "M-01"),
            new Member("Sara", 150, "M-02"),
            new Member("Tanim", 21, "M-03"),
            new Librarian("Mr. Karim", 40, "Morning"),
            new Librarian("Ms. Laila", 35, "Evening")
        };
        int librarians = 0;
        for (Person p : people) {
            System.out.println(p.getDetails());
            if (p instanceof Librarian) librarians++;
        }
        System.out.println("Librarians: " + librarians);

        Librarian lib = (Librarian) people[3];
        lib.helpMember((Member) people[0]);
        lib.helpMember((Member) people[1]);
        lib.helpMember((Member) people[2]);
        lib.helpMember(new Member("Uma", 22, "M-04"));

        Book b1 = new Book("978-0134685991", "Effective Java", "Joshua Bloch");
        Book b2 = new Book("111-2223334445", "Folk Tales");
        System.out.println(b1.bookInfo());
        System.out.println(b2.bookInfo());

        Loan l1 = new Loan((Member) people[0], b1, lib);
        Loan l2 = new Loan((Member) people[2], b2, (Librarian) people[4]);
        Loan l3 = new Loan((Member) people[1], b2, lib);
        l1.returnBook(3);
        l2.returnBook(-2);
        l3.returnBook(0);

        System.out.println(l1.getReport());
        System.out.println(l2.getReport());
        System.out.println(l3.getReport());

        lib.helpedInfo();
        ((Librarian) people[4]).helpedInfo();
    }
}

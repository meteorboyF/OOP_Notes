// Lab Problem Set 03 (extended scenarios with a Main class) and Problem Set 04 (Point / Circle / Rectangle / Flag).
(function () {
  const { code } = OOP;
  OOP.labAdd('lab-ps3', [
    {
      id: 'p3-1', title: '1. University student portal + findTopper', short: 'final universityName, init block, marks[], static findTopper(Student[])',
      prompt: '<p>Student with rollNo, name, marks[] and a final universityName = "ABC University". A constructor and an init block that prints "Student Record Created". Methods calculateAverage() and displayInfo(). In Main: read 3 students with Scanner into an array, display each, and use a static method findTopper(Student[] s) to print the topper’s name.</p>',
      idea: '<p>findTopper is the “best so far” pattern on objects: keep a reference to the student with the highest average.</p>',
      stdin: '101 Ayan 78 85 90\n102 Bristy 92 88 95\n103 Chayan 70 65 80',
      code: code`
import java.util.Scanner;

class Student {
    int rollNo;
    String name;
    int[] marks;
    final String universityName = "ABC University";

    {
        System.out.println("Student Record Created");
    }

    Student(int rollNo, String name, int[] marks) {
        this.rollNo = rollNo;
        this.name = name;
        this.marks = marks;
    }

    double calculateAverage() {
        int sum = 0;
        for (int m : marks) sum += m;
        return (double) sum / marks.length;
    }

    void displayInfo() {
        System.out.printf("%d %s (%s) average %.2f%n", rollNo, name, universityName, calculateAverage());
    }

    static void findTopper(Student[] s) {
        Student top = s[0];
        for (Student st : s) if (st.calculateAverage() > top.calculateAverage()) top = st;
        System.out.println("Topper: " + top.name);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Student[] list = new Student[3];
        for (int i = 0; i < 3; i++) {
            System.out.print("roll name m1 m2 m3: ");
            int roll = sc.nextInt();
            String name = sc.next();
            int[] marks = {sc.nextInt(), sc.nextInt(), sc.nextInt()};
            list[i] = new Student(roll, name, marks);
        }
        for (Student s : list) s.displayInfo();
        Student.findTopper(list);
    }
}`
    },
    {
      id: 'p3-2', title: '2. Online banking application', short: 'final bankName, static totalAccounts, default + parameterised constructors',
      prompt: '<p>BankAccount with accountNumber, balance, final bankName = "XYZ Bank", static totalAccounts (incremented on creation), default and parameterised constructors, deposit(), withdraw() (if the balance is enough) and displayAccountInfo(). In Main: create 3 accounts, deposit and withdraw, and print the total.</p>',
      idea: '<p>Both constructors must increment the counter. A neat way: the default constructor calls <code>this(0, 0.0)</code>, so the counting code lives in one place.</p>',
      code: code`
class BankAccount {
    int accountNumber;
    double balance;
    final String bankName = "XYZ Bank";
    static int totalAccounts = 0;

    BankAccount() {
        this(0, 0.0);               // reuse the other constructor (counts too)
    }

    BankAccount(int accountNumber, double balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        totalAccounts++;
    }

    void deposit(double amount) {
        balance += amount;
        System.out.println("Deposited " + amount + " to " + accountNumber);
    }

    void withdraw(double amount) {
        if (amount <= balance) {
            balance -= amount;
            System.out.println("Withdrew " + amount + " from " + accountNumber);
        } else {
            System.out.println("Insufficient balance in " + accountNumber);
        }
    }

    void displayAccountInfo() {
        System.out.println(bankName + " #" + accountNumber + " balance " + balance);
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount a = new BankAccount(501, 3000);
        BankAccount b = new BankAccount(502, 800);
        BankAccount c = new BankAccount();
        a.withdraw(1200);
        b.withdraw(1000);
        c.deposit(450);
        a.displayAccountInfo();
        b.displayAccountInfo();
        c.displayAccountInfo();
        System.out.println("Total accounts: " + BankAccount.totalAccounts);
    }
}`
    },
    {
      id: 'p3-3', title: '3. Online movie ticket booking ("Avengers")', short: 'Jagged seats set up by the constructor',
      prompt: '<p>Movie with title, theaterName and a jagged seat array; the constructor sets up the details and seat availability. Methods bookSeat(int row, int seat) and showSeats(). In Main: create a Movie for "Avengers", read the row and seat from the user, then update and show the chart.</p>',
      idea: '<p>Same as PS02 #4; this time the seat array is passed to the constructor directly.</p>',
      stdin: '2\n0 2\n2 1',
      code: code`
import java.util.Scanner;

class Movie {
    String title, theaterName;
    int[][] seats;          // 0 = free, 1 = booked

    Movie(String title, String theaterName, int[][] seats) {
        this.title = title;
        this.theaterName = theaterName;
        this.seats = seats;
    }

    void bookSeat(int row, int seat) {
        if (row < 0 || row >= seats.length || seat < 0 || seat >= seats[row].length) {
            System.out.println("Invalid seat");
        } else if (seats[row][seat] == 1) {
            System.out.println("Seat already booked");
        } else {
            seats[row][seat] = 1;
            System.out.println("Seat " + row + "-" + seat + " booked for " + title);
        }
    }

    void showSeats() {
        System.out.println(title + " at " + theaterName);
        for (int[] row : seats) {
            for (int s : row) System.out.print(s + " ");
            System.out.println();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[][] seats = { new int[4], new int[6], new int[3] };
        Movie m = new Movie("Avengers", "Blockbuster", seats);
        System.out.print("How many bookings? ");
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.print("Row and seat: ");
            m.bookSeat(sc.nextInt(), sc.nextInt());
        }
        m.showSeats();
    }
}`
    },
    {
      id: 'p3-4', title: '4. Employee payroll + static calculateTotalPayroll', short: 'static companyName, bonus with Math.round',
      prompt: '<p>Employee with id, name, basicSalary and a static companyName = "TechCorp". Methods calculateBonus() (10%, Math.round) and displaySalarySlip(). In Main: input 5 employees, print each slip, and use a static method calculateTotalPayroll(Employee[] e) for the total.</p>',
      idea: '<p>Total payroll = Σ (basic + bonus). The static method loops over the array it receives.</p>',
      stdin: '1 Rafi 40000\n2 Mitu 52500\n3 Sami 31250\n4 Tania 45000\n5 Joy 60000',
      code: code`
import java.util.Scanner;

class Employee {
    int id;
    String name;
    double basicSalary;
    static String companyName = "TechCorp";

    Employee(int id, String name, double basicSalary) {
        this.id = id;
        this.name = name;
        this.basicSalary = basicSalary;
    }

    long calculateBonus() {
        return Math.round(basicSalary * 0.10);
    }

    void displaySalarySlip() {
        System.out.println(companyName + " | " + id + " " + name + " | basic " + basicSalary
                + " | bonus " + calculateBonus() + " | total " + (basicSalary + calculateBonus()));
    }

    static double calculateTotalPayroll(Employee[] e) {
        double total = 0;
        for (Employee x : e) total += x.basicSalary + x.calculateBonus();
        return total;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Employee[] staff = new Employee[5];
        for (int i = 0; i < 5; i++) staff[i] = new Employee(sc.nextInt(), sc.next(), sc.nextDouble());
        for (Employee e : staff) e.displaySalarySlip();
        System.out.println("Total payroll: " + Employee.calculateTotalPayroll(staff));
    }
}`
    },
    {
      id: 'p3-5', title: '5. Library management system', short: 'Book[5], issue/return by user choice',
      prompt: '<p>Book with id, title, author, isIssued; an init block printing "New Book Added to Library"; issueBook(), returnBook(), displayBook(). In Main: store 5 books, ask the user which book to issue/return, and display all statuses.</p>',
      idea: '<p>Read commands like “I 2” (issue book id 2) or “R 2” (return it) in a loop until “Q”.</p>',
      stdin: 'I 2\nI 2\nR 4\nI 5\nR 2\nQ',
      code: code`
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
}`
    },
    {
      id: 'p3-6', title: '6. Hotel room reservation (3 floors × 5 rooms)', short: 'Constructor fills the 2D array; bookRoom, checkAvailability, showRooms',
      prompt: '<p>Hotel rooms as a 2D array (floors × rooms). Class Hotel: a constructor that initialises rooms (0 = free), bookRoom(int floor, int room), checkAvailability(), showRooms(). In Main: a Hotel with 3 floors and 5 rooms, book rooms from user input, show the chart.</p>',
      idea: '<p>checkAvailability(floor, room) returns a boolean; showRooms prints the grid.</p>',
      stdin: '0 0\n1 4\n0 0\n2 2\n-1 -1',
      code: code`
import java.util.Scanner;

class Hotel {
    int[][] rooms;

    Hotel(int floors, int roomsPerFloor) {
        rooms = new int[floors][roomsPerFloor];
        for (int i = 0; i < floors; i++)
            for (int j = 0; j < roomsPerFloor; j++)
                rooms[i][j] = 0;
    }

    boolean checkAvailability(int floor, int room) {
        return rooms[floor][room] == 0;
    }

    void bookRoom(int floor, int room) {
        if (floor < 0 || floor >= rooms.length || room < 0 || room >= rooms[0].length) {
            System.out.println("Invalid room");
        } else if (!checkAvailability(floor, room)) {
            System.out.println("Room " + floor + "-" + room + " is already booked");
        } else {
            rooms[floor][room] = 1;
            System.out.println("Room " + floor + "-" + room + " booked");
        }
    }

    void showRooms() {
        for (int i = 0; i < rooms.length; i++) {
            System.out.print("Floor " + i + ": ");
            for (int j = 0; j < rooms[i].length; j++) System.out.print(rooms[i][j] + " ");
            System.out.println();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Hotel h = new Hotel(3, 5);
        while (true) {
            System.out.print("Floor and room (-1 -1 to stop): ");
            int f = sc.nextInt(), r = sc.nextInt();
            if (f == -1) break;
            h.bookRoom(f, r);
        }
        h.showRooms();
    }
}`
    },
    {
      id: 'p3-7', title: '7. Weather report system (WeatherReport[] for 7 days)', short: 'Weekly average and the hottest day',
      prompt: '<p>WeatherReport with day and temperatures[] (morning, evening), a constructor, calculateAverage(), findMaxTemperature() (Math.max). In Main: create reports for 7 days in an array, print the weekly average and the hottest day.</p>',
      idea: '<p>Each object handles its own day; Main combines them. The hottest day is the object whose findMaxTemperature() is largest.</p>',
      code: code`
class WeatherReport {
    String day;
    double[] temperatures;

    WeatherReport(String day, double morning, double evening) {
        this.day = day;
        temperatures = new double[]{morning, evening};
    }

    double calculateAverage() {
        return (temperatures[0] + temperatures[1]) / 2;
    }

    double findMaxTemperature() {
        return Math.max(temperatures[0], temperatures[1]);
    }
}

public class Main {
    public static void main(String[] args) {
        WeatherReport[] week = {
            new WeatherReport("Sat", 24, 31), new WeatherReport("Sun", 25, 33),
            new WeatherReport("Mon", 23, 29), new WeatherReport("Tue", 26, 35.5),
            new WeatherReport("Wed", 22, 28), new WeatherReport("Thu", 27, 34),
            new WeatherReport("Fri", 25, 32)
        };
        double sum = 0;
        WeatherReport hottest = week[0];
        for (WeatherReport w : week) {
            sum += w.calculateAverage();
            if (w.findMaxTemperature() > hottest.findMaxTemperature()) hottest = w;
        }
        System.out.printf("Weekly average: %.2f%n", sum / week.length);
        System.out.println("Hottest day: " + hottest.day + " (" + hottest.findMaxTemperature() + ")");
    }
}`
    },
    {
      id: 'p3-8', title: '8. Online quiz application', short: 'final TOTAL_QUESTIONS, static score, questions in arrays',
      prompt: '<p>Quiz with a final TOTAL_QUESTIONS = 5, a static score and checkAnswer(String userAnswer, String correctAnswer). In Main: store 5 questions and answers in arrays, ask each one, call checkAnswer(), and print the final score.</p>',
      idea: '<p>Two parallel arrays: <code>questions[i]</code> goes with <code>answers[i]</code>.</p>',
      stdin: 'JVM\n8\nfalse\nnew\nint',
      code: code`
import java.util.Scanner;

class Quiz {
    final int TOTAL_QUESTIONS = 5;
    static int score = 0;

    void checkAnswer(String userAnswer, String correctAnswer) {
        if (userAnswer.equalsIgnoreCase(correctAnswer)) score++;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] questions = {
            "Which program runs Java bytecode?",
            "How many primitive types does Java have?",
            "Default value of a boolean field?",
            "Keyword that creates an object?",
            "Return type of Math.pow?"
        };
        String[] answers = {"JVM", "8", "false", "new", "double"};
        Quiz q = new Quiz();
        for (int i = 0; i < q.TOTAL_QUESTIONS; i++) {
            System.out.print((i + 1) + ") " + questions[i] + " ");
            q.checkAnswer(sc.nextLine().trim(), answers[i]);
        }
        System.out.println();
        System.out.println("Final score: " + Quiz.score + "/" + q.TOTAL_QUESTIONS);
    }
}`
    },
    {
      id: 'p3-9', title: '9. Parking lot management', short: '10 lots, random cars, then park/remove by user', random: true,
      prompt: '<p>ParkingLot with lotNumber, isOccupied, a static totalCars, parkCar(int lotNumber), removeCar(int lotNumber). In Main: an array of 10 lots, randomly assign cars with Math.random(), let the user park/remove cars, and display the available slots and total parked.</p>',
      idea: '<p>parkCar/removeCar update both the lot and the static counter. The random part makes every run different.</p>',
      stdin: 'P 3\nR 3\nP 10\nQ',
      code: code`
import java.util.Scanner;

class ParkingLot {
    int lotNumber;
    boolean isOccupied;
    static int totalCars = 0;

    ParkingLot(int lotNumber) {
        this.lotNumber = lotNumber;
    }

    void parkCar() {
        if (isOccupied) System.out.println("Lot " + lotNumber + " is occupied");
        else { isOccupied = true; totalCars++; System.out.println("Parked at lot " + lotNumber); }
    }

    void removeCar() {
        if (!isOccupied) System.out.println("Lot " + lotNumber + " is already empty");
        else { isOccupied = false; totalCars--; System.out.println("Removed car from lot " + lotNumber); }
    }
}

public class Main {
    public static void main(String[] args) {
        ParkingLot[] lots = new ParkingLot[10];
        for (int i = 0; i < 10; i++) lots[i] = new ParkingLot(i + 1);

        for (int k = 0; k < 4; k++) {                 // random cars arrive
            int idx = (int) (Math.random() * 10);
            if (!lots[idx].isOccupied) lots[idx].parkCar();
        }

        Scanner sc = new Scanner(System.in);
        while (true) {
            System.out.print("P lot / R lot / Q: ");
            char c = sc.next().charAt(0);
            if (c == 'Q') break;
            int n = sc.nextInt();
            if (c == 'P') lots[n - 1].parkCar();
            else lots[n - 1].removeCar();
        }
        System.out.print("Available: ");
        for (ParkingLot l : lots) if (!l.isOccupied) System.out.print(l.lotNumber + " ");
        System.out.println("\nTotal cars parked: " + ParkingLot.totalCars);
    }
}`
    },
    {
      id: 'p3-10', title: '10. Student hostel system', short: 'Jagged floors, allocate/vacate via user input',
      prompt: '<p>Hostel with a jagged floors × rooms array, a static block printing “Hostel Management System Ready”, and allocateRoom(int floor, int room), vacateRoom(int floor, int room), displayRooms(). In Main: 3 floors with different numbers of rooms; allocate/vacate from user input; display the chart.</p>',
      idea: '<p>A boolean jagged array is enough (true = occupied). Validate with the per-row length.</p>',
      stdin: 'A 0 1\nA 2 3\nA 0 1\nV 2 3\nV 1 0\nA 1 9\nQ',
      code: code`
import java.util.Scanner;

class Hostel {
    boolean[][] occupied;

    static {
        System.out.println("Hostel Management System Ready");
    }

    Hostel(int[] roomsPerFloor) {
        occupied = new boolean[roomsPerFloor.length][];
        for (int i = 0; i < roomsPerFloor.length; i++) occupied[i] = new boolean[roomsPerFloor[i]];
    }

    boolean valid(int f, int r) {
        return f >= 0 && f < occupied.length && r >= 0 && r < occupied[f].length;
    }

    void allocateRoom(int f, int r) {
        if (!valid(f, r)) System.out.println("Room " + f + "-" + r + " does not exist");
        else if (occupied[f][r]) System.out.println("Room " + f + "-" + r + " is occupied");
        else { occupied[f][r] = true; System.out.println("Allocated " + f + "-" + r); }
    }

    void vacateRoom(int f, int r) {
        if (!valid(f, r) || !occupied[f][r]) System.out.println("Room " + f + "-" + r + " is not occupied");
        else { occupied[f][r] = false; System.out.println("Vacated " + f + "-" + r); }
    }

    void displayRooms() {
        for (int i = 0; i < occupied.length; i++) {
            System.out.print("Floor " + i + ": ");
            for (boolean b : occupied[i]) System.out.print(b ? "X " : "_ ");
            System.out.println();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Hostel h = new Hostel(new int[]{3, 2, 4});
        while (true) {
            System.out.print("A/V floor room, or Q: ");
            char c = sc.next().charAt(0);
            if (c == 'Q') break;
            int f = sc.nextInt(), r = sc.nextInt();
            if (c == 'A') h.allocateRoom(f, r);
            else h.vacateRoom(f, r);
        }
        h.displayRooms();
    }
}`
    }
  ]);

  // ====================================================================== PROBLEM SET 04
  const pointCircle = code`
class Point {
    int x, y;
    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }
    public double distance(Point p) {
        return Math.sqrt(Math.pow(x - p.x, 2) + Math.pow(y - p.y, 2));
    }
}
class Circle {
    Point center;
    double radius;
    Circle(Point center, double radius) {
        this.center = center;
        this.radius = radius;
    }
    public boolean pointInsideCircle(Point p) {
        return center.distance(p) < radius;
    }
    public boolean circleInsideCircle(Circle C) {          // is C inside this circle?
        return center.distance(C.center) + C.radius <= radius;
    }
}`;
  const rect = code`
class Rectangle {
    Point bottomLeft, topRight;
    Rectangle(Point bottomLeft, Point topRight) {
        this.bottomLeft = bottomLeft;
        this.topRight = topRight;
    }
    public boolean circleInsideRectangle(Circle R) {
        return R.center.x - R.radius >= bottomLeft.x && R.center.x + R.radius <= topRight.x
            && R.center.y - R.radius >= bottomLeft.y && R.center.y + R.radius <= topRight.y;
    }
    public boolean RectangleInsideRectangle(Rectangle R) {
        return R.bottomLeft.x >= bottomLeft.x && R.bottomLeft.y >= bottomLeft.y
            && R.topRight.x <= topRight.x && R.topRight.y <= topRight.y;
    }
}`;
  OOP.labAdd('lab-ps4', [
    {
      id: 'p4-1', title: 'Point.distance + Circle.pointInsideCircle + circleInsideCircle', short: 'Objects as attributes and parameters',
      prompt: '<p>Point(x, y) with <code>public double distance(Point p)</code>. Circle(center: Point, radius: double) with <code>public boolean pointInsideCircle(Point p)</code> and <code>public boolean circleInsideCircle(Circle C)</code>, which checks whether C lies inside this circle.</p>',
      idea: '<p>Point inside: distance(center, p) &lt; r. Circle C inside: the farthest point of C from our centre is <code>d + C.r</code>, which must be ≤ our r. Draw it: d is the distance between the centres.</p>',
      code: pointCircle + code`

public class Main {
    public static void main(String[] args) {
        Point a = new Point(0, 0), b = new Point(3, 4);
        System.out.println("distance = " + a.distance(b));

        Circle big = new Circle(new Point(0, 0), 10);
        System.out.println(big.pointInsideCircle(new Point(3, 4)));   // 5 < 10
        System.out.println(big.pointInsideCircle(new Point(6, 8)));   // exactly 10 → on the edge
        System.out.println(big.pointInsideCircle(new Point(9, 9)));   // 12.7 > 10

        Circle red = new Circle(new Point(2, 2), 3);
        Circle yellow = new Circle(new Point(7, 0), 5);
        System.out.println("red inside big? " + big.circleInsideCircle(red));      // 2.83 + 3 <= 10
        System.out.println("yellow inside big? " + big.circleInsideCircle(yellow)); // 7 + 5 > 10
    }
}`
    },
    {
      id: 'p4-2', title: 'Rectangle: circleInsideRectangle + RectangleInsideRectangle', short: 'bottomLeft / topRight corners',
      prompt: '<p>Rectangle with bottomLeft(Point) and topRight(Point). Methods <code>circleInsideRectangle(Circle R)</code> and <code>RectangleInsideRectangle(Rectangle R)</code>.</p>',
      idea: '<p>A circle fits if its leftmost (x − r), rightmost (x + r), lowest (y − r) and highest (y + r) points are all within the rectangle’s edges. A rectangle fits if both of its corners are within the outer one.</p>',
      code: pointCircle + '\n' + rect + code`

public class Main {
    public static void main(String[] args) {
        Rectangle big = new Rectangle(new Point(0, 0), new Point(20, 10));
        Circle c1 = new Circle(new Point(5, 5), 3);
        Circle c2 = new Circle(new Point(18, 5), 3);
        System.out.println("c1 inside? " + big.circleInsideRectangle(c1));   // 2..8 × 2..8
        System.out.println("c2 inside? " + big.circleInsideRectangle(c2));   // x goes to 21 > 20

        Rectangle orange = new Rectangle(new Point(12, 2), new Point(18, 8));
        Rectangle wide = new Rectangle(new Point(-1, 1), new Point(5, 4));
        System.out.println("orange inside? " + big.RectangleInsideRectangle(orange));
        System.out.println("wide inside? " + big.RectangleInsideRectangle(wide));
    }
}`
    },
    {
      id: 'p4-3', title: 'BangladeshiFlag.isBalanced()', short: 'Circle exactly centred, not touching',
      prompt: '<p>BangladeshiFlag with R (Rectangle) and C (Circle). <code>public boolean isBalanced()</code> checks that the circle sits exactly in the middle of the rectangle without touching it.</p>',
      idea: '<p>Two conditions: (1) the circle’s centre equals the rectangle’s centre ((bl.x + tr.x)/2, (bl.y + tr.y)/2); (2) it doesn’t touch: every edge distance must be <b>strictly</b> greater than r. Use doubles for the middle, since (0 + 5)/2 with ints would be 2.</p>',
      code: pointCircle + '\n' + rect + code`

class BangladeshiFlag {
    Rectangle R;
    Circle C;
    BangladeshiFlag(Rectangle R, Circle C) {
        this.R = R;
        this.C = C;
    }
    public boolean isBalanced() {
        double midX = (R.bottomLeft.x + R.topRight.x) / 2.0;
        double midY = (R.bottomLeft.y + R.topRight.y) / 2.0;
        boolean centred = C.center.x == midX && C.center.y == midY;
        boolean notTouching = C.center.x - C.radius > R.bottomLeft.x && C.center.x + C.radius < R.topRight.x
                           && C.center.y - C.radius > R.bottomLeft.y && C.center.y + C.radius < R.topRight.y;
        return centred && notTouching;
    }
}

public class Main {
    public static void main(String[] args) {
        Rectangle field = new Rectangle(new Point(0, 0), new Point(10, 6));
        BangladeshiFlag good = new BangladeshiFlag(field, new Circle(new Point(5, 3), 2));
        BangladeshiFlag touching = new BangladeshiFlag(field, new Circle(new Point(5, 3), 3));
        BangladeshiFlag offCentre = new BangladeshiFlag(field, new Circle(new Point(4, 3), 2));
        System.out.println("good: " + good.isBalanced());
        System.out.println("touching: " + touching.isBalanced());
        System.out.println("off-centre: " + offCentre.isBalanced());
    }
}`
    }
  ]);
})();

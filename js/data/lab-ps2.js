// Lab Problem Set 02 (scenario-based). Outputs from real Java runs.
(function () {
  const { code } = OOP;
  OOP.labAdd('lab-ps2', [
    {
      id: 'p2-1', title: '1. Online shopping cart', short: 'Product[] + Scanner + static calculateTotal()',
      prompt: '<p>Class Product (name, price, quantity) with a constructor. Read 5 products from the user into an array, print a bill, and use a static method calculateTotal() for the total.</p>',
      idea: '<p>The static method receives the array: <code>static double calculateTotal(Product[] items)</code>. Inside, it loops and adds price × quantity.</p>',
      stdin: 'Rice 80 5\nOil 190 2\nEgg 12 12\nMilk 95 3\nSugar 140 1',
      code: code`
import java.util.Scanner;

class Product {
    String name;
    double price;
    int quantity;

    Product(String name, double price, int quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    double cost() {
        return price * quantity;
    }

    static double calculateTotal(Product[] items) {
        double total = 0;
        for (Product p : items) total += p.cost();
        return total;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Product[] cart = new Product[5];
        for (int i = 0; i < cart.length; i++) {
            System.out.print("Product " + (i + 1) + " (name price qty): ");
            cart[i] = new Product(sc.next(), sc.nextDouble(), sc.nextInt());
        }
        System.out.println("\n----- BILL -----");
        for (Product p : cart) {
            System.out.printf("%-6s %6.2f x %2d = %8.2f%n", p.name, p.price, p.quantity, p.cost());
        }
        System.out.printf("TOTAL = %.2f%n", Product.calculateTotal(cart));
    }
}`
    },
    {
      id: 'p2-2', title: '2. Student grade management (2D array)', short: 'Static block, subjects × tests, average per subject, grade',
      prompt: '<p>Class Student with name, roll and a 2D array marks (rows = subjects, columns = tests). A static block prints “Grade Management System Initialized”. Input marks with Scanner, calculate the average per subject, and show a grade using Math functions.</p>',
      idea: '<p>One row per subject: sum the row, divide by the number of tests, then <code>Math.round</code> the overall average to grade it.</p>',
      stdin: 'Nusrat 101\n78 82 90\n65 70 72\n88 95 91',
      code: code`
import java.util.Scanner;

class Student {
    String name;
    int roll;
    int[][] marks = new int[3][3];   // 3 subjects × 3 tests

    static {
        System.out.println("Grade Management System Initialized");
    }

    Student(String name, int roll) {
        this.name = name;
        this.roll = roll;
    }

    double subjectAverage(int s) {
        int sum = 0;
        for (int t = 0; t < marks[s].length; t++) sum += marks[s][t];
        return (double) sum / marks[s].length;
    }

    char grade() {
        double total = 0;
        for (int s = 0; s < marks.length; s++) total += subjectAverage(s);
        long avg = Math.round(total / marks.length);
        if (avg >= 80) return 'A';
        if (avg >= 65) return 'B';
        if (avg >= 50) return 'C';
        return 'F';
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name and roll: ");
        Student st = new Student(sc.next(), sc.nextInt());
        for (int s = 0; s < 3; s++) {
            System.out.print("Subject " + (s + 1) + " test marks: ");
            for (int t = 0; t < 3; t++) st.marks[s][t] = sc.nextInt();
        }
        System.out.println();
        for (int s = 0; s < 3; s++) {
            System.out.printf("Subject %d average: %.2f%n", s + 1, st.subjectAverage(s));
        }
        System.out.println(st.name + " (" + st.roll + ") grade: " + st.grade());
    }
}`
    },
    {
      id: 'p2-3', title: '3. Banking system (static + constructor + final)', short: 'final bankName, static totalAccounts',
      prompt: '<p>Class BankAccount with accountNumber, balance, a final bankName = "ABC Bank", a static totalAccounts, a constructor, and deposit(), withdraw(), displayInfo(). Create several accounts and display the total.</p>',
      idea: '<p>The CT1 pattern in miniature. withdraw() must refuse when the balance is too low.</p>',
      code: code`
class BankAccount {
    final String bankName = "ABC Bank";
    int accountNumber;
    double balance;
    static int totalAccounts = 0;

    BankAccount(int accountNumber, double balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        totalAccounts++;
    }

    void deposit(double amount) {
        balance += amount;
    }

    void withdraw(double amount) {
        if (amount > balance) System.out.println("Account " + accountNumber + ": insufficient balance");
        else balance -= amount;
    }

    void displayInfo() {
        System.out.println(bankName + " | " + accountNumber + " | " + balance);
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount a = new BankAccount(1, 1000);
        BankAccount b = new BankAccount(2, 250);
        BankAccount c = new BankAccount(3, 0);
        a.deposit(500);
        b.withdraw(400);
        c.deposit(75.5);
        a.displayInfo();
        b.displayInfo();
        c.displayInfo();
        System.out.println("Accounts created: " + BankAccount.totalAccounts);
    }
}`
    },
    {
      id: 'p2-4', title: '4. Movie ticket booking (jagged seats)', short: 'Movie with a boolean[][] jagged array',
      prompt: '<p>Movie with title, theaterName and a jagged array of seat availability (rows of different lengths). Ask the user for a row and seat number, update availability, and print the updated chart.</p>',
      idea: '<p>Validate <code>row &lt; seats.length</code> and <code>seat &lt; seats[row].length</code> before booking; reject a seat that is already booked.</p>',
      stdin: '1 2\n0 0\n1 2\n2 5',
      code: code`
import java.util.Scanner;

class Movie {
    String title, theaterName;
    boolean[][] booked;

    Movie(String title, String theaterName, int[] rowSizes) {
        this.title = title;
        this.theaterName = theaterName;
        booked = new boolean[rowSizes.length][];
        for (int i = 0; i < rowSizes.length; i++) booked[i] = new boolean[rowSizes[i]];
    }

    void book(int row, int seat) {
        if (row < 0 || row >= booked.length || seat < 0 || seat >= booked[row].length)
            System.out.println("Seat (" + row + "," + seat + ") does not exist");
        else if (booked[row][seat])
            System.out.println("Seat (" + row + "," + seat + ") already booked");
        else {
            booked[row][seat] = true;
            System.out.println("Booked seat (" + row + "," + seat + ")");
        }
    }

    void showChart() {
        System.out.println(title + " @ " + theaterName + "  (O = free, X = booked)");
        for (int i = 0; i < booked.length; i++) {
            System.out.print("Row " + i + ": ");
            for (int j = 0; j < booked[i].length; j++) System.out.print(booked[i][j] ? "X " : "O ");
            System.out.println();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Movie m = new Movie("Avengers", "Star Cineplex", new int[]{3, 5, 4});
        for (int k = 0; k < 4; k++) {
            System.out.print("Row and seat: ");
            m.book(sc.nextInt(), sc.nextInt());
        }
        m.showChart();
    }
}`
    },
    {
      id: 'p2-5', title: '5. Employee payroll (static method + Math.round)', short: 'calculateBonus(Employee e) = 10%',
      prompt: '<p>Employee with name, id, salary. A static method calculateBonus(Employee e) gives 10% of the salary as bonus, rounded with Math.round(). Input 3 employees and print salary + bonus.</p>',
      idea: '<p>A static method has no <code>this</code>, so the employee is passed as a parameter.</p>',
      stdin: 'Rafi 1 45555\nMitu 2 38000\nSami 3 52345',
      code: code`
import java.util.Scanner;

class Employee {
    String name;
    int id;
    double salary;

    Employee(String name, int id, double salary) {
        this.name = name;
        this.id = id;
        this.salary = salary;
    }

    static long calculateBonus(Employee e) {
        return Math.round(e.salary * 0.10);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Employee[] list = new Employee[3];
        for (int i = 0; i < 3; i++) {
            System.out.print("name id salary: ");
            list[i] = new Employee(sc.next(), sc.nextInt(), sc.nextDouble());
        }
        System.out.println();
        for (Employee e : list) {
            long bonus = Employee.calculateBonus(e);
            System.out.println(e.id + " " + e.name + ": salary " + e.salary + " + bonus " + bonus + " = " + (e.salary + bonus));
        }
    }
}`
    },
    {
      id: 'p2-6', title: '6. Library management (init block + array)', short: 'issueBook / returnBook',
      prompt: '<p>Book with title, author, isIssued. An initialization block prints “New Book Record Created”. Store books in an array; write issueBook() and returnBook() and demonstrate them.</p>',
      idea: '<p>The init block message prints once per book. Each method checks the current state first.</p>',
      code: code`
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
}`
    },
    {
      id: 'p2-7', title: '7. Gym membership (static block + Scanner)', short: 'Minor membership if age < 18',
      prompt: '<p>Member with name, age, planType. A static block prints “Welcome to FitLife Gym”. Read details with Scanner. If age &lt; 18 print “Minor Membership”; otherwise assign Monthly or Yearly by the user’s choice.</p>',
      idea: '<p>Read the plan choice only when it is needed (age ≥ 18).</p>',
      stdin: 'Arif 25 Y\nTasin 16\nNabila 30 M',
      code: code`
import java.util.Scanner;

public class Member {
    String name;
    int age;
    String planType;

    static {
        System.out.println("Welcome to FitLife Gym");
    }

    Member(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        for (int i = 0; i < 3; i++) {
            System.out.print("Name and age: ");
            Member m = new Member(sc.next(), sc.nextInt());
            if (m.age < 18) {
                m.planType = "Minor Membership";
            } else {
                System.out.print("Plan (M = Monthly, Y = Yearly): ");
                char c = sc.next().charAt(0);
                m.planType = (c == 'Y' || c == 'y') ? "Yearly" : "Monthly";
            }
            System.out.println(m.name + " -> " + m.planType);
        }
    }
}`
    },
    {
      id: 'p2-8', title: '8. Weather report (7 × 2 array + Math.max/min)', short: 'Weekly average, max, min',
      prompt: '<p>Store daily temperatures (7 days × morning/evening) in a 2D array. Class WeatherReport has methods for the weekly average and the max/min temperature (Math.max / Math.min).</p>',
      idea: '<p>Start max and min at the first cell, then update with <code>max = Math.max(max, t)</code> while visiting every cell.</p>',
      code: code`
class WeatherReport {
    double[][] temps;

    WeatherReport(double[][] temps) {
        this.temps = temps;
    }

    double average() {
        double sum = 0;
        int count = 0;
        for (double[] day : temps)
            for (double t : day) { sum += t; count++; }
        return sum / count;
    }

    double max() {
        double m = temps[0][0];
        for (double[] day : temps)
            for (double t : day) m = Math.max(m, t);
        return m;
    }

    double min() {
        double m = temps[0][0];
        for (double[] day : temps)
            for (double t : day) m = Math.min(m, t);
        return m;
    }
}

public class Main {
    public static void main(String[] args) {
        double[][] week = {
            {24.5, 31.0}, {25.0, 32.5}, {23.0, 29.0}, {22.5, 28.0},
            {26.0, 34.0}, {27.5, 35.5}, {25.5, 33.0}
        };
        WeatherReport w = new WeatherReport(week);
        System.out.printf("Weekly average: %.2f%n", w.average());
        System.out.println("Max: " + w.max());
        System.out.println("Min: " + w.min());
    }
}`
    },
    {
      id: 'p2-9', title: '9. Flight reservation (static + array)', short: '“Flight Full” when no seats',
      prompt: '<p>Flight with flightNumber, destination, availableSeats, and a static totalFlights. Create an array of flights, let the user book tickets, and print “Flight Full” when no seats are left. Display the total flights created.</p>',
      idea: '<p>Find the flight the user chose in the array, then check its seats before booking.</p>',
      stdin: 'BG101 2\nBS202 1\nBS202 1\nXX999 1',
      code: code`
import java.util.Scanner;

class Flight {
    String flightNumber, destination;
    int availableSeats;
    static int totalFlights = 0;

    Flight(String flightNumber, String destination, int availableSeats) {
        this.flightNumber = flightNumber;
        this.destination = destination;
        this.availableSeats = availableSeats;
        totalFlights++;
    }

    void book(int n) {
        if (availableSeats == 0) System.out.println(flightNumber + ": Flight Full");
        else if (n > availableSeats) System.out.println(flightNumber + ": only " + availableSeats + " seat(s) left");
        else {
            availableSeats -= n;
            System.out.println(flightNumber + " to " + destination + ": booked " + n + ", " + availableSeats + " left");
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Flight[] flights = { new Flight("BG101", "Chattogram", 3), new Flight("BS202", "Sylhet", 1) };
        for (int k = 0; k < 4; k++) {
            System.out.print("Flight and tickets: ");
            String no = sc.next();
            int n = sc.nextInt();
            boolean found = false;
            for (Flight f : flights) {
                if (f.flightNumber.equals(no)) { f.book(n); found = true; }
            }
            if (!found) System.out.println(no + ": no such flight");
        }
        System.out.println("Total flights: " + Flight.totalFlights);
    }
}`,
      tips: ['Compare Strings with <code>.equals()</code>, not <code>==</code>.']
    },
    {
      id: 'p2-10', title: '10. Sports tournament (jagged scores + static findWinner)', short: 'Highest average score wins',
      prompt: '<p>Class Team with name and a jagged array of scores (teams played different numbers of matches). A static method findWinner(Team[] teams) finds the team with the highest average. Print the winner.</p>',
      idea: '<p>Each Team holds its own <code>int[] scores</code>, and together the teams form the “jagged” structure. Compare averages, not totals.</p>',
      code: code`
class Team {
    String name;
    int[] scores;

    Team(String name, int[] scores) {
        this.name = name;
        this.scores = scores;
    }

    double average() {
        int sum = 0;
        for (int s : scores) sum += s;
        return (double) sum / scores.length;
    }

    static Team findWinner(Team[] teams) {
        Team best = teams[0];
        for (Team t : teams) {
            if (t.average() > best.average()) best = t;
        }
        return best;
    }
}

public class Main {
    public static void main(String[] args) {
        Team[] teams = {
            new Team("Tigers", new int[]{3, 1, 2}),
            new Team("Eagles", new int[]{2, 4}),
            new Team("Sharks", new int[]{1, 0, 5, 2})
        };
        for (Team t : teams) System.out.printf("%s average %.2f%n", t.name, t.average());
        System.out.println("Winner: " + Team.findWinner(teams).name);
    }
}`
    },
    {
      id: 'p2-11', title: '11. School report card (Math.floor)', short: 'marks[5], floor of the average, grade',
      prompt: '<p>Student with name, roll and marks[], set by a constructor. Input marks for 5 subjects, calculate the average with Math.floor(), and print a grade (A, B, C).</p>',
      idea: '<p><code>Math.floor(83.8)</code> → 83.0: it always rounds <b>down</b>.</p>',
      stdin: '81 77 90 85 86',
      code: code`
import java.util.Scanner;

class Student {
    String name;
    int roll;
    int[] marks;

    Student(String name, int roll) {
        this.name = name;
        this.roll = roll;
        marks = new int[5];
    }

    double average() {
        int sum = 0;
        for (int m : marks) sum += m;
        return Math.floor((double) sum / marks.length);
    }

    char grade() {
        double a = average();
        if (a >= 80) return 'A';
        if (a >= 65) return 'B';
        return 'C';
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Student s = new Student("Jannat", 42);
        System.out.print("Enter 5 marks: ");
        for (int i = 0; i < 5; i++) s.marks[i] = sc.nextInt();
        System.out.println();
        System.out.println(s.name + " (" + s.roll + ") average " + s.average() + ", grade " + s.grade());
    }
}`
    },
    {
      id: 'p2-12', title: '12. Online quiz (final + static score)', short: 'checkAnswer updates a static score',
      prompt: '<p>Class Quiz with a final totalQuestions = 5, a static score, and checkAnswer(String userAnswer, String correctAnswer), which updates the score. Ask the user 5 questions and print the final score.</p>',
      idea: '<p>Compare ignoring case with <code>equalsIgnoreCase</code>. Since score is static, use it as <code>Quiz.score</code>.</p>',
      stdin: 'Dhaka\n4\njava\nBlue\n100',
      code: code`
import java.util.Scanner;

class Quiz {
    final int totalQuestions = 5;
    static int score = 0;

    void checkAnswer(String userAnswer, String correctAnswer) {
        if (userAnswer.trim().equalsIgnoreCase(correctAnswer)) {
            score++;
            System.out.println("Correct!");
        } else {
            System.out.println("Wrong, answer: " + correctAnswer);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Quiz q = new Quiz();
        String[] questions = {"Capital of Bangladesh?", "2 + 2 = ?", "Language of this course?", "Colour of a clear sky?", "Water boils at ? °C"};
        String[] answers = {"Dhaka", "4", "Java", "Blue", "100"};
        for (int i = 0; i < q.totalQuestions; i++) {
            System.out.print(questions[i] + " ");
            q.checkAnswer(sc.nextLine(), answers[i]);
        }
        System.out.println("Score: " + Quiz.score + "/" + q.totalQuestions);
    }
}`
    },
    {
      id: 'p2-13', title: '13. Banking PIN verification', short: 'static block + final PIN + Scanner',
      prompt: '<p>Class Bank with a static block printing “Secure Banking System Ready”. Store the PIN as a final variable. Ask for the PIN; show the balance if correct, otherwise “Access Denied”.</p>',
      idea: '<p>Give 3 attempts with a loop and <code>break</code> on success.</p>',
      stdin: '1111\n4321',
      code: code`
import java.util.Scanner;

public class Bank {
    final int PIN = 4321;
    double balance = 25750.75;

    static {
        System.out.println("Secure Banking System Ready");
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Bank bank = new Bank();
        for (int attempt = 1; attempt <= 3; attempt++) {
            System.out.print("Enter PIN: ");
            int pin = sc.nextInt();
            if (pin == bank.PIN) {
                System.out.println("Balance: " + bank.balance);
                break;
            } else {
                System.out.println("Access Denied");
            }
        }
    }
}`
    },
    {
      id: 'p2-14', title: '14. Hospital: init block assigns the ward', short: 'Patient[] with default “General Ward”',
      prompt: '<p>Patient with name, id and disease. An initialization block assigns “General Ward” by default. Store multiple patients in an array and display their details and ward.</p>',
      idea: '<p>The init block gives every patient the default ward. You may still change it later for one patient.</p>',
      code: code`
class Patient {
    String name, disease, ward;
    int id;

    {
        ward = "General Ward";
    }

    Patient(String name, int id, String disease) {
        this.name = name;
        this.id = id;
        this.disease = disease;
    }

    void show() {
        System.out.println(id + " " + name + " (" + disease + ") -> " + ward);
    }
}

public class Main {
    public static void main(String[] args) {
        Patient[] list = {
            new Patient("Karim", 1, "Fever"),
            new Patient("Sadia", 2, "Fracture"),
            new Patient("Joy", 3, "Dengue")
        };
        list[2].ward = "ICU";
        for (Patient p : list) p.show();
    }
}`
    },
    {
      id: 'p2-15', title: '15. Hotel room booking (2D array, 0/1)', short: 'bookRoom(floor, room), checkAvailability()',
      prompt: '<p>A hotel as a 2D array (0 = available, 1 = booked). Class Hotel with bookRoom(int floor, int roomNo) and checkAvailability(). Let the user book rooms and print the updated status.</p>',
      idea: '<p>Validate both indices, then check the cell value before setting it to 1.</p>',
      stdin: '0 1\n2 3\n0 1\n5 0',
      code: code`
import java.util.Scanner;

class Hotel {
    int[][] rooms;

    Hotel(int floors, int perFloor) {
        rooms = new int[floors][perFloor];
    }

    void bookRoom(int floor, int roomNo) {
        if (floor < 0 || floor >= rooms.length || roomNo < 0 || roomNo >= rooms[floor].length)
            System.out.println("Invalid room");
        else if (rooms[floor][roomNo] == 1)
            System.out.println("Room " + floor + "-" + roomNo + " already booked");
        else {
            rooms[floor][roomNo] = 1;
            System.out.println("Room " + floor + "-" + roomNo + " booked");
        }
    }

    int checkAvailability() {
        int free = 0;
        for (int[] f : rooms) for (int r : f) if (r == 0) free++;
        return free;
    }

    void show() {
        for (int i = 0; i < rooms.length; i++) {
            System.out.print("Floor " + i + ": ");
            for (int r : rooms[i]) System.out.print(r + " ");
            System.out.println();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Hotel h = new Hotel(3, 4);
        for (int k = 0; k < 4; k++) {
            System.out.print("Floor and room: ");
            h.bookRoom(sc.nextInt(), sc.nextInt());
        }
        h.show();
        System.out.println("Available rooms: " + h.checkAvailability());
    }
}`
    },
    {
      id: 'p2-16', title: '16. Voting system (static isEligible)', short: 'Voter[] + static method',
      prompt: '<p>Voter with name and age. A static method isEligible(int age) checks for 18 or above. Store voters in an array and print whether each is eligible.</p>',
      idea: '<p>The static method needs only the age, not the whole object.</p>',
      code: code`
class Voter {
    String name;
    int age;

    Voter(String name, int age) {
        this.name = name;
        this.age = age;
    }

    static boolean isEligible(int age) {
        return age >= 18;
    }
}

public class Main {
    public static void main(String[] args) {
        Voter[] voters = { new Voter("Rina", 22), new Voter("Tutul", 17), new Voter("Habib", 18) };
        for (Voter v : voters) {
            System.out.println(v.name + " (" + v.age + "): " + (Voter.isEligible(v.age) ? "Eligible" : "Not eligible"));
        }
    }
}`
    },
    {
      id: 'p2-17', title: '17. Inventory management (sell items)', short: 'Item[] + Scanner, “Out of Stock”',
      prompt: '<p>Item with id, name, quantity. Input 5 items into an array, let the user “sell” items (decrease quantity), and print “Out of Stock” when the quantity reaches 0.</p>',
      idea: '<p>Search the array by id; refuse to sell more than the stock.</p>',
      stdin: '1 Pen 10\n2 Pencil 3\n3 Eraser 1\n4 Ruler 5\n5 Marker 2\n3 1\n2 5\n2 3\n9 1',
      code: code`
import java.util.Scanner;

class Item {
    int id;
    String name;
    int quantity;

    Item(int id, String name, int quantity) {
        this.id = id;
        this.name = name;
        this.quantity = quantity;
    }

    void sell(int n) {
        if (quantity == 0) System.out.println(name + ": Out of Stock");
        else if (n > quantity) System.out.println(name + ": only " + quantity + " left");
        else {
            quantity -= n;
            System.out.println("Sold " + n + " " + name + ", left " + quantity);
            if (quantity == 0) System.out.println(name + ": Out of Stock");
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Item[] items = new Item[5];
        for (int i = 0; i < 5; i++) items[i] = new Item(sc.nextInt(), sc.next(), sc.nextInt());
        for (int k = 0; k < 4; k++) {
            System.out.print("Sell (id qty): ");
            int id = sc.nextInt(), qty = sc.nextInt();
            Item found = null;
            for (Item it : items) if (it.id == id) found = it;
            if (found == null) System.out.println("No item with id " + id);
            else found.sell(qty);
        }
    }
}`
    },
    {
      id: 'p2-18', title: '18. Parking lot (static count + Math.random)', short: 'Random free slot for each car', random: true,
      prompt: '<p>ParkingLot with lotNumber and isOccupied. A static variable counts the cars parked. Randomly assign parking slots to cars, and display the total parked and the available slots.</p>',
      idea: '<p>Pick a random index with <code>(int) (Math.random() * lots.length)</code>; if it is taken, pick again (only while free slots remain).</p>',
      code: code`
class ParkingLot {
    int lotNumber;
    boolean isOccupied;
    static int totalCars = 0;

    ParkingLot(int lotNumber) {
        this.lotNumber = lotNumber;
    }

    void park() {
        isOccupied = true;
        totalCars++;
    }
}

public class Main {
    public static void main(String[] args) {
        ParkingLot[] lots = new ParkingLot[8];
        for (int i = 0; i < lots.length; i++) lots[i] = new ParkingLot(i + 1);

        for (int car = 1; car <= 5; car++) {
            int idx;
            do {
                idx = (int) (Math.random() * lots.length);
            } while (lots[idx].isOccupied);
            lots[idx].park();
            System.out.println("Car " + car + " -> lot " + lots[idx].lotNumber);
        }
        System.out.println("Cars parked: " + ParkingLot.totalCars);
        System.out.print("Free lots: ");
        for (ParkingLot l : lots) if (!l.isOccupied) System.out.print(l.lotNumber + " ");
        System.out.println();
    }
}`
    },
    {
      id: 'p2-19', title: '19. Bank interest calculator (final + Math.pow)', short: 'Compound interest',
      prompt: '<p>BankAccount with balance and a final INTEREST_RATE = 5.0. calculateInterest() computes the yearly interest using Math.pow(). Input several accounts and print the interest for each.</p>',
      idea: '<p>Compound interest for n years: <code>balance × (1 + r/100)ⁿ − balance</code>. With n = 1 it is just 5% of the balance.</p>',
      stdin: '3\n10000\n2500.5\n80000',
      code: code`
import java.util.Scanner;

class BankAccount {
    final double INTEREST_RATE = 5.0;
    double balance;

    BankAccount(double balance) {
        this.balance = balance;
    }

    double calculateInterest(int years) {
        return balance * Math.pow(1 + INTEREST_RATE / 100, years) - balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("How many accounts? ");
        int n = sc.nextInt();
        BankAccount[] acc = new BankAccount[n];
        for (int i = 0; i < n; i++) {
            System.out.print("Balance " + (i + 1) + ": ");
            acc[i] = new BankAccount(sc.nextDouble());
        }
        System.out.println();
        for (BankAccount a : acc) {
            System.out.printf("%.2f -> 1 year: %.2f, 3 years: %.2f%n", a.balance, a.calculateInterest(1), a.calculateInterest(3));
        }
    }
}`
    },
    {
      id: 'p2-20', title: '20. Student hostel (jagged rooms + static block)', short: 'allocateRoom(floor, room), displayRooms()',
      prompt: '<p>Class Hostel with a jagged array for floors (different numbers of rooms per floor), a static block printing “Welcome to ABC Hostel”, and allocateRoom(int floor, int room) and displayRooms(). Simulate allocating rooms to students.</p>',
      idea: '<p>Store the student name in the room (a <code>String[][]</code>), with null meaning free.</p>',
      code: code`
class Hostel {
    String[][] rooms;

    static {
        System.out.println("Welcome to ABC Hostel");
    }

    Hostel(int[] roomsPerFloor) {
        rooms = new String[roomsPerFloor.length][];
        for (int i = 0; i < roomsPerFloor.length; i++) rooms[i] = new String[roomsPerFloor[i]];
    }

    void allocateRoom(int floor, int room, String student) {
        if (floor >= rooms.length || room >= rooms[floor].length) System.out.println("No room " + floor + "-" + room);
        else if (rooms[floor][room] != null) System.out.println("Room " + floor + "-" + room + " taken by " + rooms[floor][room]);
        else {
            rooms[floor][room] = student;
            System.out.println(student + " -> room " + floor + "-" + room);
        }
    }

    void displayRooms() {
        for (int i = 0; i < rooms.length; i++) {
            System.out.print("Floor " + i + ": ");
            for (String s : rooms[i]) System.out.print((s == null ? "[free]" : "[" + s + "]") + " ");
            System.out.println();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Hostel h = new Hostel(new int[]{2, 3, 1});
        h.allocateRoom(0, 1, "Asif");
        h.allocateRoom(1, 2, "Bijoy");
        h.allocateRoom(0, 1, "Chayan");
        h.allocateRoom(2, 1, "Dipu");
        h.displayRooms();
    }
}`
    }
  ]);
})();

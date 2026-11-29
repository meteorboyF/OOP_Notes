// Lab Problem Set 01 (beginner): one concept per problem. Outputs from real Java runs.
(function () {
  const { code } = OOP;
  OOP.labAdd('lab-ps1', [
    {
      id: 'p1-1', title: '1. Class & Object: Book.displayInfo()', short: 'Class, two objects, a method',
      prompt: '<p>Create a class Book with attributes title and author. Create two Book objects and print their details using a method displayInfo().</p>',
      idea: '<p>Attributes describe the object; a method uses <code>this</code> object’s attributes. Each object keeps its own values.</p>',
      code: code`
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
}`
    },
    {
      id: 'p1-2', title: '2. Object reference: change through one, see through the other', short: 's2 = s1',
      prompt: '<p>Create a class Student with name and rollNumber. Assign one object reference to another variable and show that changes made through one reference are reflected in the other.</p>',
      idea: '<p><code>Student s2 = s1;</code> does not copy the object. Both variables point to the same one.</p>',
      code: code`
class Student {
    String name;
    int rollNumber;
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.name = "Rahim";
        s1.rollNumber = 101;

        Student s2 = s1;          // same object, two references
        s2.name = "Karim";
        s2.rollNumber = 202;

        System.out.println("s1: " + s1.name + " " + s1.rollNumber);
        System.out.println("s2: " + s2.name + " " + s2.rollNumber);
        System.out.println("Same object? " + (s1 == s2));
    }
}`,
      tips: ['<code>==</code> on references asks “same object?”, not “same contents?”.']
    },
    {
      id: 'p1-3', title: '3. Static variable: count the cars', short: 'static int totalCars++ in the constructor',
      prompt: '<p>Create a class Car with attribute model and a static variable totalCars. Each time a new Car is created, increase totalCars by 1. Print the total number of cars created.</p>',
      idea: '<p>The constructor runs once per <code>new</code>, so incrementing a <b>static</b> variable there counts objects.</p>',
      code: code`
class Car {
    String model;
    static int totalCars = 0;

    Car(String model) {
        this.model = model;
        totalCars++;
    }
}

public class Main {
    public static void main(String[] args) {
        new Car("Axio");
        new Car("Premio");
        Car c3 = new Car("Allion");
        System.out.println("Total cars: " + Car.totalCars);
        System.out.println("Last model: " + c3.model);
    }
}`
    },
    {
      id: 'p1-4', title: '4. Static method: MathUtility.findSquare()', short: 'Call without an object',
      prompt: '<p>Create a class MathUtility with a static method findSquare(int n) that returns the square of a number. Call it without creating an object.</p>',
      idea: '<p>Static methods belong to the class: <code>MathUtility.findSquare(7)</code>.</p>',
      code: code`
class MathUtility {
    static int findSquare(int n) {
        return n * n;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(MathUtility.findSquare(7));
        int s = MathUtility.findSquare(12);
        System.out.println("12 squared is " + s);
    }
}`
    },
    {
      id: 'p1-5', title: '5. final PI: area of a circle from user input', short: 'final + Scanner',
      prompt: '<p>Create a class Circle with a final variable PI = 3.14159. Ask the user for the radius and calculate the area. Show that PI cannot be reassigned.</p>',
      idea: '<p>Any line assigning to PI later won’t compile, so it is shown as a comment with the compiler error.</p>',
      stdin: '2.5',
      code: code`
import java.util.Scanner;

class Circle {
    final double PI = 3.14159;
    double radius;

    Circle(double radius) {
        this.radius = radius;
    }

    double area() {
        // PI = 3.14;   // ERROR: cannot assign a value to final variable PI
        return PI * radius * radius;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter radius: ");
        double r = sc.nextDouble();
        Circle c = new Circle(r);
        System.out.printf("Area = %.2f%n", c.area());
    }
}`
    },
    {
      id: 'p1-6', title: '6. Initialization block: default department', short: 'Init block + Scanner',
      prompt: '<p>Create a class Employee where an initialization block sets a default department name. Let the user enter the employee’s name and id, and print them along with the default department.</p>',
      idea: '<p>The init block runs before the constructor, so every Employee starts with the default department.</p>',
      stdin: 'Nadia Islam\n1043',
      code: code`
import java.util.Scanner;

class Employee {
    String name;
    int id;
    String department;

    {
        department = "General";
    }

    Employee(String name, int id) {
        this.name = name;
        this.id = id;
    }

    void print() {
        System.out.println(id + " | " + name + " | " + department);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: ");
        String name = sc.nextLine();
        System.out.print("ID: ");
        int id = sc.nextInt();
        Employee e = new Employee(name, id);
        e.print();
    }
}`
    },
    {
      id: 'p1-7', title: '7. Static block runs before main', short: 'static block in the main class',
      prompt: '<p>Create a class AppConfig with a static block that prints “Application is starting...” before main runs.</p>',
      idea: '<p>Put main inside AppConfig: the class is loaded (static block runs) <b>before</b> main starts.</p>',
      code: code`
public class AppConfig {
    static {
        System.out.println("Application is starting...");
    }

    public static void main(String[] args) {
        System.out.println("Inside main");
    }
}`
    },
    {
      id: 'p1-8', title: '8. Default & parameterised constructor: Person', short: '"Unknown", 0 vs custom values',
      prompt: '<p>Create a class Person with name and age. A default constructor sets them to "Unknown" and 0; a parameterised constructor sets custom values. Demonstrate both.</p>',
      idea: '<p>Two constructors with different parameter lists (overloading). Java chooses one by the arguments.</p>',
      code: code`
class Person {
    String name;
    int age;

    Person() {
        name = "Unknown";
        age = 0;
    }

    Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    void show() {
        System.out.println(name + " (" + age + ")");
    }
}

public class Main {
    public static void main(String[] args) {
        Person p1 = new Person();
        Person p2 = new Person("Mitu", 21);
        p1.show();
        p2.show();
    }
}`
    },
    {
      id: 'p1-9', title: '9. Constructor overloading: Rectangle', short: 'default → 1×1, one arg → square, two → rectangle',
      prompt: '<p>Class Rectangle with length and width. Constructors: default (both 1), one parameter (a square), two parameters (a rectangle). Print the area for all three.</p>',
      idea: '<p>Three constructors, three different parameter lists.</p>',
      code: code`
class Rectangle {
    double length;
    double width;

    Rectangle() {
        length = 1;
        width = 1;
    }

    Rectangle(double side) {
        length = side;
        width = side;
    }

    Rectangle(double length, double width) {
        this.length = length;
        this.width = width;
    }

    double area() {
        return length * width;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println("Default: " + new Rectangle().area());
        System.out.println("Square:  " + new Rectangle(5).area());
        System.out.println("Rect:    " + new Rectangle(4, 2.5).area());
    }
}`
    },
    {
      id: 'p1-10', title: '10. 1D array: highest of 5 marks', short: 'Scanner into an array + max loop',
      prompt: '<p>Ask the user to enter the marks of 5 students into a 1D array and print the highest mark using a loop.</p>',
      idea: '<p>Start <code>max</code> at the first element (not 0) and compare with the rest.</p>',
      stdin: '67 88 45 92 79',
      code: code`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[] marks = new int[5];
        System.out.println("Enter 5 marks:");
        for (int i = 0; i < marks.length; i++) {
            marks[i] = sc.nextInt();
        }
        int highest = marks[0];
        for (int i = 1; i < marks.length; i++) {
            if (marks[i] > highest) {
                highest = marks[i];
            }
        }
        System.out.println("Highest mark: " + highest);
    }
}`
    },
    {
      id: 'p1-11', title: '11. 2D array: average of each student', short: '3 students × 3 subjects',
      prompt: '<p>Store the marks of 3 students in 3 subjects in a 2D array. Print the average mark of each student.</p>',
      idea: '<p>Row = student, column = subject. Reset the sum for each row, and divide as a double.</p>',
      code: code`
public class Main {
    public static void main(String[] args) {
        int[][] marks = {
            {80, 75, 90},
            {60, 70, 65},
            {95, 88, 92}
        };
        for (int i = 0; i < marks.length; i++) {
            int sum = 0;
            for (int j = 0; j < marks[i].length; j++) {
                sum += marks[i][j];
            }
            double avg = (double) sum / marks[i].length;
            System.out.printf("Student %d average: %.2f%n", i + 1, avg);
        }
    }
}`
    },
    {
      id: 'p1-12', title: '12. Jagged array: different number of subjects', short: '2, 3 and 4 subjects',
      prompt: '<p>Create a jagged array for students’ marks (Student1 has 2 subjects, Student2 has 3, Student3 has 4). Print all marks.</p>',
      idea: '<p>Allocate each row separately; use <code>marks[i].length</code> in the inner loop.</p>',
      code: code`
public class Main {
    public static void main(String[] args) {
        int[][] marks = new int[3][];
        marks[0] = new int[]{70, 85};
        marks[1] = new int[]{60, 75, 90};
        marks[2] = new int[]{88, 92, 79, 95};

        for (int i = 0; i < marks.length; i++) {
            System.out.print("Student" + (i + 1) + ": ");
            for (int j = 0; j < marks[i].length; j++) {
                System.out.print(marks[i][j] + " ");
            }
            System.out.println();
        }
    }
}`
    },
    {
      id: 'p1-13', title: '13. Primitive vs reference type array', short: 'Values vs references (with copies)',
      prompt: '<p>Create <code>int[] numbers = {1, 2, 3}</code> and <code>String[] names = {"Alice", "Bob", "Charlie"}</code>. Modify one element in each and show how primitive and reference arrays behave differently.</p>',
      idea: '<p>Both arrays are objects (references), so assigning the variable shares the array. The difference is <b>what the cells hold</b>: an int array stores the values themselves (defaults 0); a String/object array stores references (defaults null). Copying an element of an object array copies a reference to the same object.</p>',
      code: code`
class Pen {
    String color;
    Pen(String color) { this.color = color; }
}

public class Main {
    public static void main(String[] args) {
        int[] numbers = {1, 2, 3};
        String[] names = {"Alice", "Bob", "Charlie"};

        int n = numbers[0];      // copies the VALUE 1
        n = 100;                 // the array is untouched
        numbers[1] = 20;         // change inside the array
        System.out.println(numbers[0] + " " + numbers[1] + " " + numbers[2]);

        String s = names[0];     // copies a reference to "Alice"
        s = "Zara";              // s now points elsewhere; the array is untouched
        names[1] = "Bobby";      // the cell now refers to a new String
        System.out.println(names[0] + " " + names[1] + " " + names[2]);

        // defaults: primitives → 0, references → null
        int[] a = new int[2];
        String[] b = new String[2];
        System.out.println(a[0] + " " + b[0]);

        // with mutable objects the shared reference is visible
        Pen[] pens = {new Pen("blue")};
        Pen p = pens[0];         // same Pen object
        p.color = "red";
        System.out.println(pens[0].color);
    }
}`
    },
    {
      id: 'p1-14', title: '14. Scanner: name, age, favourite number', short: 'Greeting message',
      prompt: '<p>Ask the user for their name, age and favourite number. Print a greeting using these details.</p>',
      idea: '<p>Read the full name with nextLine() <b>first</b>, then the numbers. This avoids the nextInt → nextLine trap.</p>',
      stdin: 'Fardin Jahangir\n21\n7',
      code: code`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: ");
        String name = sc.nextLine();
        System.out.print("Age: ");
        int age = sc.nextInt();
        System.out.print("Favourite number: ");
        int fav = sc.nextInt();
        System.out.println();
        System.out.println("Hello " + name + "! You are " + age + " and you like " + fav + ".");
        System.out.println("Next year you will be " + (age + 1) + ".");
    }
}`
    },
    {
      id: 'p1-15', title: '15. Scanner + array of names', short: 'Read n, then n names',
      prompt: '<p>Ask the user for the number of students, read all their names into an array, and print them.</p>',
      idea: '<p>Create the array with the size the user typed: <code>new String[n]</code>. After nextInt(), call <code>sc.nextLine()</code> once so full names can be read with nextLine().</p>',
      stdin: '3\nAyan Rahman\nBristy Akter\nChayan Das',
      code: code`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("How many students? ");
        int n = sc.nextInt();
        sc.nextLine();                    // eat the Enter after the number
        String[] names = new String[n];
        for (int i = 0; i < n; i++) {
            System.out.print("Name " + (i + 1) + ": ");
            names[i] = sc.nextLine();
        }
        System.out.println();
        for (String s : names) {
            System.out.println(s);
        }
    }
}`
    },
    {
      id: 'p1-16', title: '16. Math.random guessing game', short: 'Too High / Too Low until correct', random: true,
      prompt: '<p>Generate a random number between 1 and 100 with Math.random(). Ask the user to guess, and give hints (“Too High” / “Too Low”) until they guess correctly.</p>',
      idea: '<p><code>(int) (Math.random() * 100) + 1</code> gives 1…100. Loop until the guess equals the target, counting attempts.</p>',
      stdin: '50 25 75 12 37 62 87 6 18 31 43 56 68 81 93',
      code: code`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int target = (int) (Math.random() * 100) + 1;
        int guess = 0, tries = 0;
        while (guess != target && sc.hasNextInt()) {
            System.out.print("Your guess: ");
            guess = sc.nextInt();
            tries++;
            if (guess > target) System.out.println("Too High");
            else if (guess < target) System.out.println("Too Low");
            else System.out.println("Correct! Found in " + tries + " tries");
        }
    }
}`,
      tips: ['<code>Math.random()</code> returns 0.0 ≤ r &lt; 1.0, so × 100 gives 0 … 99.99. Cast to int (0 … 99), then + 1 gives 1 … 100.']
    },
    {
      id: 'p1-17', title: '17. Math functions on two numbers', short: 'max, min, pow, sqrt',
      prompt: '<p>Ask the user for two numbers. Use Math.max(), Math.min(), Math.pow() and Math.sqrt() to display useful results.</p>',
      idea: '<p>pow and sqrt return double. Taking sqrt of a negative number gives NaN.</p>',
      stdin: '9 4',
      code: code`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter two numbers: ");
        double a = sc.nextDouble();
        double b = sc.nextDouble();
        System.out.println();
        System.out.println("Max: " + Math.max(a, b));
        System.out.println("Min: " + Math.min(a, b));
        System.out.println(a + "^" + b + " = " + Math.pow(a, b));
        System.out.println("sqrt(" + a + ") = " + Math.sqrt(a));
        System.out.println("sqrt(" + b + ") = " + Math.sqrt(b));
    }
}`
    },
    {
      id: 'p1-18', title: '18. Array of Movie objects from input', short: 'Movie[] + Scanner',
      prompt: '<p>Create a class Movie with title and rating. Ask the user for 3 movies, store them in an array, and print all their details.</p>',
      idea: '<p><code>new Movie[3]</code> creates 3 empty references. Create each object inside the loop. Call <code>sc.nextLine()</code> after nextDouble() before the next title.</p>',
      stdin: 'Inception\n8.8\nThe Dark Knight\n9.0\nAynabaji\n8.1',
      code: code`
import java.util.Scanner;

class Movie {
    String title;
    double rating;

    Movie(String title, double rating) {
        this.title = title;
        this.rating = rating;
    }

    void show() {
        System.out.println(title + " - " + rating);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Movie[] movies = new Movie[3];
        for (int i = 0; i < movies.length; i++) {
            System.out.print("Title: ");
            String t = sc.nextLine();
            System.out.print("Rating: ");
            double r = sc.nextDouble();
            sc.nextLine();
            movies[i] = new Movie(t, r);
        }
        System.out.println();
        for (Movie m : movies) {
            m.show();
        }
    }
}`
    },
    {
      id: 'p1-19', title: '19. Static + objects: BankAccount totalAccounts', short: 'Count accounts with a static variable',
      prompt: '<p>Create a class BankAccount with accountNumber and balance. Use a static variable totalAccounts to track how many accounts were created. Print the account details and the total.</p>',
      idea: '<p>The same counting pattern as Car; print through the class name.</p>',
      code: code`
class BankAccount {
    int accountNumber;
    double balance;
    static int totalAccounts = 0;

    BankAccount(int accountNumber, double balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        totalAccounts++;
    }

    void display() {
        System.out.println("Account " + accountNumber + ": " + balance);
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount[] accounts = {
            new BankAccount(1001, 5000),
            new BankAccount(1002, 12500.5),
            new BankAccount(1003, 0)
        };
        for (BankAccount a : accounts) a.display();
        System.out.println("Total accounts: " + BankAccount.totalAccounts);
    }
}`
    },
    {
      id: 'p1-20', title: '20. Challenge: StudentRecord (constructor + Scanner + init block + static method)', short: 'Everything together',
      prompt: '<p>Class StudentRecord with name, roll and marks[]. Use a constructor for name and roll; Scanner to input marks for 3 subjects; an initialization block to set a default college name; a static method to calculate the average. Print the details and the average.</p>',
      idea: '<p>A static method can’t see the object’s fields, so pass it what it needs: <code>static double average(int[] marks)</code>.</p>',
      stdin: 'Tanvir Hasan\n0112330045\n78 85 91',
      code: code`
import java.util.Scanner;

class StudentRecord {
    String name;
    String roll;
    int[] marks = new int[3];
    String college;

    {
        college = "United International University";
    }

    StudentRecord(String name, String roll) {
        this.name = name;
        this.roll = roll;
    }

    static double average(int[] marks) {
        int sum = 0;
        for (int m : marks) sum += m;
        return (double) sum / marks.length;
    }

    void print() {
        System.out.println(name + " (" + roll + "), " + college);
        System.out.print("Marks: ");
        for (int m : marks) System.out.print(m + " ");
        System.out.println();
        System.out.printf("Average: %.2f%n", average(marks));
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: ");
        String name = sc.nextLine();
        System.out.print("Roll: ");
        String roll = sc.nextLine();
        StudentRecord s = new StudentRecord(name, roll);
        System.out.print("Marks of 3 subjects: ");
        for (int i = 0; i < 3; i++) s.marks[i] = sc.nextInt();
        System.out.println();
        s.print();
    }
}`
    }
  ]);
})();

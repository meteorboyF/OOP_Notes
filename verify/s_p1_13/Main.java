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
}

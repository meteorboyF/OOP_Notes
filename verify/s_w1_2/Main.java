class Visitor {
    static int count = 0;     // shared by all objects
    int id;                   // one per object
    String name;

    Visitor(String name) {
        this.name = name;
        count++;
        id = count;
    }

    void show() {
        System.out.println("Visitor #" + id + ": " + name);
    }

    static void showCount() {
        System.out.println("Total visitors: " + count);
        // System.out.println(name);   // ERROR: non-static variable name cannot be referenced from a static context
    }
}

public class Main {
    public static void main(String[] args) {
        Visitor.showCount();
        Visitor v1 = new Visitor("Ayan");
        Visitor v2 = new Visitor("Bristy");
        Visitor v3 = new Visitor("Chayan");
        v1.show();
        v2.show();
        v3.show();
        Visitor.showCount();

        v1.count = 100;           // changes the ONE shared variable
        System.out.println(Visitor.count + " " + v2.count + " " + v3.count);
    }
}

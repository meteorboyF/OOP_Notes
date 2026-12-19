class Lamp {
    String colour;
    static int made;

    static {
        System.out.println("static block: Lamp class loaded");
        made = 0;
    }

    {
        made++;
        System.out.println("init block: making lamp " + made);
    }

    Lamp() {
        colour = "white";
        System.out.println("Lamp() constructor: " + colour);
    }

    Lamp(String colour) {
        this.colour = colour;
        System.out.println("Lamp(String) constructor: " + colour);
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println("main starts");
        Lamp a = new Lamp();
        Lamp b = new Lamp("blue");
        Lamp c = new Lamp("red");

        a = b;          // the white lamp has no reference now → eligible for GC
        c = null;       // the red lamp has no reference now → eligible for GC
        System.out.println("Objects created: " + Lamp.made);
        System.out.println("Eligible for GC: 2 (white and red)");
        System.out.println("a and b both point to the " + a.colour + " lamp");
    }
}

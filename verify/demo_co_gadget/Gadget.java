public class Gadget {
    String label = printAndReturn("1. Direct field: label");

    public Gadget(String name) {
        System.out.println("4. Constructor: " + label + " -> " + name);
        this.label = name;
    }

    {
        System.out.println("2. First block: label is " + label);
    }

    String model = printAndReturn("3. Direct field: model");

    static String printAndReturn(String msg) {
        System.out.println(msg);
        return "Default";
    }

    public static void main(String[] args) {
        Gadget g = new Gadget("Phone");
        System.out.println("5. Final label: " + g.label);
    }
}

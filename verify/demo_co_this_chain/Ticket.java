public class Ticket {
    String event;
    int price;

    {
        System.out.println("0. instance block (runs once)");
    }

    public Ticket() {
        this("Concert");
        System.out.println("3. No-arg constructor finished");
    }

    public Ticket(String event) {
        this(event, 50);
        System.out.println("2. 1-arg constructor finished");
    }

    public Ticket(String event, int price) {
        this.event = event;
        this.price = price;
        System.out.println("1. 2-arg constructor finished: " + this.event + " ($" + this.price + ")");
    }

    public static void main(String[] args) {
        Ticket t = new Ticket();
    }
}

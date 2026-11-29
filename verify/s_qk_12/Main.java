class Account {
    final String bank;
    static int made = 0;
    String owner;
    static {
        System.out.println("S");
    }
    {
        bank = "UIU Bank";
        made++;
        System.out.println("I" + made);
    }
    Account() {
        owner = "NEW";
        System.out.println("C0");
    }
    Account(String owner) {
        this.owner = owner;
        System.out.println("C1 " + owner);
    }
}
public class Main {
    public static void main(String[] args) {
        System.out.println("start");
        Account x = new Account("Rafi");
        Account y = new Account();
        System.out.println(x.bank + " " + y.owner + " " + Account.made);
    }
}

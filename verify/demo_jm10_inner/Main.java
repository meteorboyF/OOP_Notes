class Bank {
    private int total = 0;
    class Account {
        private int balance;
        void deposit(int amt) {
            balance += amt;
            total += amt;
        }
    }
}
public class Main {
    public static void main(String[] args) {
        Bank b = new Bank();
        Bank.Account x = b.new Account();
        Bank.Account y = b.new Account();
        x.deposit(100);
        y.deposit(50);
        System.out.println(x.getClass().getName());
    }
}

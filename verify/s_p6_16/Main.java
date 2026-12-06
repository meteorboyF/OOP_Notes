import java.util.Scanner;

class Loan {
    private double amount, rate;
    Loan(double amount, double rate) { setAmount(amount); setRate(rate); }
    public double getAmount() { return amount; }
    public double getRate() { return rate; }
    public void setAmount(double a) { if (a > 0) amount = a; else System.out.println("Invalid amount " + a); }
    public void setRate(double r) { if (r >= 0) rate = r; else System.out.println("Invalid rate " + r); }
    public double calculateEMI() { return 0; }
    public String loanDetails() { return String.format("amount %.0f at %.1f%%", amount, rate * 100); }
}
class HomeLoan extends Loan {
    HomeLoan(double a, double r) { super(a, r); }
    @Override public double calculateEMI() { return getAmount() * getRate() / 12; }
}
class CarLoan extends Loan {
    CarLoan(double a, double r) { super(a, r); }
    @Override public double calculateEMI() { return getAmount() * getRate() / 12 + 100; }
}

public class Main {
    static void displayLoanSummary(Loan[] loans) {
        double total = 0;
        System.out.printf("%-9s %-22s %10s%n", "Type", "Details", "EMI");
        for (Loan l : loans) {
            System.out.printf("%-9s %-22s %10.2f%n", l.getClass().getSimpleName(), l.loanDetails(), l.calculateEMI());
            total += l.calculateEMI();
        }
        System.out.printf("Total EMI: %.2f%n", total);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Home loan amount and rate: ");
        HomeLoan h = new HomeLoan(sc.nextDouble(), sc.nextDouble());
        System.out.print("Car loan amount and rate: ");
        CarLoan c = new CarLoan(sc.nextDouble(), sc.nextDouble());
        System.out.println();

        Loan[] loans = {h, c};
        for (Loan l : loans) System.out.printf("%s, EMI %.2f%n", l.loanDetails(), l.calculateEMI());

        c.setAmount(-1000);
        h.setRate(-0.05);

        displayLoanSummary(loans);
        for (Loan l : loans)
            if (l instanceof HomeLoan) System.out.println("Home loan with benefits");
            else if (l instanceof CarLoan) System.out.println("Car loan: processing fee included");
    }
}

public class Main {
    public static void main(String[] args) {
        double d = Math.sqrt(Math.pow(4 - 1, 2) + Math.pow(6 - 2, 2));
        System.out.println("Distance: " + d);

        double area = Math.PI * Math.pow(2.5, 2);
        System.out.println("Area: " + area);
        System.out.println("Area rounded: " + Math.round(area * 100) / 100.0);

        System.out.println("abs(-12) = " + Math.abs(-12));
        System.out.println("max(3, 8) = " + Math.max(3, 8) + ", min(3, 8) = " + Math.min(3, 8));

        System.out.println("round(7.5) = " + Math.round(7.5) + ", ceil(7.5) = " + Math.ceil(7.5) + ", floor(7.5) = " + Math.floor(7.5));
        System.out.println("round(-7.5) = " + Math.round(-7.5) + ", ceil(-7.5) = " + Math.ceil(-7.5) + ", floor(-7.5) = " + Math.floor(-7.5));

        int dice = (int) (Math.random() * 6) + 1;
        System.out.println("Dice in 1..6: " + (dice >= 1 && dice <= 6));
    }
}

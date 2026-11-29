class WeatherReport {
    double[][] temps;

    WeatherReport(double[][] temps) {
        this.temps = temps;
    }

    double average() {
        double sum = 0;
        int count = 0;
        for (double[] day : temps)
            for (double t : day) { sum += t; count++; }
        return sum / count;
    }

    double max() {
        double m = temps[0][0];
        for (double[] day : temps)
            for (double t : day) m = Math.max(m, t);
        return m;
    }

    double min() {
        double m = temps[0][0];
        for (double[] day : temps)
            for (double t : day) m = Math.min(m, t);
        return m;
    }
}

public class Main {
    public static void main(String[] args) {
        double[][] week = {
            {24.5, 31.0}, {25.0, 32.5}, {23.0, 29.0}, {22.5, 28.0},
            {26.0, 34.0}, {27.5, 35.5}, {25.5, 33.0}
        };
        WeatherReport w = new WeatherReport(week);
        System.out.printf("Weekly average: %.2f%n", w.average());
        System.out.println("Max: " + w.max());
        System.out.println("Min: " + w.min());
    }
}

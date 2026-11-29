class WeatherReport {
    String day;
    double[] temperatures;

    WeatherReport(String day, double morning, double evening) {
        this.day = day;
        temperatures = new double[]{morning, evening};
    }

    double calculateAverage() {
        return (temperatures[0] + temperatures[1]) / 2;
    }

    double findMaxTemperature() {
        return Math.max(temperatures[0], temperatures[1]);
    }
}

public class Main {
    public static void main(String[] args) {
        WeatherReport[] week = {
            new WeatherReport("Sat", 24, 31), new WeatherReport("Sun", 25, 33),
            new WeatherReport("Mon", 23, 29), new WeatherReport("Tue", 26, 35.5),
            new WeatherReport("Wed", 22, 28), new WeatherReport("Thu", 27, 34),
            new WeatherReport("Fri", 25, 32)
        };
        double sum = 0;
        WeatherReport hottest = week[0];
        for (WeatherReport w : week) {
            sum += w.calculateAverage();
            if (w.findMaxTemperature() > hottest.findMaxTemperature()) hottest = w;
        }
        System.out.printf("Weekly average: %.2f%n", sum / week.length);
        System.out.println("Hottest day: " + hottest.day + " (" + hottest.findMaxTemperature() + ")");
    }
}

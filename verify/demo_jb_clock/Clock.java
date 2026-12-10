public class Clock {
    public static void main(String[] args) {
        int total = 47472;                  // seconds since midnight
        int hour = total / 3600;
        int minute = (total % 3600) / 60;
        int second = total % 60;
        String ampm = hour < 12 ? "AM" : "PM";
        int h12 = hour % 12 == 0 ? 12 : hour % 12;
        System.out.println(String.format("%02d:%02d:%02d %s", h12, minute, second, ampm));
        System.out.println(hour + ":" + minute + ":" + second);
        System.out.printf("%.2f%n", 7 / 2.0);

        String name = "Shutter Island";
        System.out.println("You are watching " + name.toUpperCase());
        System.out.println(name);
    }
}

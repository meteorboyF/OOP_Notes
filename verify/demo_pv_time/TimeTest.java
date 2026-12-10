class Time {
    private int hour, minute, second;

    public Time() { this(0, 0, 0); }
    public Time(int hour, int minute) { this(hour, minute, 0); }
    public Time(int hour, int minute, int second) {
        this.hour = hour;
        this.minute = minute;
        this.second = second;
    }

    public static void wrongSwap(Time a, Time b) {
        Time tmp = a;
        a = b;
        b = tmp;
    }

    public static void swap(Time a, Time b) {
        int h = a.hour, m = a.minute, s = a.second;
        a.hour = b.hour; a.minute = b.minute; a.second = b.second;
        b.hour = h;      b.minute = m;        b.second = s;
    }

    @Override
    public String toString() {
        int h12 = hour % 12 == 0 ? 12 : hour % 12;
        String ampm = hour < 12 ? "AM" : "PM";
        return String.format("%02d:%02d:%02d %s", h12, minute, second, ampm);
    }
}
public class TimeTest {
    static void timeSwap(Time a, Time b) { Time.swap(a, b); }

    public static void main(String[] args) {
        Time t1 = new Time();
        Time t3 = new Time(23, 11, 12);
        System.out.println(t1);
        System.out.println(t3);
        Time.wrongSwap(t1, t3);
        System.out.println("After wrong swap: " + t1);
        timeSwap(t1, t3);
        System.out.println("After swap: " + t1);
        System.out.println("            " + t3);
    }
}

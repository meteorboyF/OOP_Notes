class Course {
    String courseName;
    int courseCode;
    Course(String courseName, int courseCode) { this.courseName = courseName; this.courseCode = courseCode; }
    String getDetails() { return courseCode + " " + courseName; }
    double calculateFees() { return 0; }
}
class OnlineCourse extends Course {
    String platform;
    int durationWeeks;
    OnlineCourse(String n, int c, String platform, int weeks) { super(n, c); this.platform = platform; durationWeeks = weeks; }
    void setDurationWeeks(int w) { if (w > 0) durationWeeks = w; }
    @Override String getDetails() { return super.getDetails() + " [online: " + platform + ", " + durationWeeks + " weeks]"; }
    @Override double calculateFees() { return durationWeeks * 500; }
}
class OfflineCourse extends Course {
    String classroom, schedule;
    OfflineCourse(String n, int c, String room, String schedule) { super(n, c); classroom = room; this.schedule = schedule; }
    void setSchedule(String s) { schedule = s; }
    @Override String getDetails() { return super.getDetails() + " [room " + classroom + ", " + schedule + "]"; }
    @Override double calculateFees() { return 3 * 6500; }
}

public class Main {
    static void courseSummary(Course[] courses) {
        for (Course c : courses) System.out.printf("%-55s fee %8.1f%n", c.getDetails(), c.calculateFees());
    }
    public static void main(String[] args) {
        Course[] courses = {
            new OnlineCourse("Machine Learning", 4891, "Coursera", 11),
            new OfflineCourse("OOP", 1115, "B101", "Sun/Tue 8:30"),
            new OnlineCourse("Web Dev", 3522, "Udemy", 6)
        };
        courseSummary(courses);
        ((OnlineCourse) courses[2]).setDurationWeeks(8);
        ((OfflineCourse) courses[1]).setSchedule("Sat/Mon 11:10");
        for (Course c : courses) {
            System.out.println(c.getDetails());
            if (c instanceof OnlineCourse) System.out.println("  Platform: " + ((OnlineCourse) c).platform);
            else System.out.println("  Classroom: " + ((OfflineCourse) c).classroom);
        }
    }
}

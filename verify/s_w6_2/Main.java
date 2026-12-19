class Notification {
    String to, message;
    Notification(String to, String message) { this.to = to; this.message = message; }
    void send() { System.out.println("Sending notification to " + to); }
    void print() {
        System.out.println("To: " + to);
        System.out.println("Message: " + message);
    }
}

class EmailNotification extends Notification {
    String subject;
    EmailNotification(String to, String subject, String message) {
        super(to, message);
        this.subject = subject;
    }
    @Override
    void send() { System.out.println("Emailing " + to + " via SMTP"); }
    @Override
    void print() {
        super.print();                          // parent part first
        System.out.println("Subject: " + subject);
    }
}

class SMSNotification extends Notification {
    SMSNotification(String to, String message) { super(to, message); }
    @Override
    void send() { System.out.println("Texting " + to + " (" + message.length() + " chars)"); }
}

public class Main {
    public static void main(String[] args) {
        Notification n = new Notification("all@uiu.ac.bd", "Lab mid on Sunday");
        EmailNotification e = new EmailNotification("rafi@uiu.ac.bd", "Lab Mid", "Room 504, 8:30");
        SMSNotification s = new SMSNotification("01711-000000", "Bring your ID card");
        n.send(); n.print();
        System.out.println("---");
        e.send(); e.print();
        System.out.println("---");
        s.send(); s.print();
    }
}

class Person {
    private String name;
    private int age;
    Person(String name, int age) { setName(name); setAge(age); }
    public String getName() { return name; }
    public void setName(String n) { if (n != null && !n.isEmpty()) name = n; else System.out.println("Name cannot be empty"); }
    public int getAge() { return age; }
    public void setAge(int a) { if (a > 0) age = a; else System.out.println("Invalid age " + a); }
    public String displayInfo() { return "Name: " + name + ", Age: " + age; }
}
class Patient extends Person {
    String disease;
    Patient(String n, int a, String disease) { super(n, a); this.disease = disease; }
    @Override public String displayInfo() { return super.displayInfo() + ", Disease: " + disease; }
}
class Doctor extends Person {
    String specialization;
    Doctor(String n, int a, String s) { super(n, a); specialization = s; }
    @Override public String displayInfo() { return super.displayInfo() + ", Specialization: " + specialization; }
    void consult(Patient p) { System.out.println(getName() + " is consulting " + p.getName() + " for " + p.disease); }
}

public class Main {
    static void hospitalSummary(Person[] all) {
        System.out.println("=== Hospital summary ===");
        for (Person p : all) {
            System.out.println(p.displayInfo());
            if (p instanceof Patient) System.out.println("  -> Patient requires special care");
            else if (p instanceof Doctor) System.out.println("  -> Doctor available for consultation");
        }
    }
    public static void main(String[] args) {
        Person[] all = { new Patient("Rafiq", 60, "Diabetes"), new Doctor("Dr. Nasrin", 45, "Endocrinology"), new Patient("Lima", 8, "Asthma") };
        all[2].setAge(-8);
        all[0].setName("");
        all[2].setAge(9);
        hospitalSummary(all);
        ((Doctor) all[1]).consult((Patient) all[0]);
    }
}

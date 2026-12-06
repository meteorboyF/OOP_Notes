class Staff {
    private int id;
    private String name;
    Staff(int id, String name) { setId(id); setName(name); }
    public int getId() { return id; }
    public void setId(int id) { if (id > 0) this.id = id; else System.out.println("Invalid id " + id); }
    public String getName() { return name; }
    public void setName(String name) {
        if (name != null && !name.isEmpty()) this.name = name;
        else System.out.println("Name cannot be empty");
    }
    public String displayRole() { return "Staff " + name + ", ID: " + id; }
}

class Professor extends Staff {
    String field;
    Professor(int id, String name, String field) { super(id, name); this.field = field; }
    @Override public String displayRole() { return "Professor " + getName() + ", ID: " + getId() + ", Field: " + field; }
}

class Clerk extends Staff {
    String desk;
    Clerk(int id, String name, String desk) { super(id, name); this.desk = desk; }
    @Override public String displayRole() { return "Clerk " + getName() + ", ID: " + getId() + ", Desk: " + desk; }
}

public class Main {
    static void staffSummary(Staff[] staffMembers) {
        System.out.println("--- Staff summary (" + staffMembers.length + ") ---");
        for (int i = 0; i < staffMembers.length; i++)
            System.out.println((i + 1) + ". " + staffMembers[i].displayRole());
    }

    public static void main(String[] args) {
        Professor p = new Professor(1, "Dr. Rahman", "AI");
        Clerk c = new Clerk(2, "Jamal", "D-12");
        System.out.println(c.displayRole());
        c.setName("");
        c.setName("Jamal Uddin");
        System.out.println(c.displayRole());

        Staff[] staff = {p, c};
        staffSummary(staff);

        Staff[] bigger = new Staff[4];
        for (int i = 0; i < staff.length; i++) bigger[i] = staff[i];
        bigger[2] = new Professor(3, "Dr. Sultana", "Networks");
        bigger[3] = new Clerk(4, "Karim", "D-07");
        staffSummary(bigger);

        for (Staff s : bigger) {
            if (s instanceof Professor) System.out.println(s.getName() + " researches " + ((Professor) s).field);
            else if (s instanceof Clerk) System.out.println(s.getName() + " sits at desk " + ((Clerk) s).desk);
        }
    }
}

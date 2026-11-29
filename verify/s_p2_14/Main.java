class Patient {
    String name, disease, ward;
    int id;

    {
        ward = "General Ward";
    }

    Patient(String name, int id, String disease) {
        this.name = name;
        this.id = id;
        this.disease = disease;
    }

    void show() {
        System.out.println(id + " " + name + " (" + disease + ") -> " + ward);
    }
}

public class Main {
    public static void main(String[] args) {
        Patient[] list = {
            new Patient("Karim", 1, "Fever"),
            new Patient("Sadia", 2, "Fracture"),
            new Patient("Joy", 3, "Dengue")
        };
        list[2].ward = "ICU";
        for (Patient p : list) p.show();
    }
}

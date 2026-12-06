class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        setAge(age);
    }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getAge() { return age; }
    public void setAge(int age) {
        if (age > 0 && age < 120) this.age = age;
    }
    public String getDetails() {
        return "Person: " + name + ", " + age;
    }
}

class Patient extends Person {
    String disease;

    public Patient(String name, int age, String disease) {
        super(name, age);
        this.disease = disease;
    }
    @Override
    public String getDetails() {
        return "Patient: " + getName() + ", " + getAge() + ", " + disease;
    }
}

class Doctor extends Person {
    String specialization;
    Patient[] assignedPatients = new Patient[5];
    int patientCount = 0;

    public Doctor(String name, int age, String specialization) {
        super(name, age);
        this.specialization = specialization;
    }
    @Override
    public String getDetails() {
        return "Doctor: " + getName() + ", " + getAge() + ", " + specialization;
    }
    public void addPatient(Patient p) {
        if (patientCount < assignedPatients.length) {
            assignedPatients[patientCount] = p;
            patientCount++;
        }
    }
    public void patientInfo() {
        System.out.println("Patients of " + getName() + ":");
        for (int i = 0; i < patientCount; i++)
            System.out.println("  " + assignedPatients[i].getDetails());
    }
}

class Treatment {
    private String treatmentCode;
    private String description;

    public Treatment(String treatmentCode, String description) {
        this.treatmentCode = treatmentCode;
        this.description = description;
    }
    public Treatment(String treatmentCode) {
        this(treatmentCode, "General Checkup");
    }
    public String getDescription() { return description; }
    public String treatmentInfo() {
        return "Treatment: " + treatmentCode + " - " + description;
    }
}

class Appointment {
    Patient patient;
    Doctor doctor;
    Treatment treatment;
    double fee = -1;

    public Appointment(Patient patient, Doctor doctor, Treatment treatment) {
        this.patient = patient;
        this.doctor = doctor;
        this.treatment = treatment;
    }
    public void assignFee(double f) {
        if (f >= 0) fee = f;
        else System.out.println("Invalid fee " + f + " ignored");
    }
    public String getReport() {
        String result = (fee == -1) ? "Pending" : String.valueOf(fee);
        return patient.getName() + " treated by " + doctor.getName()
                + " for " + treatment.getDescription() + ": " + result;
    }
}

public class HospitalMain {
    public static void main(String[] args) {
        Person[] people = {
            new Patient("Alice", 10, "Fever"),
            new Patient("Bob", 11, "Common Cold"),
            new Patient("Charles", 12, "Stomach Pain"),
            new Patient("Dan", 13, "Food Poisoning"),
            new Doctor("Dr. Einstein", 50, "Medicine"),
            new Doctor("Dr. Gates", 52, "Gastroenterology")
        };
        for (Person p : people)
            System.out.println(p.getDetails());

        Doctor d1 = (Doctor) people[4];
        Doctor d2 = (Doctor) people[5];
        d1.addPatient((Patient) people[0]);
        d1.addPatient((Patient) people[1]);
        d2.addPatient((Patient) people[2]);
        d2.addPatient((Patient) people[3]);

        Treatment t1 = new Treatment("X12", "Antibiotics");
        Treatment t2 = new Treatment("Y07");
        System.out.println(t1.treatmentInfo());
        System.out.println(t2.treatmentInfo());

        Appointment a1 = new Appointment((Patient) people[0], d1, t1);
        Appointment a2 = new Appointment((Patient) people[1], d1, t2);
        Appointment a3 = new Appointment((Patient) people[2], d2, t2);

        a1.assignFee(900);
        a2.assignFee(-10);
        a3.assignFee(0);

        System.out.println(a1.getReport());
        System.out.println(a2.getReport());
        System.out.println(a3.getReport());

        d1.patientInfo();
        d2.patientInfo();
    }
}

class Animal {
    private String name;   // cannot be used outside the class
    private int id;

    public void Print() {
        System.out.println("Name: " + name + ", Id: " + id);
        f1();              // a private method can be called inside the class
    }

    private void f1() {
        System.out.println("PRIVATE FUNCTION");
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
}

public class Code1 {
    public static void main(String[] args) {
        Animal a1 = new Animal();
        // a1.name = "Tom";   // ERROR: name has private access in Animal
        a1.setName("Tom");
        System.out.println("Name: " + a1.getName());
        // a1.id = 10;        // ERROR
        a1.setId(10);
        System.out.println("Id: " + a1.getId());
        a1.Print();
        // a1.f1();           // ERROR: f1() has private access in Animal
    }
}

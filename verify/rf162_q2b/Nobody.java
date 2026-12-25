public class Nobody {
    public static void main(String[] args) {
        Somebody person = new Somebody() {
            String name = "nobody";
            public void printName() {
                System.out.println("I am " + name);
            }
            public void printName(String name) {
                System.out.println("I am " + name);
            }
        };
        person.printName("nobody");
    }
}
interface Somebody {
    public void printName();
    public void printName(String name);     // the fix
}

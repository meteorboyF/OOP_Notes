abstract class Human {
    abstract void study();
    abstract void work();
}
class Doctor extends Human {
    @Override
    void study() { System.out.println("Studying Human Anatomy"); }
    @Override
    void work() { System.out.println("Dissecting Human Body"); }
}
abstract class Engineer extends Human {
    @Override
    void study() { System.out.println("Solving ODE/PDE"); }   // shared by all engineers
    // work() stays abstract: every engineer works differently
}
class CSEngineer extends Engineer {
    @Override
    void work() { System.out.println("Coding in Java"); }
}
class CivilEngineer extends Engineer {
    @Override
    void work() { System.out.println("Designing Structures"); }
}
public class Final {
    public static void main(String[] args) {
        Human neurologist = new Doctor();
        Human cs1 = new CSEngineer();
        Human civil1 = new CivilEngineer();
        Engineer cs2 = new CSEngineer();
        Engineer civil2 = new CivilEngineer();

        neurologist.study();
        cs1.study();
        civil1.study();
        cs2.study();
        civil2.study();

        System.out.println("");

        neurologist.work();
        cs1.work();
        civil1.work();
        cs2.work();
        civil2.work();
    }
}

class Animal {
    protected int legs;
    protected int eyes;
    public Animal() {
        System.out.println("Default constructor of Animal");
    }
    protected Animal(int legs, int eyes) {
        System.out.println("Constructor of Animal");
        this.legs = legs;
        this.eyes = eyes;
    }
    public String toString() {
        return "legs-" + legs + ", eyes-" + eyes;
    }
    public int getLegs() {
        return legs;
    }
    public void setLegs(int legs) {
        this.legs = legs;
    }
}
class Panda extends Animal {
    boolean hasLice;
    public Panda() {
        System.out.println("Default Constructor of Panda");
    }
    public Panda(int legs, int eyes, boolean hasLice) {
        super(legs, eyes);
        this.hasLice = hasLice;
        System.out.println("Constructor of Panda");
    }
    public void accident() {
        if (legs > 0) legs -= 1;
        if (eyes > 0) eyes -= 1;
    }
    public String toString() {
        return "legs- " + getLegs() + ", eyes- " + eyes + ", hasLice-" + hasLice;
    }
}
class Dinosaur extends Animal {
    boolean isExtinct;
    public Dinosaur() {
        System.out.println("Default Constructor of Dinosaur");
    }
    public Dinosaur(int legs, int eyes, boolean isExtinct) {
        super();
        super.legs = legs;
        super.eyes = eyes;
        this.isExtinct = isExtinct;
        System.out.println("Constructor of Dinosaur");
    }
    public void accident() {
        if (eyes > 0) eyes -= 1;
    }
    public String toString() {
        return "legs- " + getLegs() + ", eyes- " + eyes + ", isExtinct-" + isExtinct;
    }
}
public class Main {
    public static void main(String[] args) {
        Panda po = new Panda(4, 2, true);
        po.accident();
        System.out.println(po);
        Dinosaur Dino = new Dinosaur(4, 2, true);
        System.out.println(Dino);
    }
}

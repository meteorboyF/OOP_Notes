abstract class Instrument {
    abstract void play();
}
class Piano extends Instrument {
    void play() { System.out.println("Piano: plink plonk"); }
}
class Guitar extends Instrument {
    void play() { System.out.println("Guitar: strum strum"); }
}
public class Main {
    public static void main(String[] args) {
        Instrument[] band = new Instrument[2];
        band[0] = new Piano();
        band[1] = new Guitar();
        for (Instrument i : band) i.play();
    }
}

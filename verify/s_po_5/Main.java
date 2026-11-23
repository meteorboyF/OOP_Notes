interface Playable {
    void play();
}
class Guitar implements Playable {
    public void play() { System.out.println("Strumming the guitar"); }
}
class Piano implements Playable {
    public void play() { System.out.println("Playing the piano keys"); }
}
public class Main {
    public static void main(String[] args) {
        Playable[] band = { new Guitar(), new Piano() };
        for (Playable p : band) p.play();
    }
}

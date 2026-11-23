interface Playable {
    void play();
}
interface Recordable {
    void record();
}
class MediaPlayer implements Playable, Recordable {
    public void play() { System.out.println("Playing audio"); }
    public void record() { System.out.println("Recording audio"); }
}
public class Main {
    public static void main(String[] args) {
        MediaPlayer m = new MediaPlayer();
        m.record();
        m.play();
    }
}

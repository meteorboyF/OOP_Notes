interface Media { void play(); }
interface Downloadable extends Media { void download(); }

class Music implements Downloadable {
    String title;
    Music(String t) { title = t; }
    public void play() { System.out.println("Playing song " + title); }
    public void download() { System.out.println("Downloading " + title + ".mp3"); }
}
class Video implements Downloadable {
    String title;
    Video(String t) { title = t; }
    public void play() { System.out.println("Streaming video " + title); }
    public void download() { System.out.println("Downloading " + title + ".mp4"); }
}

public class Main {
    public static void main(String[] args) {
        Media[] playlist = { new Music("Ami Banglay Gan Gai"), new Video("Java OOP Lecture") };
        for (Media m : playlist) m.play();

        Downloadable[] offline = { new Video("Lab Mid Solve"), new Music("Purano Sei Diner Kotha") };
        for (Downloadable d : offline) {
            d.download();
            d.play();
        }
    }
}

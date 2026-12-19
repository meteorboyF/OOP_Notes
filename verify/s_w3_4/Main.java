class Song {
    String title, artist;
    int seconds;
    Song(String title, String artist, int seconds) {
        this.title = title; this.artist = artist; this.seconds = seconds;
    }
}

class Playlist {
    String name;
    Song[] songs = new Song[4];
    int count = 0;

    Playlist(String name) { this.name = name; }

    void addSong(Song s) {
        if (count < songs.length) songs[count++] = s;
        else System.out.println("Playlist full, cannot add " + s.title);
    }
    String totalDuration() {
        int total = 0;
        for (int i = 0; i < count; i++) total += songs[i].seconds;
        return String.format("%d:%02d", total / 60, total % 60);
    }
    Song longest() {
        Song best = songs[0];
        for (int i = 1; i < count; i++)
            if (songs[i].seconds > best.seconds) best = songs[i];
        return best;
    }
    void findByArtist(String artist) {
        System.out.print("Songs by " + artist + ":");
        for (int i = 0; i < count; i++)
            if (songs[i].artist.equals(artist)) System.out.print(" " + songs[i].title);
        System.out.println();
    }
    void show() {
        System.out.println(name + " (" + count + " songs, " + totalDuration() + ")");
        for (int i = 0; i < count; i++)
            System.out.println("  " + (i + 1) + ". " + songs[i].title + " - " + songs[i].artist);
    }
}

public class Main {
    public static void main(String[] args) {
        Playlist p = new Playlist("Study Mix");
        p.addSong(new Song("Tumi Robe Nirobe", "Rabindranath", 245));
        p.addSong(new Song("Ekla Cholo Re", "Rabindranath", 198));
        p.addSong(new Song("Bhalobashi", "Shironamhin", 312));
        p.addSong(new Song("Hasimukh", "Shironamhin", 260));
        p.addSong(new Song("Extra", "Someone", 100));
        p.show();
        System.out.println("Longest: " + p.longest().title);
        p.findByArtist("Shironamhin");
    }
}

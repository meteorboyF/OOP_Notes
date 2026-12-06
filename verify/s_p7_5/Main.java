interface Readable {
    void read();
}
interface Writable extends Readable {
    void write(String data);
}
class TextFile implements Writable {
    private String content = "";
    public void write(String data) { content += data + "\n"; System.out.println("Wrote: " + data); }
    public void read() { System.out.print("File content:\n" + content); }
}

public class Main {
    public static void main(String[] args) {
        TextFile f = new TextFile();
        f.write("Hello");
        f.write("OOP lab");
        f.read();
        Readable r = f;          // a TextFile is also a Readable
        r.read();
    }
}

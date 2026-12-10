class Asset {
    static int nextId = 1001;
    static int count = 0;
    int id;
    String name;

    Asset(String name) {
        this.name = name;
        id = nextId++;
        count++;
    }

    void rename(String name) {
        this.name = name;
        this.count += 10;   // still the ONE static count
    }
}
public class Main {
    public static void main(String[] args) {
        Asset a1 = new Asset("Gold");
        Asset a2 = new Asset("Oil");
        a2.rename("Gas");
        System.out.println(a1.id + " " + a2.id + " " + Asset.nextId);
        System.out.println(a1.count + " " + a2.count + " " + Asset.count);
    }
}

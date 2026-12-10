class Config {
    private static Config instance;      // the one shared object
    private int count = 0;

    private Config() { }                 // nobody outside can write new Config()

    public static Config getInstance() {
        if (instance == null) {
            instance = new Config();
        }
        return instance;
    }

    public int next() { return ++count; }
}

public class SingletonDemo {
    public static void main(String[] args) {
        // Config c = new Config();      // ERROR: Config() has private access in Config
        Config a = Config.getInstance();
        Config b = Config.getInstance();
        System.out.println(a == b);
        System.out.println(a.next() + " " + b.next());
    }
}

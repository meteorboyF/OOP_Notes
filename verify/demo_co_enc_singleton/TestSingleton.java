class Database {
    // 1. Single private static instance created inside Database itself
    private static Database singleInstance = new Database();
    public String connectionId = "DB-01";

    // 2. Private constructor blocks external 'new Database()' calls
    private Database() {}

    // 3. Public static method hands out the single shared object
    public static Database getInstance() {
        return singleInstance;
    }
}

public class TestSingleton {
    public static void main(String[] args) {
        // Database db = new Database();      // COMPILE ERROR: Database() has private access

        Database db1 = Database.getInstance();
        Database db2 = Database.getInstance();

        db1.connectionId = "DB-99";           // Modify via db1
        System.out.println(db2.connectionId); // db2 sees "DB-99" because db1 == db2!
        System.out.println(db1 == db2);       // Prints true (same object in memory)
    }
}

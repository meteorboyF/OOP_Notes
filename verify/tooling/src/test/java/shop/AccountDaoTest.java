package shop;

import static org.junit.jupiter.api.Assertions.*;

import java.sql.SQLException;
import org.junit.jupiter.api.*;

class AccountDaoTest {
    private static int n;
    private AccountDao dao;

    @BeforeEach
    void freshDatabase() throws SQLException {                // a new in-memory database for every test
        dao = new AccountDao("jdbc:h2:mem:test" + n++ + ";DB_CLOSE_DELAY=-1");
        dao.createTable();
        dao.insert("Rafi", 100);
        dao.insert("Mitu", 50);
    }

    @Test
    void transferMovesMoney() throws SQLException {
        dao.transfer("Rafi", "Mitu", 30);
        assertEquals(70, dao.balance("Rafi").getAsInt());
        assertEquals(80, dao.balance("Mitu").getAsInt());
    }

    @Test
    void failedTransferChangesNothing() throws SQLException {
        assertThrows(SQLException.class, () -> dao.transfer("Rafi", "Mitu", 500));
        assertEquals(100, dao.balance("Rafi").getAsInt());
        assertEquals(50, dao.balance("Mitu").getAsInt());     // the first update was rolled back
    }

    @Test
    void preparedStatementStopsInjection() throws SQLException {
        String evil = "x' or '1'='1";
        assertEquals(2, dao.countUnsafe(evil));               // finds everybody!
        assertTrue(dao.balance(evil).isEmpty());              // just a strange name
    }
}

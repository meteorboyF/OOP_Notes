package shop;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.*;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class CartTest {
    private Cart cart;

    @BeforeEach
    void setUp() { cart = new Cart(); }                       // a fresh cart for every test

    @Test
    void newCartCostsNothing() {
        assertAll(
            () -> assertTrue(cart.isEmpty()),
            () -> assertEquals(0, cart.totalCents()));        // expected first, then actual
    }

    @Test
    void sameItemTwiceAddsUp() {
        cart.add("pen", 150, 1);
        cart.add("pen", 150, 2);
        assertEquals(450, cart.totalCents());
    }

    @ParameterizedTest(name = "{0} cents become {1}")
    @CsvSource({"9999, 9999", "10000, 9000", "10001, 9001"})  // just below, on, and just above the limit
    void discountStartsAt100(int price, int expected) {
        cart.add("bag", price, 1);
        assertEquals(expected, cart.totalCents());
    }

    @Test
    void rejectsBadQuantity() {
        var e = assertThrows(IllegalArgumentException.class, () -> cart.add("pen", 150, 0));
        assertEquals("bad price or quantity", e.getMessage());
    }
}

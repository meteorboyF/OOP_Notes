package shop;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {
    @Mock OrderService.PaymentGateway payments;               // fakes, created by Mockito
    @Mock OrderService.OrderRepository orders;
    @InjectMocks OrderService service;                        // the real object under test

    private static Cart cartWith(int cents) {
        Cart c = new Cart();
        c.add("book", cents, 1);
        return c;
    }

    @Test
    void savesAfterPayment() {
        when(payments.charge("Rafi", 500)).thenReturn(true);  // arrange
        when(orders.save(anyString(), anyInt())).thenReturn(42L);

        long id = service.checkout("Rafi", cartWith(500));    // act

        assertEquals(42, id);                                 // assert
        InOrder order = inOrder(payments, orders);
        order.verify(payments).charge("Rafi", 500);
        order.verify(orders).save("Rafi", 500);
    }

    @Test
    void refusedPaymentSavesNothing() {
        when(payments.charge(anyString(), anyInt())).thenReturn(false);
        assertThrows(IllegalStateException.class, () -> service.checkout("Rafi", cartWith(500)));
        verify(orders, never()).save(any(), anyInt());
    }

    @Test
    void emptyCartIsNeverCharged() {
        assertThrows(IllegalStateException.class, () -> service.checkout("Rafi", new Cart()));
        verifyNoInteractions(payments, orders);
    }
}

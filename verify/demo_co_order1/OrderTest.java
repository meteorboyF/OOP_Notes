public class OrderTest {
    int x = 10;

    {
        x = 20;
    }

    public OrderTest() {
        x = 30;
    }

    {
        x = 40;
    }

    int y = x + 5;

    public static void main(String[] args) {
        OrderTest obj = new OrderTest();
        System.out.println("x = " + obj.x + ", y = " + obj.y);
    }
}

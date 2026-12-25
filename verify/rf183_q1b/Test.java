interface Fruit {
    int quantity = 10;
    void isRipe();
}
public class Test {
    public static void main(String[] args) {
        Fruit a = new Fruit() {          // Apple disappears; the type is Fruit
            @Override
            public void isRipe() {
                System.out.println("Apples are ripe");
            }
        };
        a.isRipe();
    }
}

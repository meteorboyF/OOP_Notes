class Product {
    private String name;
    private int code;
    private Double price;
    public Product(String name, Double price, int code) {
        this.name = name;
        this.price = price;
        this.code = code;
    }
    public final int get_code() {
        return code;
    }
    public void show() {
        System.out.println("Name: " + name + " Price: " + price);
    }
}
class Toiletries extends Product {
    private String expiry_date;
    public Toiletries(String name, Double price, int code, String expiry_date) {
        super(name, price, code);
        this.expiry_date = expiry_date;
    }
    @Override
    public void show() {
        super.show();
        System.out.println("Expiry Date " + expiry_date);
    }
}
class Shampoo extends Toiletries {
    private String hair_type;
    public Shampoo(String name, Double price, int code, String expiry_date, String hair_type) {
        super(name, price, code, expiry_date);
        this.hair_type = hair_type;
    }
    @Override
    public void show() {
        super.show();
        System.out.println("Hair Type: " + hair_type);
    }
}
class Soap extends Toiletries {
    private Boolean liquid;
    public Soap(String name, Double price, int code, String expiry_date, Boolean liquid) {
        super(name, price, code, expiry_date);
        this.liquid = liquid;
    }
    @Override
    public void show() {
        super.show();
        System.out.println("Liquid: " + liquid);
    }
}
public class Main {
    public static void main(String[] args) {
        Shampoo s = new Shampoo("Sunsilk", 600.0, 123, "10/10/25", "Dry");
        s.show();
        System.out.println("Code: " + s.get_code());
    }
}

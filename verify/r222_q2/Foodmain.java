class Food {
    Double calories, fat, carb;
    Food(Double calories, Double fat, Double carb) {
        this.calories = calories;
        this.fat = fat;
        this.carb = carb;
    }
    void description() {
        System.out.println("Inside Food class");
    }
}
class Fastfood extends Food {
    String brand;
    Double price;
    Fastfood(Double calories, Double fat, Double carb, String brand, Double price) {
        super(calories, fat, carb);
        this.brand = brand;
        this.price = price;
    }
    void Fastfoodreview() {
        System.out.println("Inside the review method of Fastfood class.");
    }
}
class Homemade extends Food {
    String cook;
    Homemade(Double calories, Double fat, Double carb, String cook) {
        super(calories, fat, carb);
        this.cook = cook;
    }
    void Homemadereview() {
        System.out.println("Inside the review method of Homemade class.");
    }
    @Override
    void description() {
        System.out.println("Inside Homemade class, cooked by " + cook);
    }
}
public class Foodmain {
    public static void main(String[] args) {
        Food f1 = new Homemade(350.0, 12.0, 40.0, "Mom");
        Food f2 = new Fastfood(800.0, 35.0, 90.0, "KFC", 450.0);
        ((Homemade) f1).Homemadereview();
        ((Fastfood) f2).Fastfoodreview();
        f1.description();
        f2.description();
    }
}

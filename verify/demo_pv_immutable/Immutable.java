public class Immutable {
    static void changeText(String s) {
        s = s + " World";   // builds a NEW String and re-points only the local s
    }

    static void addOne(Integer n) {
        n = n + 1;          // a NEW Integer, again only in the local n
    }

    public static void main(String[] args) {
        String text = "Hello";
        changeText(text);
        System.out.println(text);

        Integer count = 5;
        addOne(count);
        System.out.println(count);
    }
}

class Parent {
    int i = 10;
    int k;
    Parent(int j) {
        System.out.println("Parent sees i = " + i);
        j = j * 2;
        i = j * 10;
    }
}
class Child extends Parent {
    Child(int j) {
        super(j);
        System.out.println("Child sees i = " + i + ", j = " + j);
        i = i + j;
    }
}
public class Main {
    public static void main(String[] args) {
        Child c = new Child(4);
        System.out.println(c.i + " " + c.k);
    }
}

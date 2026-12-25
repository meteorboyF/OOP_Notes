interface FirstInterface {
    public void myMethod_1();
    public void myMethod_2();
    public void myMethod_3();
}
interface SecondInterface extends FirstInterface {
    public void myOtherMethod_1();
    public void myOtherMethod_2();
    public void myOtherMethod_3();
}
abstract class Animal {
    public abstract void animalSound();
    public abstract void animalEat();
    public abstract void animalJump();
    public abstract void animalSpeed();
    public void sleep() {
        System.out.println("Zzzzzz");
    }
}
class Tiger extends Animal implements SecondInterface {
    // 3 from FirstInterface (inherited by SecondInterface)
    public void myMethod_1() { System.out.println("myMethod_1"); }
    public void myMethod_2() { System.out.println("myMethod_2"); }
    public void myMethod_3() { System.out.println("myMethod_3"); }
    // 3 from SecondInterface
    public void myOtherMethod_1() { System.out.println("myOtherMethod_1"); }
    public void myOtherMethod_2() { System.out.println("myOtherMethod_2"); }
    public void myOtherMethod_3() { System.out.println("myOtherMethod_3"); }
    // 4 from the abstract class Animal
    public void animalSound() { System.out.println("animalSound"); }
    public void animalEat()   { System.out.println("animalEat"); }
    public void animalJump()  { System.out.println("animalJump"); }
    public void animalSpeed() { System.out.println("animalSpeed"); }
    // main calls these two, but no type declares them
    public void myMethod()      { System.out.println("myMethod"); }
    public void myOtherMethod() { System.out.println("myOtherMethod"); }
}
class Main {
    public static void main(String[] args) {
        Tiger myObj = new Tiger();
        myObj.myMethod();
        myObj.myOtherMethod();
    }
}

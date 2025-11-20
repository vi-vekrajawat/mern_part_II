import java.util.function.*;


interface MyFunction{
    void doSomething();
    // you can't define two abstract method
}

class Functional{
    public static void main(String[] args){
        MyFunction func = ()-> System.out.println("Hii Functional InterFace");
        func.doSomething();
        Predicate <Integer> p = x->x%2 == 0;
        System.out.println("Predicate Execute" + p.test(15));

    }
}

/*
A Functional Interface is an interface that contains exactly one abstract method. 
It can have multiple default or static methods, but only one abstract method is allowed.
Functional interfaces are the backbone of lambda expressions in Java — 
a lambda can only be used where a functional interface is expected.

Abstract Method:->
An abstract method is a method without a body — it only has a declaration (signature), not implementation. 
The actual implementation is provided by subclasses.
abstract returnType methodName(parameters); // It is Syntax
abstract void draw();  // No method body

Uses:->
They are used inside abstract classes or interfaces, where they act as a template or contract that child classes must follow.

Predined Functional InterFace:->
1) Function<T,R>   R apply(T t) ->     Abstract Method    Takes One Input returns Result 
2) Consumer<T>     void accept(T t) -> Abstract Method   Takes One Input returns void(nothing)(used for printing,loging)
3) Supplier<T>     T get() ->          Abstract Method            Takes No Input returns Result
4) Predicate<T>    boolean test(T t) -> Abstract Method   Takes One Input returns boolean(used for filtering)
5) BiFunction<T,U,R>	R apply(T t, U u)	Takes two inputs, returns a result
6) BiPredicate<T,U>	boolean test(T t, U u)	Takes two inputs, returns true/false
7) UnaryOperator<T>	T apply(T t)	Like Function<T, T>, returns same type as input
8) BinaryOperator<T>	T apply(T t1, T t2)	Like BiFunction<T, T, T>, returns same type
*/
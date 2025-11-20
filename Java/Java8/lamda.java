class lamda{
    public static void main(String[] args){
        Runnable r = ()->System.out.println("Hello"); //java 8 feature 
        r.run();
    }
}

/*
Lamda Expression :- It is used to the implemention of of functional interface .
it enables functional interface 
(parameters) -> { body }  -> Basic Syntax  (It is also known as anonymous functiona)
uses:->
Event Handleing(buttons,threads)
Working with Stram and Collections
*/

/*
It is brfore Java * feature 

Runnable r = new Runnable(){
    public void run(){
        System.out.println("Hello Lamda function");
    }
}
*/
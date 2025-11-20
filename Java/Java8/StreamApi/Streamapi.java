import java.util.stream.*
class Streamapi{
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4,)
        numbers.stream().Filter(x -> x % 2 == 0).forEach(System.out::println);
    }
}
/*
Process Data from collections(List,Set) in a PipeLine
use Opreations Like Filter,Sort,Map

*/
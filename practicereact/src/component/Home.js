import CustomHook from "./CustomHook"
import Calculator from "./NewCustomHook"

function Home(){
    const {state,addition,multiply,substraction,reset} = Calculator()
    return<>
    <p>I made a custom Hook , I am testing of that</p>
    <p> Answer :{state}</p>
    <button onClick={addition}>Additon</button>
    <button onClick={multiply}>Multiply</button>
   <button onClick={substraction}>Substraction</button>
    <button onClick={reset}>Reset</button>
    </>
}

export default Home
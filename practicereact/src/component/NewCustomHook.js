import { useState } from "react";

function Calculator(){
    const [state,setState]  = useState(0)

    const addition = () => setState(prev=>prev+1)
    const multiply = ()=> setState(prev=>prev*2)
    const substraction = ()=> setState(prev=>prev-1)
    const reset = () => setState(0)

    return {state,addition,multiply,substraction,reset}
}

export default Calculator
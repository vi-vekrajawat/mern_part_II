import { useState } from "react";

function CustomHook(){
    const [count,setCount] = useState(0)
    const increment = () => setCount(prev=>prev+1)
    const descrement = ()=> setCount(prev=>prev-1)
    const rest =()=>setCount(0)

    return {count,increment,descrement,rest}
}

export default CustomHook

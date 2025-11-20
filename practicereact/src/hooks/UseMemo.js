import { useMemo, useState } from "react";

function UseMemo(){
    console.log("use Memo hook")
const [count,setState] = useState(0)
    const heaveFunction =useMemo(()=>{
        console.log("Calculating.......")
        let sum = 0;
        for(let i=0;i<1000;i++){
            sum +=i
        }
        return sum
    },[])

    return<>
    <p>
        count: {count}
    </p>
    <button onClick={()=>setState(count+1)}>Increment</button>
    <p>{heaveFunction}</p>
    </>
}

export default UseMemo
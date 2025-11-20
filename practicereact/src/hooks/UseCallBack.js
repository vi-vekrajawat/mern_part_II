import React, { useState, useCallback } from "react"

const Child = React.memo(({ onAction }) => {
    console.log("child rendered")
    return <button onClick={onAction}>Clicked Child</button>
})

function UseCallBack() {
    const [count, setCount] = useState(0)

    const handleClick = useCallback(() => {
        console.log("Clicked!")
    }, [])

    return <>
        <div>
            <p>count : {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <Child onAction={handleClick}></Child>
        </div>
    </>
}

export default UseCallBack

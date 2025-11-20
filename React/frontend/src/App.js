import { useState } from "react"

function App() {

  const [state, setState] = useState(0)
  const increment = () => {
   setState(prev=>Math.min(prev+2,11))
  
  }
  const decremnet = () => {
   setState(prev=>Math.max(prev-1,0))
   
  }
  return <>
    <button onClick={() => increment()}>Increment</button>
    <button onClick={() => decremnet()}>Decrement</button>
    <h3>Here the State {state}</h3>
  </>
}

export default App
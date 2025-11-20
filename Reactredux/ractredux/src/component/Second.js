// component/Second.js
import { useSelector, useDispatch } from "react-redux";
import { incrementCounter, incrementEvenCounter, incrementOddCounter } from "../redux-config/CounterSlice";

function Second() {
  const dispatch = useDispatch();
  const { counter, evenCounter, oddCounter } = useSelector((state) => state.DataCounter);

  return (
    <>
      <hr />
      <h1>First Component</h1>
      <h2>Counter: {counter}</h2>
      <h3>Even Counter: {evenCounter}</h3>
      <h4>Odd Counter: {oddCounter}</h4>

      <button onClick={() => dispatch(incrementCounter())}>+1 Counter</button>
      <button onClick={() => dispatch(incrementEvenCounter())}>+2 Even Counter</button>
      <button onClick={() => dispatch(incrementOddCounter())}>+2 Odd Counter</button>
    </>
  );
}

export default Second;

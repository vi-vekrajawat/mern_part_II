// App.js
import React from "react";
import Second from "./component/Second";
import { Provider } from "react-redux";
import Store from "./redux-config/Store";

function App() {
  return (
    <Provider store={Store}>
      <Second />
    </Provider>
  );
}

export default App;

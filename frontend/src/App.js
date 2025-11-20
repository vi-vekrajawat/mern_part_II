// src/App.js
import React from "react";
import Payment from "./Payment";

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <header style={{ background: "#f6f8fa", padding: 20 }}>
        <h1 style={{ margin: 0 }}>School Payment Demo</h1>
      </header>
      <main style={{ padding: 20 }}>
        <Payment />
      </main>
    </div>
  );
}

export default App;

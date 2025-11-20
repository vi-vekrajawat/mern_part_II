// src/App.js
import React from 'react';
import DealsDashboard from './components/DealsDashboard';
import Header from './components/Header'; // You'll need to create a simple Header component

function App() {
  return (
    <div className="App">
      {/* The Header component is not fully implemented here but should contain your top nav */}
      <Header /> 
      <DealsDashboard />
    </div>
  );
}

export default App;
// src/App.jsx
import React from 'react';
import DrumMachine from './DrumMachine.jsx'; // Import the new component
import './App.css'; // You can keep your global styles here

function App() {
  return (
    <>
      {/* This is where your drum machine will be rendered */}
      <DrumMachine />
      {/* You can remove the default Vite/React logos and counter */}
    </>
  );
}

export default App;
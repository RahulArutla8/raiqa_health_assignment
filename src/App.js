import React, { useState } from 'react';
import Counter from './components/Counter';
import ListView from './components/ListView';
import './styles.css';

function App() {
  const [numbers, setNumbers] = useState([]);

  const handleAddToList = (value) => {
  if (numbers.includes(value)) {
    alert(`⚠️ The number ${value} is already in the list!`);
    return false; // ❌ Don't reset counter
  } else {
    setNumbers(prev => [...prev, value]);
    return true; // ✅ Okay to reset counter
  }
};


  const handleResetList = () => {
    setNumbers([]);
  };

  return (
    <div className="container">
      <h1>RAIQA Health Assignment</h1>

      <Counter onAdd={handleAddToList} />

      {numbers.length > 0 && (
        <>
          <ListView items={numbers} />
          <div style={{ textAlign: 'center', marginTop: '10px' }}>
            <button onClick={handleResetList}>Reset List</button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;

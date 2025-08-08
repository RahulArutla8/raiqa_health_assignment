// src/components/Counter.js
import React, { useState } from 'react';

function Counter({ onAdd }) {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => (prev > 0 ? prev - 1 : 0));

  const handleAdd = () => {
    if (count > 0) {
      const shouldReset = onAdd(count);
      if (shouldReset) {
        setCount(count);
      }
    }
  };

  return (
    <div style={{ textAlign: 'center', marginBottom: '20px' }}>
      <h2>Counter: {count}</h2>
      <button onClick={decrement}>-</button>
      <button onClick={increment}>+</button>
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default Counter;

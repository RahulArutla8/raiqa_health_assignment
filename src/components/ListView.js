// src/components/ListView.js
import React, { useState, useEffect } from 'react';

function ListView({ items }) {
  const [sortedItems, setSortedItems] = useState([]);
  const [ascending, setAscending] = useState(true);

  useEffect(() => {
    const sorted = [...items].sort((a, b) => ascending ? a - b : b - a);
    setSortedItems(sorted);
  }, [items, ascending]);

  const toggleSort = () => setAscending(prev => !prev);

  const max = Math.max(...items);
  const min = Math.min(...items);

  return (
    <div style={{ textAlign: 'center' }}>
      <button onClick={toggleSort}>
        Sort: {ascending ? 'Ascending' : 'Descending'}
      </button>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {sortedItems.map((item, index) => (
          <li
            key={index}
            style={{
              fontWeight: item === max || item === min ? 'bold' : 'normal',
              color: item === max ? 'green' : item === min ? 'red' : 'black',
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListView;

import React from 'react';

const FruitList = ({ fruits, onDeleteFruit }) => {
  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index} style={{ marginBottom: '5px' }}>
          {fruit} 
          <button 
            onClick={() => onDeleteFruit(index)} 
            style={{ marginLeft: '10px', color: 'red' }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

export default FruitList;
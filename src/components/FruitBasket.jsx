import React, { useState } from 'react';
import FruitList from './FruitList';
import AddFruitForm from './AddFruitForm';

const FruitBasket = () => {
  // ✅ Requirement: State in parent (array of fruits)
  const [fruits, setFruits] = useState(['Apple', 'Banana', 'Orange']);

  // Add function: Uses spread operator
  const addFruit = (newFruit) => {
    setFruits([...fruits, newFruit]);
  };

  // Delete function: Uses .filter() to remove by index
  const deleteFruit = (indexToDelete) => {
    const updatedFruits = fruits.filter((_, index) => index !== indexToDelete);
    setFruits(updatedFruits);
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #aaa', borderRadius: '8px' }}>
      <h2>Fruit Basket</h2>
      
      {/* Passing the add function as a callback */}
      <AddFruitForm onAddFruit={addFruit} />
      
      {/* Passing the state and delete function */}
      <FruitList fruits={fruits} onDeleteFruit={deleteFruit} />
      
      {fruits.length === 0 && <p>The basket is empty!</p>}
    </div>
  );
};

export default FruitBasket;
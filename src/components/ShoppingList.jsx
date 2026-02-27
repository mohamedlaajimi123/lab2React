import React, { useState } from 'react';

const ShoppingList = () => {
  const [items, setItems] = useState(['Milk', 'Bread', 'Eggs']);
  const [newItem, setNewItem] = useState('');
  const [filter, setFilter] = useState('');

  const handleAdd = (e) => {
    e.preventDefault(); // 🛑 Stops the page from reloading
    if (!newItem.trim()) return;

    setItems([...items, newItem]);
    setNewItem(''); // Clear input
  };

  const removeLast = () => {
    setItems(items.slice(0, -1));
  };

  // Derived state: filtering the list based on user input
  const displayItems = items.filter(item => 
    item.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <>
      <h2>Shopping List</h2>

      {/* Filter Section */}
      <input 
        type="text" 
        placeholder="Filter list..." 
        value={filter}
        onChange={(e) => setFilter(e.target.value)} 
      />

      {/* ✅ Proper Form Implementation */}
      <form onSubmit={handleAdd}>
        <input 
          type="text" 
          placeholder="Add new item" 
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <button type="submit">Add Item</button>
      </form>

      <button onClick={removeLast}>Remove Last Item</button>

      <ul>
        {displayItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </>
  );
};

export default ShoppingList;
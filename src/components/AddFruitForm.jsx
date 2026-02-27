import React, { useState } from 'react';

const AddFruitForm = ({ onAddFruit }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    onAddFruit(text); // Calling the parent's function
    setText(''); // ✅ Requirement: Clear input after adding
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        placeholder="Enter fruit name..." 
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Add Fruit</button>
    </form>
  );
};

export default AddFruitForm;
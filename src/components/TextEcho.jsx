import React, { useState } from 'react';

const TextEcho = () => {
  const [text, setText] = useState('');

  // ✅ Requirement: Real-time calculations
  const charCount = text.length;
  
  // Requirement: Word count using .filter() to handle multiple spaces
  const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div>
      <h3>Text Echo</h3>
      
      {/* ✅ Requirement: Use onChange event */}
      <input
        type="text"
        placeholder="Start typing..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: '300px', padding: '8px' }}
      />

      <div style={{ marginTop: '15px' }}>
        {/* ✅ Requirement: Display text, characters, and words */}
        <p>You typed: <strong>"{text}"</strong></p>
        <p>Characters: <strong>{charCount}</strong></p>
        <p>Words: <strong>{wordCount}</strong></p>
      </div>
    </div>
  );
};

export default TextEcho;
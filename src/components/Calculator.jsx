import React, { useState } from 'react';

const Calculator = () => {
  const [num, setNum] = useState(10);

  // Requirement: Separate handlers for each operation
  const addOne = () => setNum(prev => prev + 1);
  const subtractOne = () => setNum(prev => prev - 1);
  const multiplyByTwo = () => setNum(prev => prev * 2);
  const divideByTwo = () => setNum(prev => prev / 2);
  const reset = () => setNum(0);

  return (
    <div>
      <h3>Simple Calculator</h3>
      {/* Requirement: Display current number */}
      <div style={{ fontSize: '1.5rem', margin: '10px 0' }}>
        Result: <strong>{num}</strong>
      </div>

      {/* Requirement: Buttons for operations */}
      <button onClick={addOne}>+1</button>
      <button onClick={subtractOne}>-1</button>
      <button onClick={multiplyByTwo}>×2</button>
      <button onClick={divideByTwo}>÷2</button>
      
      <br /><br />
      
      <button onClick={reset}>Reset</button>
    </div>
  );
};

export default Calculator;
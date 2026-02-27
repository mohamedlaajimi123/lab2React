import React, { useState } from 'react';

const ClickTracker = () => {
  // ✅ Requirement: Track clicks in state
  const [clicks, setClicks] = useState(0);

  // Click handler function
  const handleClick = () => {
    setClicks(clicks + 1);
  };

  // Reset handler
  const handleReset = () => {
    setClicks(0);
  };

  return (
    <div>
      {/* ✅ Requirement: Display updates with every click */}
      <h3>Click Tracker</h3>
      <p>You've clicked <strong>{clicks}</strong> times</p>

      {/* ✅ Requirement: Buttons for increment and reset */}
      <button onClick={handleClick}>Click Me!</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
};

export default ClickTracker;
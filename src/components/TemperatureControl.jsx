import React from 'react';

const TemperatureControl = ({ onIncrease, onDecrease }) => {
  return (
    <div style={{ textAlign: 'center' }}>
      <button onClick={onDecrease}>-1°</button>
      <button onClick={onIncrease} style={{ marginLeft: '10px' }}>+1°</button>
    </div>
  );
};

export default TemperatureControl;
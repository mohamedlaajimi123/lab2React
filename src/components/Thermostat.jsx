import React, { useState } from 'react';
import TemperatureDisplay from './TemperatureDisplay';
import TemperatureControl from './TemperatureControl';

const Thermostat = () => {
  // ✅ Requirement: State lives in parent
  const [temperature, setTemperature] = useState(20);

  const increase = () => setTemperature(prev => prev + 1);
  const decrease = () => setTemperature(prev => prev - 1);

  return (
    <div style={{ border: '2px solid #333', padding: '20px', borderRadius: '10px', maxWidth: '300px' }}>
      <h2>Thermostat</h2>
      {/* ✅ Pass state as prop */}
      <TemperatureDisplay temp={temperature} />
      
      {/* ✅ Pass callback functions as props */}
      <TemperatureControl onIncrease={increase} onDecrease={decrease} />
    </div>
  );
};

export default Thermostat;
import React from 'react';

const TemperatureDisplay = ({ temp }) => {
  let message = "It's comfortable";
  if (temp < 15) message = "It's cold!";
  if (temp > 25) message = "It's warm!";

  return (
    <div style={{ textAlign: 'center', margin: '10px' }}>
      <h3>Current Temperature: {temp}°C</h3>
      <p>Status: <strong>{message}</strong></p>
    </div>
  );
};

export default TemperatureDisplay;
import React from 'react';

const Checkout = ({ cart }) => {
  // ✅ Requirement: .reduce() to sum prices × quantities
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div style={{ marginTop: '20px', borderTop: '2px solid #333', paddingTop: '10px' }}>
      <h4>Total: ${total.toFixed(2)}</h4>
      <button onClick={() => alert('Proceeding to payment...')} disabled={cart.length === 0}>
        Checkout
      </button>
    </div>
  );
};

export default Checkout;
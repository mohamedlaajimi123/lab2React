import React from 'react';

const ShoppingCart = ({ cart, onRemoveFromCart }) => {
  return (
    <div className="shopping-cart">
      <h3>Your Cart</h3>
      {cart.length === 0 ? <p>Cart is empty</p> : (
        <ul>
          {cart.map((item) => (
            <li key={item.name}>
              {item.name} (qty: {item.quantity}) 
              <button 
                onClick={() => onRemoveFromCart(item.name)} 
                style={{ marginLeft: '10px', color: 'red' }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ShoppingCart;
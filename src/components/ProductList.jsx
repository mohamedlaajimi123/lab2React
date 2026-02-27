import React from 'react';

const ProductList = ({ onAddToCart }) => {
  const products = [
    { name: 'Laptop', price: 999 },
    { name: 'Mouse', price: 25 },
    { name: 'Keyboard', price: 75 },
    { name: 'Monitor', price: 299 },
  ];

  return (
    <div className="product-list">
      <h3>Available Products</h3>
      {products.map((product) => (
        <div key={product.name} style={{ borderBottom: '1px solid #eee', padding: '5px' }}>
          <span>{product.name} - ${product.price}</span>
          <button onClick={() => onAddToCart(product)} style={{ marginLeft: '10px' }}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
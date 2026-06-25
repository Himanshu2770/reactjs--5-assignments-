import React, { useState } from 'react';

const ProductQuantity = () => {
  const product = "Laptop";
  const price = 50000;

  const [quantity, setQuantity] = useState(1);

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const totalAmount = price * quantity;

  return (
    <>
      <h1>Product Quantity</h1>

      <div className="container">
        <p>Product: {product}</p>
        <p>Price: ₹{price}</p>

        <button onClick={decrease}>-</button>

        <span style={{ margin: "0 10px" }}>{quantity}</span>

        <button onClick={increase}>+</button>

        <p>Total Amount: ₹{totalAmount}</p>
      </div>
    </>
  );
};

export default ProductQuantity;
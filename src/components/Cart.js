import React, { useState } from 'react';
import myimage from '../components/images/waterbottle.jpg'
function ShoppingCart() {
  const [quantity, setQuantity] = useState(3);

  const handleQuantityChange = (delta) => {
    setQuantity((prevQuantity) => Math.max(1, prevQuantity + delta));
  };

  return (
    <div className="shopping-cart">
      

      <section className="product-section">
       <img src={myimage} alt="Leakproof Motivational Sipper Bottle" />
        <div className="product-info">
          <div className="price-details">
    
          </div>
        </div>
      </section>

      <section className="quantity-section">
        <button onClick={() => handleQuantityChange(-1)}>-</button>
        <span>{quantity}</span>
        <button onClick={() => handleQuantityChange(1)}>+</button>
      </section>

    </div>
  );
}

export default ShoppingCart;

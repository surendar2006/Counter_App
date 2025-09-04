import React, { useState } from 'react';
import manojImg from '../components/images/waterbottle.jpg';

function Toggle() {
  const [isDark, setDark] = useState(false);
  const [num, setNum] = useState(1); 

  const bgColor = isDark ? '#2b2b2b' : '#ffffff';
  const textColor = isDark ? '#ffffff' : '#222222';

  return (
    <div
      style={{
        backgroundColor: bgColor,
        color: textColor,
        minHeight: '100vh',
        padding: '40px',
        fontFamily: 'sans-serif'
      }}
    >
      {/* Theme Toggle */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h3>{isDark ? 'Dark Theme' : 'Light Theme'}</h3>
        <button
          onClick={() => setDark(!isDark)}
          style={{
            padding: '10px 20px',
            backgroundColor: isDark ? '#444' : '#ddd',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            color: isDark ? '#fff' : '#000'
          }}
        >
          CHANGE TO DARK MODE
        </button>
      </div>

      {/* Cart Layout */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          backgroundColor: isDark ? '#333' : '#f9f9f9',
          padding: '20px',
          borderRadius: '10px'
        }}
      >
        {/* Left Side - Product Info */}
        <div style={{ flex: 2, display: 'flex' }}>
          <img
            src= {manojImg}
            alt="Product"
            style={{ width: '150px', height: '150px', objectFit: 'contain', marginRight: '20px' }}
          />
          <div>
            <h3>Executive Rubber Bottle</h3>
            <p>2 waterbottle (1010 ml)</p>
            <p><b>Seller:</b> Hamilton Housewares</p>
            <p style={{ textDecoration: 'line-through' }}>₹445</p>
            <p style={{ color: 'green' }}>
              ₹400 <span style={{ fontSize: '14px' }}> (10% Off)</span>
            </p>

            {/* Quantity Controls */}
            <div style={{ display: 'flex', alignItems: 'center', marginTop: '10px' }}>
              <button
                onClick={() => num > 1 && setNum(num - 1)}
                style={{
                  padding: '5px 10px',
                  fontSize: '18px',
                  marginRight: '10px'
                }}
              >
                −
              </button>
              <span style={{ fontSize: '18px' }}>{num}</span>
              <button
                onClick={() => setNum(num + 1)}
                style={{
                  padding: '5px 10px',
                  fontSize: '18px',
                  marginLeft: '10px'
                }}
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Price Details */}
        <div
          style={{
            flex: 1,
            backgroundColor: isDark ? '#222' : '#fff',
            padding: '20px',
            borderRadius: '10px',
            boxShadow: isDark ? 'none' : '0 0 10px rgba(0,0,0,0.1)'
          }}
        >
          <h4>PRICE DETAILS</h4>
          <hr />
          <p>Price ({num} item): ₹{400 * num}</p>
          <p>Discount: ₹{45 * num}</p>
          <p>Platform Fee: ₹0</p>
          <hr />
          <h4>Total Amount: ₹{(400 * num)}</h4>
          <p style={{ color: 'green' }}>You will save ₹{45 * num} on this order</p>
          <button
            style={{
              marginTop: '10px',
              width: '100%',
              padding: '10px',
              backgroundColor: '#fb641b',
              color: 'white',
              border: 'none',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            PLACE ORDER
          </button>
        </div>
      </div>
    </div>
  )
}

export default Toggle
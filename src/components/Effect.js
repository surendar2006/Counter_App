import React, { useEffect, useState } from 'react'

function Effect() {
    const [name, setName] = useState('');
    useEffect(() => {
        const savedName = localStorage.getItem('name');
        if (savedName) setName(savedName);
    }, []);
    const handlechange = (e) => {
        setName(e.target.value);
        localStorage.setItem('name', e.target.value);
    }
  return (
  <div>
    <input type='text' placeholder='Enter your name' value={name} onChange={handlechange} />
    <p>Hello,{name || 'Stranger'}</p>
  </div>
  )
}

export default Effect

import React, { useState } from 'react'

function Counter() {
     const [count,setCount] = useState(0)
    // const increment = () =>{
    //     setCount(count + 1);
    // }
    // const decrement = () => {
    //     if(count > 0){
    //         setCount(count - 1);
    //     }
    // }
  return (
    <div>
      <h1>Count: {count}</h1>
      <form>
        <input type="number" value={count} onChange={(e) => setCount(Number(e.target.value))} />
      </form>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => {if(count > 0){setCount(count - 1);}}}>Decrement</button>
    </div>
  )
}

export default Counter

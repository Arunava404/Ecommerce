import React from 'react'
import { useState } from 'react'

const FixButton = () => {
 const [count, setCount] = useState(0);

  function addThree() {
    setCount(count + 3);
  
  }

  function addLater() {
    setTimeout(() => {setCount( prevCount=>prevCount+1);}, 2000);
    
  }
 return (
    <>
      <h1>{count}</h1>
      <button onClick={addThree}>+3</button>
      <button onClick={addLater}>+1 after 2s</button>
    </>
  );
}
export default FixButton
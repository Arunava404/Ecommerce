import React from 'react'
import{useState} from 'react'
const Clear = () => {
    const[text,setText]=React.useState("")
  return (
    <div>
    
        <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
        <div>
          <button onClick={() => setText("")}>clear</button>
          </div>
        
    </div>
  )
}

export default Clear
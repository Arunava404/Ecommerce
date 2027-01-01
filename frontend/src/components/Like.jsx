import React from 'react'
import {useState} from 'react'

const Like = () => {
    const [colour,setColour]=useState("🤍");
    const [number,setNumber]=useState("120");
    const change=()=>{
        setColour(colour==="🤍" ? "❤️" : "🤍");
        setNumber(colour==="🤍" ? "121" : "120");
    }
  return (
    <div>
        <button onClick={change}>{colour}{number}</button>
    </div>
  )
}

export default Like
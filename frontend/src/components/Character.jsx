import React from 'react'
import {useState}from 'react'

const Character = () => {
    const [count, setCount] =useState("0")
    function charcterCHange(e){
        setCount(e.target.value.length.toString())
    }
  return (
    <div>
        
        <textarea name={count} onChange={charcterCHange} ></textarea>
       <p> count is:{count}</p>
    </div>
  )
}

export default Character
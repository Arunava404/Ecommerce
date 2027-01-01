import React from 'react'
import {useState} from 'react'
import './cards.css'

const Traffic = () => {
    const arr=["red","yellow","green"]
    const [change,setChange]=useState("0")
const colorchange=()=>{
   setChange(change==="0"?"1":(change==="1"?"2":"0"))
}
  return (
    <div>
        <p> {arr[change]}</p>
        <div className='row'>
        <div className={change==='0'?'circle1':'circle6'}></div>
         <div className={change==='1'?'circle2':'circle5'}></div>
          <div className={change==='2'?'circle3':"circle4"}></div>
          </div>
       <button onClick={colorchange}>change it</button>
    </div>
  )
}

export default Traffic
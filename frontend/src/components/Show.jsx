import React from 'react'
import {useState} from 'react'

const Show = () => {
const[show,setShow]=useState("hi i am arunava");
const[btn,setBtn]=useState(false);
const change=()=>{
    setShow("");
    if (btn===true){
        setBtn(false);
        setShow("hi i am arunava");
    }else{
    setBtn(true);
    }
}

  return (
    <div>

        <p>{show}</p>
        <button onClick={change}>
            {btn ? 'show' : 'hide'}
        </button>
    </div>
  )
}

export default Show
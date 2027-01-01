import React from 'react'
import {useState }from 'react'

const SimpleCounter = () => {
    const [count,setCount]=useState(0);
    // const [mycolor,setMycolor]=useState('pink');
   
  return (
  
    <div>
        <h1>Simple Counter</h1>
        <h style ={{color:count==0?'blue':(count>0?'green':'red')}}>count is {count}</h> 
        <button onClick={()=>{
            if(count==10){
                return;
            }
            setCount(count+1);
        
        }}>
            Increment
        </button>
        <button onClick={()=>{
            if(count==-10){
                return;
            }
            setCount(count-1);
           
           
        }}>
            Decrement
        </button>
        <button onClick={()=>{
            setCount(0);
            // setMycolor('pink');
        }}>
            reset
        </button>
    </div>
  )
}

export default SimpleCounter
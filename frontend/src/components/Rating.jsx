import React from 'react'
import {useState} from 'react';

const Rating = ({max=5,onRate}) => {
    const[rating,setRating]=useState(0);
    const[hover,setHover]=useState(0);
    const handleClick=(n)=>{
        setRating(n);
        onRate(n);
    }

  return (
    <div>
        {Array.from({length:max},(_,index)=>{
            const n=index+1;

            return(
                <span
                key={n}
                onClick={()=>handleClick(n)}
                onMouseEnter={()=>setHover(n)}
                onMouseLeave={()=>setHover(0)}
                style={{
                     fontSize: '35px',
                     cursor: 'pointer',
                     color: n <= (hover || rating) ? 'gold' : 'gray'
                }}
                >
                      ★  
                </span>
            );
        })}
    </div>
  );
};

export default Rating
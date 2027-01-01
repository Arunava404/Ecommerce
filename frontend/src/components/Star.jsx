import React from 'react'
import {useState}from 'react'

const Star = () => {
const [value,setValue]=useState(null);
// const[hover,setHover]=useState(0);
const [currIndex,setCurrIndex] = useState(null)
   const changeColor=(n)=>{
       setValue(n);  
       setCurrIndex(n);
   }
  
    return (
        <div>

            {[1, 2, 3, 4, 5].map((it,ind) => (
                <span
                key={it}
                onClick={()=>changeColor(ind)}
                 onMouseEnter={()=>setCurrIndex(ind)}
                 onMouseLeave={()=>{setCurrIndex(value)}}
                    style={{
                        fontSize: '30px',
                        cursor: 'pointer',
                         color: (ind <= currIndex) && (currIndex !==null)? 'red':'grey'
                    }}
                > ★  </span>
            ))}
         
            <p>you clicked {value}</p>
            

        </div>
    )
}

export default Star
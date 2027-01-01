import React from 'react'
import { useEffect } from 'react'
import {useState} from 'react'
function Effect(){
const [count,setCount]=useState(0);
useEffect(()=>{
  console.log("count changed",count);
},[count]);
return(
<div>
<button onClick={()=>setCount(count+1)}>click me</button>
</div>
);
}
export default Effect
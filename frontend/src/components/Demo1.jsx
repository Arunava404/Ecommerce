import React, { useState } from 'react'
import Demo2 from './Demo2'

const Demo1 = ({ data }) => {
    const [num, setNum] = useState(10);
    const [myColor, setMyColor] = useState('green');

    let mynum = 10;
  return (
    <div>
        <h1>Demo1 Component {data}</h1>
        <h1 style={{color:'red'}}>{2+2}</h1>
        <h1 style={{color:'blue'}}>mynum: {mynum}</h1>
        <h1 style={{color:myColor}}>Num: {num}</h1>
        <button onClick={()=>{
            console.log('Button clicked!');
            mynum = 20; // This will not work as expected because mynum is a constant
            console.log('mynum:',mynum)
            setNum((pre)=>pre+10); // This will update the state and re-render the component
            }}>Click me</button>
            <button onClick={()=>{
                setMyColor(myColor=='red'?'green':'red')
            }}>change color</button>
        {/* <Demo2 data={data}/> */}
    </div>
  )
}

export default Demo1

import {useState} from 'react'

export const Counter = () => {
     const [num, setNum] = useState(10);
     const [myColor, setMyColor] = useState('green');
  return (
    <div>
        Counter:{num}
         <h1 style={{ color:myColor }}> {num}</h1>
      <button classname="btn1" onClick={()=>{
        setNum((pre)=>pre+1)
         setMyColor(myColor=='red'?'green':'red')
      }}>+</button>
  

      <button classname="btn2"onClick={()=>{
        setNum((pre)=>pre-1)
         setMyColor(myColor=='green'?'red':'green')
      }}>-</button>

      
      <button classname="btn2"onClick={()=>{
        setNum(0)
         setMyColor(myColor=='green'?'red':'green')
      }}>reset</button>

      
  </div>
  )
}



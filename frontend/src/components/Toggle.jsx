import { useState } from 'react';

export const Toggle = () => {
  const [btn, setBtn] = useState(true);
  // ============button on/off =============
//  const message = "React is a JavaScript library.";
//   const changeButton = () => {
//     if (btn === true) {
//       setBtn(false);
//     } else {
//       setBtn(true);
//     }
//   };

//   return (
//     <button onClick={changeButton}>
//       {btn ? 'ON' : 'OFF'}
//     </button>
//   );
// //===============paragraph show hide===========================
// const changeText=()=>{
//    setBtn(!btn);
// };
// return(
//     <div>
//       <button onClick=
//       {changeText}>change this 
//     </button>
//      {btn && <p>React is a JavaScript library.</p>}
//     </div>
// )


//================== change text =================
// const changeText=()=>{
//  if(btn==true){
//     setBtn(false);
//  }else{
//     setBtn(true);
//  }
// };
// return(
//     <div>
//         <button onClick={changeText}>  change this</button>
//        <p>{btn?'hello':"welcome to react"}</p>
      
//     </div>
// )



 };
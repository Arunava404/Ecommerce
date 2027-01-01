import {useState} from 'react'

function Event(){
    const [name,setName]=useState(" guest");
    // const handleChange=(e)=>{
    //     setName(e.target.value)
    // };
    // return(
    //     <div>
    //         <input type="text"onChange={handleChange}/>
    //         <p>you typed:{name}</p>
    //     </div>
    // )
    //=================initially shows hello guest then output===========
    const nameChange=(e)=>{
        setName(e.target.value)
    };
    return(
        <div>
         
            <input type="text"onChange={nameChange} />
             <p>hello {name}</p>
        </div>
    )
}
export default Event
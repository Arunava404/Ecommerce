import React, { useState } from 'react'


const TextBox = () => {
    const [text, setText] = useState({
        name:"",
        age:""
})
    // const [age,setAge]=useState("")
    // const[list1,setList1]=useState([])
    const [list, setList] = useState([])
   const [editIndex,setEditIndex]=useState(null)
   
     function save() {
        if (editIndex !== null) {
            list[editIndex] = text
            // list1[editIndex]=age
            // setList1([...list1])
            setList([...list])
            setEditIndex(null)
        } else {
            setList([...list, text])
            // setList1([...list1,age])
        }

      setText({ name: "", age: "" })
    }
    function edit(index){
        console.log(index)
        setEditIndex(index)
        setText(list[index])
        //  setAge(list1[index])

    }
    // function edit1(index){
    //     console.log(index)
    //      setEditIndex(index)
    //       setAge(list1[index])
    // }

    return (
        <div>
            <input type="text" value={text}
                placeholder='enter name here'
                onChange={(e) => setText({ ...text, name: e.target.value })} />
            <br />
           
            <br />
            <input type="number"  value={text}
            placeholder='enter age here'
            onChange={(e)=>setTextsetText({ ...text, age: e.target.value })}/>
            <br />
             <button onClick={save}>enter </button>
           

            <ul>
                {list.map((item, index) => (
                   
                    <li key={index}>{item} <button onClick={()=>edit(index)}>edit</button></li>
                 
                ))}
                {/* {list1.map((item,index)=>(
                   <li key={index}>{item}<button onClick={()=>edit(index)}>edit</button></li>
               ) )} */}
            </ul>
           


        </div>
        
    )
}

export default TextBox
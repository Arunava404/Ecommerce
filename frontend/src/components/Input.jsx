import React from 'react'

const Input = () => {
const [names,setNames]=React.useState([]);

// const arr=[5];
const sub=(e)=>{
   e.preventDefault();
    const form = e.currentTarget;
    const newName = form.elements.name.value.trim();
    if(
    names.some((name) => name.toLowerCase() === newName.toLowerCase())){
         const result = window.confirm(
      ` username already existsDo you want to add "${newName}"?`
    );
    if (!result) {
        return;
    }
}
    
//    arr.push(name);
   if (!newName) return;

  setNames((previousNames) => [...previousNames, newName]);
  form.reset();
};
  return (

    <div>
      
    
        <form action=" " onSubmit={sub}>
            
            <input type="text" placeholder="Enter your name" name="name"/>
         <button type="submit">Submit</button>
         </form>
             <ul>
  {names.map((name, index) => (
    <li key={index}>{name}</li>
  ))}
</ul>
<p></p>
    </div>
  )
}

export default Input
        
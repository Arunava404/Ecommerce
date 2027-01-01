import React from 'react'
import { useState } from 'react'



const Filter = () => {
  const [filter, setFilter] = useState("all")

  const employees = [
    { id: "1", name: "Arunava", department: "IT" },
    { id: "2", name: "Arghya", department: "HR" },
    { id: "3", name: "Rajdeep", department: "IT" },
    { id: "4", name: "Sourav", department: "Finance" }
  ];

  const Students = [
    { id: "1", name: "Arindam", department: "IT", age: 22 },
    { id: "2", name: "Sourav", department: "HR", age: 25 },
    { id: "3", name: "Rohit", department: "IT", age: 23 },
    { id: "4", name: "Rohit", department: "Finance", age: 24 }
  ];
  const filteredEmployes = employees.filter((emp) => {
    if (filter === "IT") {
      return emp.department === "IT";
    }
    else if (filter === "HR") {
      return emp.department === "HR";
    } else if (filter === "Finance") {
      return emp.department === "Finance"
    }

  })
  return (

    <div
    style={{
    backgroundColor: "lightblue",
    padding: "5px",
    margin: "5px",
    borderRadius: "5px"
       }}
    >
      <button onClick={() => setFilter("IT")}>IT</button>
      <div>
        <button onClick={() => setFilter("Finance")}>Finance</button>
      </div>
      <div >
        <button onClick={() => setFilter("HR")}>HR</button>
      </div>


      <ul style={{backgroundColor:"pink"}}>
        {filteredEmployes.map((ptr) => (
          <li >
            {ptr.name}

            <li>{ptr.id}</li>
           
          </li>
        ))}
      </ul>

      {/* <div style={{
        backgroundColor: "lightgreen",
        padding: "5px",
        width: "200px",
        margin: "5px",
        borderRadius: "5px"
      }}>
        <h2>Name: Arindam</h2>
        <h2>Age: 22</h2>
      </div> */}
      <div style={{ alignContent: 'center', display: 'inline-block', alignItems: 'center' }}>

        {Students.map((item, index) => {
          //  console.log("item",item);
          return item.age >23 &&
            <>
               <div style={{
                backgroundColor: "lightgreen",
                padding: "5px",
                width: "200px",
                margin: "5px",
                borderRadius: "5px"
              }}>
                  <h2>Name: {item.name}</h2>
                  <h2>Age: {item.age}</h2>
              </div>
            </>
        })}
      </div>

    </div>
  )
}

export default Filter
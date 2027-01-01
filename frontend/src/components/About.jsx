//this is for practising route concept
import React from 'react'
import {Link, useNavigate}from "react-router-dom"

const About = () => {
    const navigation = useNavigate();
  return (
    <div>
        <h1>welcome to About section</h1>
        <div style={{
        backgroundColor: "lightgreen",
        padding: "5px",
        width: "200px",
        margin: "5px",
        borderRadius: "5px",
        display: "inline-block",
        alignItems: 'center'
      }}>
            <Link to="/">go to main page</Link>
            </div>
         <button onClick={()=>navigation('/')}>Home</button>
        
        </div>
  )
}

export default About
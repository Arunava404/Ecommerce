//this is for practising route concept
import React from 'react'
import {Link} from "react-router-dom"
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigation= useNavigate();
  return (
    <div>
        <h1>Hello welcome to HOME page</h1>
        <Link to="/About">go to about</Link>
        {/* //another method */}
        <div >   <button onClick={()=>navigation('/About')}>About</button>
        </div>
      
        </div>
  )
}

export default Home
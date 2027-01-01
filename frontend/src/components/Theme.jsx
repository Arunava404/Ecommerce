import React from 'react'
import { useState } from 'react'
import './cards.css'

const Theme = () => {
  const [btn, setBtn] = useState("")
  const [theme, setTheme] = useState("light")

  const change = () => {
    setBtn(btn=== "light" ? "dark" : "light")
    setTheme(theme=== "light" ? "dark" : "light")
  }

  return (
    <div className={`card ${theme}`}>
      hi
      <div>
      <button onClick={change}>{btn==="light"? '☀️' : ' 🌙'}</button>
      </div>
    </div>
  
  )
}

export default Theme
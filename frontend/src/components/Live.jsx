import React, { useState } from 'react'
import './cards.css'

const Live = () => {
  const [text, setText] = useState("")

  const handleChange = (e) => {
    setText(e.target.value)
  }

  const clearText = () => {
    setText("")
  }

  // Character count
  const characterCount = text.length

  // Characters remaining
  const remaining = 50 - characterCount

  // Word count
  const words =
    text.trim() === ""
      ? 0
      : text.trim().split(/\s+/).length

  return (
    <div className='form'>
      <h2>Live Text </h2>

      <textarea
        type="text"
        value={text}
        onChange={handleChange}
        maxLength={50}
        placeholder="Enter your text..."
      />

      <p>Uppercase: {text.toUpperCase()}</p>

      <p>Character count: {characterCount}</p>

      <p>Word count: {words}</p>

      <p style={{ color: remaining < 10 ? "red" : "black" }}>
        {remaining} characters left
      </p>

      <button onClick={clearText}>
        Clear
      </button>
    </div>
  )
}

export default Live
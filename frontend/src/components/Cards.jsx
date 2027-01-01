import React from 'react'
import './Card.css'

const Cards = ({title,children}) => {
  return (
    <div className="card">
      <h2>{title}</h2>
       <div className="card-content">
        {children}
      </div>
    </div>
  )
}

export default Cards
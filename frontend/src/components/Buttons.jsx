import React from 'react'
import './Button.css'

const Buttons = ({
    variant="primary",
    size="md",
    children,
    ...props
})=>{
  return (
     <button 
     className={`btn ${variant} ${size}`}
     {...props}
     >
        {children}
     </button>
  )
}

export default Buttons 
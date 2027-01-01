import React from 'react'
import StudentCard from './StudentCard'
import './Student.css'

const StudenMain = () => {
  return (
    <div className="container">
      <StudentCard
      name="Arunava"
      roll={11}
      course="computer Science"
      marks={91}
      photo="https://i.pravatar.cc/150?img=12"
      />
      <StudentCard
        name="Rahul"
        roll={102}
        course="Information Technology"
        marks={35}
      />

      <StudentCard
        name="Priya"
        roll={103}
        course="Computer Science"
        marks={65}
        photo="https://i.pravatar.cc/150?img=47"
      />
    </div>
  )
}

export default StudenMain
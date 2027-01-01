import React from 'react'

const StudentCard = ({
  name,
  roll,
  course,
  marks,
  photo = "https://placehold.co/150x150?text=Fail"
}) => {
  return (
    <div className="card">
      <img src={photo} alt={name} />

      <h2>{name}</h2>
      <p>Roll: {roll}</p>
      <p>Course: {course}</p>
      <p>Marks: {marks}</p>

      <span className={marks >= 40 ? "pass" : "fail"}>
        {marks >= 40 ? "PASS" : "FAIL"}
      </span>
    </div>
  )
}

export default StudentCard
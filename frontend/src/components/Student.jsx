import React from 'react'

const Student = ({ name, marks }) => {
    if(marks>80){
 return (
    <div> {name} is pass with {marks} marks</div>
  )
}
else{
    return(
        <div>{name} is not pass</div>
    )
}
}

export default Student
import React from 'react'
import Buttons from './Buttons'
import Cards from './Cards'

const Comb = () => {
    return (
    <div>
      <h1>Reusable Components</h1>

      <Cards title="My Profile">
        <p>Name: Arunava</p>
        <p>Course: CSE</p>

        <Buttons variant="primary" onClick={() => alert("Profile opened!")}>
          View Profile
        </Buttons>
      </Cards>

      <Cards title="Actions">
        <Buttons variant="primary" size="sm">
          Save
        </Buttons>

        <Buttons variant="danger" disabled>
          Delete
        </Buttons>

        <Buttons variant="outline" size="lg" onClick={() => alert("Cancelled!")}>
          Cancel
        </Buttons>
      </Cards>
    </div>
  )
}

export default Comb
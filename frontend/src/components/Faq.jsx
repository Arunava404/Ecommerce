
import React, { useState } from 'react'
import './Dropdown.css'

const Faq = () => {

  const [active, setActive] = useState([])
  const [multiple, setMultiple] = useState(false)

  const questions = [
    {
      id: 1,
      question: "Q1. What is React?",
      answer: "React is a JavaScript library used to build user interfaces."
    },
    {
      id: 2,
      question: "Q2. What is useState?",
      answer: "useState is a React Hook used to manage state."
    },
    {
      id: 3,
      question: "Q3. What is JSX?",
      answer: "JSX lets us write HTML-like syntax inside JavaScript."
    },
    {
      id: 4,
      question: "Q4. What are props?",
      answer: "Props are used to pass data from one component to another."
    },
    {
      id: 5,
      question: "Q5. What is useEffect?",
      answer: "useEffect is a React Hook used to handle side effects."
    }
  ]

  const handleClick = (id) => {
    if (multiple) {
      if (active.includes(id)) {
        setActive(active.filter((item) => item !== id))
      } else {
        setActive([...active, id])
      }
    } else {
      setActive(active.includes(id) ? [] : [id])
    }
  }

  const handleMode = (e) => {
    setMultiple(e.target.checked)

    if (!e.target.checked && active.length > 1) {
      setActive([active[active.length - 1]])
    }
  }

  return (
    <div className="faq">
      <h2>Frequently Asked Questions</h2>

      <label>
        <input
          type="checkbox"
          checked={multiple}
          onChange={handleMode}
        />
        Allow multiple open
      </label>

      {questions.map((item) => (
        <div className="faq-item" key={item.id}>

          <h3 onClick={() => handleClick(item.id)}>
            {item.question}
            <span>
              {active.includes(item.id) ? "−" : "+"}
            </span>
          </h3>

          {active.includes(item.id) && (
            <p>{item.answer}</p>
          )}

        </div>
      ))}
    </div>
  )
}

export default Faq
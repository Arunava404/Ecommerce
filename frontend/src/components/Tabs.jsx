import React, { useState } from 'react'
import './Tabs.css'

const Tabs = () => {

  const [activeTab, setActiveTab] = useState(2)

  const tabs = [
    {
      id: 1,
      label: "Profile",
      content: "This is Profile content."
    },
    {
      id: 2,
      label: "Settings",
      content: "This is Settings content."
    },
    {
      id: 3,
      label: "Messages",
      content: "This is Messages content."
    }
  ]

  return (
    <div className="tabs">

      <div className="tab-buttons">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={activeTab === tab.id ? "active" : ""}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>

    </div>
  )
}

export default Tabs
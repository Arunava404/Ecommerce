
import React from 'react'
import { useState } from 'react'

const Bug = () => {
    const [tasks, setTasks] = useState(["Read", "Code"]);
    const [user, setUser] = useState({ name: "Asha", age: 20 });

    function addTask() {
        setTasks([...tasks, "Sleep"]);
    }

    function birthday() {
        setUser({ ...user, age: user.age + 1 });
    }

    return (
        <div>
            <button onClick={addTask}>Add task</button>
            <button onClick={birthday}>Birthday</button>

            <p>{user.name} is {user.age}</p>

            <ul>
                {tasks.map((t, index) => (
                    <li key={index}>{t}</li>
                ))}
            </ul>
        </div>
    )
}

export default Bug

import React from 'react'
import { useState } from 'react'

const List = () => {

  const [fruits, setFruits] = useState([
    { id: 1, name: "Apple" },
    { id: 2, name: "Mango" },
    { id: 3, name: "Banana" },
  ]);

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  const del = (id) => {
    setFruits((prevFruits) =>
      prevFruits.filter((fruit) => fruit.id !== id)
    );
  };

  const edit = (id) => {
    const fruit = fruits.find((fruit) => fruit.id === id);

    setEditId(id);
    setEditName(fruit.name);
  };

  const save = () => {
    setFruits((prevFruits) =>
      prevFruits.map((fruit) => {
        if (fruit.id === editId) {
          return { ...fruit, name: editName };
        }
        return fruit;
      })
    );

    setEditId(null);
    setEditName("");
  };

  const cancel = () => {
    setEditId(null);
    setEditName("");
  };

  return (
    <div>

      <h2>Fruits</h2>

      <ul>
        {fruits.map((fruit) => (
          <li key={fruit.id}>

            {editId === fruit.id ? (

              <>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />

                <button onClick={save}>
                  Save
                </button>

                <button onClick={cancel}>
                  Cancel
                </button>
              </>

            ) : (

              <>
                {fruit.name}

                <button onClick={() => edit(fruit.id)}>
                  Edit
                </button>

                <button onClick={() => del(fruit.id)}>
                  Delete
                </button>
              </>

            )}

          </li>
        ))}
      </ul>

    </div>
  )
}

export default List
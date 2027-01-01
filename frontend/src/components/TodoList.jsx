//Build a TodoList component that receives a todos array prop ({ id, text, done }). Render each item with a strikethrough style if done is true. If the array is empty, show "No todos yet — add one!" instead of an empty list. Use the correct key.
function TodoList({todos}){
   if(todos.length==0){
      return <p>No todos yet - add one!</p>
   }
   return(
    <ul>
        {todos.map((todo)=>(
            <li
                key={todo.id}
                style={{
                    textDecoration:todo.done?"line-through":"none",
                }}
                >
                {todo.text}
            </li>
        ))}
    </ul>
);
}
export default TodoList;
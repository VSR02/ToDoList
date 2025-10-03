import { useState } from "react";

function ToDoItem({ task, toggleTask, deleteTask, editTask }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(task.text);

  function handleEdit() {
    if (editing && text.trim()) {
      editTask(task.id, text);
    }
    setEditing(!editing);
  }

  return (
    <li className={task.completed ? "done" : ""}>
      {editing ? (
        <input 
          type="text" 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
        />
      ) : (
        <span onClick={() => toggleTask(task.id)}>{task.text}</span>
      )}
      <button onClick={handleEdit}>{editing ? "Save" : "Edit"}</button>
      <button onClick={() => deleteTask(task.id)}>Delete</button>
    </li>
  );
}

export default ToDoItem;

import { useState } from "react";
import Header from "../component/header";
import ToDoList from "../component/ToDoList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  // add new task
  function addTask(text) {
    if (text.trim() === "") return;
    const newTask = { id: Date.now(), text: text, completed: false };
    setTasks([...tasks, newTask]);
  }

  // toggle completed
  function toggleTask(id) {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }

  // delete task
  function deleteTask(id) {
    setTasks(tasks.filter(t => t.id !== id));
  }

  // edit task
  function editTask(id, newText) {
    setTasks(tasks.map(t => t.id === id ? { ...t, text: newText } : t));
  }

  return (
    <div className="app">
      <Header addTask={addTask} />
      <ToDoList 
        tasks={tasks} 
        toggleTask={toggleTask} 
        deleteTask={deleteTask} 
        editTask={editTask} 
      />
    </div>
  );
}

export default App;


import { useState } from "react";

function Header({ addTask }) {
  const [input, setInput] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    addTask(input);
    setInput("");
  }

  return (
    <header>
      <h1>To-Do App</h1>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Write your task here" 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
        />
        <button type="submit">Add</button>
      </form>
    </header>
  );
}

export default Header;

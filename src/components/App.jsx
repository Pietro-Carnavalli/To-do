import { useState } from "react";
import TodoItem from "./TodoItem";

function App() {
  const [text, setText] = useState('');
  const [task, setTask] = useState([]);

  function handleText(event) {
    setText(event.target.value);
  }

  function handleAddTask() {
    setTask((prevTask) => [...prevTask, text]);
    setText('');
  }

  return (
    <div className="container">
      <div className="heading">
        <h1>To-Do List</h1>
      </div>
      <div className="form">
        <input onChange={handleText} type="text" value={text} />
        <button onClick={handleAddTask}>
          <span>Adicionar</span>
        </button>
      </div>
      <div>
        <ul>
          {task.map((item, index) => (
            <TodoItem key={index} text={item} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
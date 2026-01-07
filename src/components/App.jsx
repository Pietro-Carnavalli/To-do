import { useState } from "react";

function App() {

  const [text, setText] = useState('')

  const [task, setTask] = useState([])

  function handleText(event) {
    setText(event.target.value)
  }

  function handleAddTask() {
    setTask((prevTask) => {

      return [...prevTask, text]
    })

    setText('')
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
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

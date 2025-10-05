import { useState } from "react";
import "./todo.css";

function ToDo() {
  const [tasks, setTasks] = useState(["eat", "sleep", "code", "repeat"]);
  const [newTask, setNewTask] = useState("");

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }
  function addElement() {
    if (newTask.trim() !== "") {
      setTasks((t) => [...t, newTask]);
      setNewTask("");
    }
  }

  function deleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }

  function MoveTaskUp(index) {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index - 1]] = [
        updatedTasks[index - 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  }
  function MoveTaskDown(index) {
    if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index + 1]] = [
        updatedTasks[index + 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  }

  return (
    <>
      <div className="to-do-list">
        <h1>My TODO List</h1>
        <input
          type="text"
          placeholder="Enter Your Task"
          value={newTask}
          onChange={handleInputChange}
        />
        <button className="add-button" onClick={addElement}>
          ADD
        </button>
      </div>

      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            <span className="text">{task}</span>
            <button className="delete-btn" onClick={() => deleteTask(index)}>
              Delete
            </button>
            <button className="moveUp-btn" onClick={() => MoveTaskUp(index)}>
              Move Up
            </button>
            <button
              className="moveDown-btn"
              onClick={() => MoveTaskDown(index)}
            >
              Move Down
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}

export default ToDo;

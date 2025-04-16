import './TodoList.css';
import React, { useState, useEffect } from 'react';

function TodoList() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    console.log(tasks);
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === '') return;

    setTasks([...tasks, task]);
    setTask('');
  };

  const deleteTask = (indexToDelete) => {
    const newTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(newTasks);
  };

  return (
    <div className="todo-container">
      <h2 className="todo-title">To Do List</h2>
      <div className="todo-input">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter the task"
        />
        <button onClick={addTask} className="todo-button">
          Add
        </button>
      </div>
      <ul className="todo-list">
        {tasks.map((item, index) => (
          <li key={index} className="todo-item">
            {item}
            <button onClick={() => deleteTask(index)} className="delete">
              DELETE
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
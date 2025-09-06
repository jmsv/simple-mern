import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

import TasksList from './components/TaskList';

// Main App component
const App = () => {
  // State: all tasks fetched from backend
  const [tasks, setTasks] = useState([]);

  // State: new task input value
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // Function to fetch all tasks from backend
  // useCallback used so reference of function doesn't change unnecessarily
  const getTasks = useCallback(() => {
    fetch('/api/tasks')
      .then(res => res.json())
      .then(setTasks); // update tasks state
  });

  // Fetch tasks when component first mounts
  useEffect(() => {
    getTasks();
  }, []); // [] means only run once on mount

  // Add a new task
  const clickAddTask = event => {
    event.preventDefault(); // prevent form reload

    fetch('/api/tasks/add', {
      method: 'post',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTaskTitle }), // send new title
    }).then(() => {
      setNewTaskTitle(''); // clear input
      getTasks();          // refresh task list
    });
  };

  return (
    <div className="App">
      <h1>My Tasks</h1>

      {/* Task list component */}
      <TasksList tasks={tasks} updateTasks={getTasks} />

      {/* Form to add new task */}
      <form onSubmit={clickAddTask}>
        <input
          type="text"
          size="30"
          placeholder="New Task"
          value={newTaskTitle}
          onChange={event => setNewTaskTitle(event.target.value)} // update state
        />
        <input className="btn-primary" type="submit" value="Add" />
      </form>
    </div>
  );
};

export default App;

import React from 'react';

// TaskList component
// Props:
// - tasks: Array of task objects (fetched from backend)
// - updateTasks: Function to refresh tasks after add/delete/update
const TaskList = ({ tasks, updateTasks }) => {

  // Function to delete a task
  const clickDeleteTask = (event, task) => {
    event.preventDefault(); // Prevent default link/submit behavior

    // Call backend API to delete task by ID
    fetch(`/api/tasks/delete/${task._id}`, {
      method: 'delete',
    })
      .then(res => res.json())   // Parse response
      .then(() => updateTasks()); // Refresh task list after deletion
  };

  // Function to toggle task "done" status
  const toggleDone = task => {
    // Call backend API to update "done" field (true/false)
    fetch(`/api/tasks/update/${task._id}`, {
      method: 'post',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !task.done }), // Toggle current state
    }).then(() => updateTasks()); // Refresh tasks after update
  };

  return (
    <ul className="tasks">
      {/* Loop through tasks and render each one */}
      {tasks.map(task => (
        <li key={task._id}>
          <label className={task.done ? 'done' : ''}>
            {/* Checkbox to mark task as done/undone */}
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleDone(task)}
            />{' '}
            {task.title}

            {/* Delete button (SVG icon) */}
            <svg
              onClick={event => clickDeleteTask(event, task)}
              className="delete-button"
              width="16"
              height="16"
              viewBox="0 0 12 16"
            >
              <path d="M7.48 8l3.75 3.75-1.48 1.48L6 9.48l-3.75 3.75-1.48-1.48L4.52 8 .77 4.25l1.48-1.48L6 6.52l3.75-3.75 1.48 1.48L7.48 8z"></path>
            </svg>
          </label>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;

// Import Express framework
const express = require('express');

// Import Task model (MongoDB schema for tasks)
const Task = require('../models/task');

// Create a new Express Router instance
// This allows us to define API routes separately from the main app
const router = express.Router();

/**
 * GET /api/tasks/
 * Fetch all tasks from MongoDB
 */
router.get('/', (req, res) => {
  Task.find({})
    .then(tasks => res.json(tasks)) // Send all tasks as JSON
    .catch(err => res.status(500).json({ error: err })); // Handle errors
});

/**
 * POST /api/tasks/add
 * Add a new task
 * Example request body: { "title": "My first task" }
 */
router.post('/add', (req, res) => {
  const { title } = req.body; // Get title from request body
  const newTask = new Task({ title }); // Create new Task document

  newTask.save()
    .then(task => res.json(task)) // Return the saved task
    .catch(err => res.status(500).json({ error: err })); // Handle errors
});

/**
 * DELETE /api/tasks/delete/:id
 * Delete a task by its ID
 * Example: DELETE /api/tasks/delete/64f2c1234abcd...
 */
router.delete('/delete/:id', (req, res) => {
  const id = req.params.id; // Extract task ID from URL

  Task.findByIdAndDelete(id)
    .then(task => res.json(task)) // Return deleted task info
    .catch(err => res.status(500).json({ error: err })); // Handle errors
});

/**
 * POST /api/tasks/update/:id
 * Update a task's "done" status
 * Example request body: { "done": true }
 */
router.post('/update/:id', (req, res) => {
  const { done } = req.body; // Extract "done" value from request body
  Task.findByIdAndUpdate(req.params.id, { done })
    .then(task => res.json(task)) // Return updated task info
    .catch(err => res.status(500).json({ error: err })); // Handle errors
});

// Export the router so it can be used in index.js
module.exports = router;

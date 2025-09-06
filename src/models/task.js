// Import mongoose connection instance
// We are importing from "../db" where mongoose.connect() is defined
const mongoose = require('../db');

// Define Task schema
// - title: String, required (every task must have a title)
// - done: Boolean, default value = false (by default, task is not completed)
const task = new mongoose.Schema({
  title: { type: String, required: true },
  done: { type: Boolean, default: false }
});

// Create Task model based on the schema
// This will create a "tasks" collection in MongoDB (pluralized automatically)
const Task = mongoose.model('Task', task);

// Export Task model so it can be used in routes (CRUD operations)
module.exports = Task;

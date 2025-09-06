// Import required modules
const express = require('express');      // Express framework for building web server
const path = require('path');            // Node.js module to handle file/directory paths
const bodyParser = require('body-parser'); // Middleware to parse incoming JSON request bodies

// Initialize Express application
const app = express();

// Import routes for tasks (CRUD operations are inside this file)
const routeTasks = require('./src/routes/tasks');

// Serve static files from React build folder
// e.g. after running `npm run build` in client, it serves /client/build
app.use(express.static(path.join(__dirname, 'client/build')));

// Middleware to parse JSON bodies in incoming requests
// Example: { "title": "My Task" } will be available in req.body
app.use(bodyParser.json());

// Mount task routes at /api/tasks
// Example: GET /api/tasks → will go to tasks route
// ⚠️ NOTE: The `(req, res) => res.sendStatus(401)` looks wrong
// because it will always return "Unauthorized". Normally, you only need: app.use('/api/tasks', routeTasks);
app.use('/api/tasks', routeTasks, (req, res) => res.sendStatus(401));

// Fallback route: If no API/route matches, serve React index.html
// This is needed for React Router in production (client-side routing)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname + '/client/build/index.html'));
});

// Define port (use environment variable or default to 5000)
const port = process.env.PORT || 5000;

// Start the server and listen on defined port
app.listen(port);

// Log a message to confirm server is running
console.log(`listening on ${port}`);

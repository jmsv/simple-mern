// Import React library to use JSX and component features
import React from 'react';

// Import ReactDOM for rendering React components into the actual DOM
import ReactDOM from 'react-dom';

// Import global styles (index.css file applies to the whole app)
import './index.css';

// Import the main App component (our root component)
import App from './App';

// Render the App component into the HTML element with id="root"
// This connects React with our HTML page (public/index.html)
ReactDOM.render(
  <App />,                          // Main React component (like container for whole UI)
  document.getElementById('root')   // Target DOM node (from public/index.html)
);

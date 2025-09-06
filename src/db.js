// Import mongoose library
// Mongoose is used to connect Node.js to MongoDB
// It provides schemas & models for structured data handling
const mongoose = require('mongoose');

// Connect to MongoDB database
// - 'mongodb://localhost/simple-mern'
//    → mongodb:// → protocol
//    → localhost → database server running on local machine
//    → simple-mern → database name (created automatically if not exists)
mongoose.connect('mongodb://localhost/simple-mern', {
  useNewUrlParser: true,    // Recommended option to avoid deprecation warnings
  useUnifiedTopology: true, // Better server discovery & monitoring
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Export mongoose instance so that the same connection can be used in other files
module.exports = mongoose;

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userRoutes = require('./routes/auth'); // Correct route import

const app = express();

// Middleware
app.use(express.json());
app.use(cors());  // Enable CORS for cross-origin requests

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/silent_gestures")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));


// API routes
app.use('/api/auth', userRoutes); // Use the correct route

// Start server
const PORT = 5002;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


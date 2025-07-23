const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userRoutes = require('./routes/auth'); // Correct route import

const app = express();

// Middleware
app.use(express.json());
app.use(cors());  // Enable CORS for cross-origin requests

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/silent_gestures', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// API routes
app.use('/api/auth', userRoutes); // Use the correct route

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

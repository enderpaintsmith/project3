import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/connection.js';

// Load environment variables
dotenv.config();


// Initialize Express
const app = express();
const PORT = process.env.PORT || 3002;

// Middleware to parse JSON request bodies
app.use(express.json());

//connect to MongoDB
await connectDB();

// Test Route
app.get('/', (req, res) => {
    res.json({
        message: 'TaskMaster API is running'
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
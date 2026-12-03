import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/connection.js';
import userRoutes from './routes/api/userRoutes.js';

// Load environment variables
dotenv.config();


// Initialize Express
const app = express();

// || provides a fallback if PORT is not defined
const PORT = process.env.PORT || 3002;

// express.json() parses incoming JSON request bodies
// app.use() registers middleware
app.use(express.json());

// Mount the user router at the /api/users path
app.use('/api/users', userRoutes);

//connect to MongoDB
// we use top-level await here to tell MongoDB to wait
// until the server starts
await connectDB();

// Basic test route to confirm API is working
app.get('/', (req, res) => {
    res.json({
        message: 'TaskMaster API is running'
    });
});

// Start listening for incoming HTTP requests
app.listen(PORT, () => {

    // Template literals allow variables inside strings
    console.log(`Server running at http://localhost:${PORT}`);
});
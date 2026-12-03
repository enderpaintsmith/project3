import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/connection.js';
import userRoutes from './routes/api/userRoutes.js';
import projectRoutes from './routes/api/projectRoutes.js';
import taskRoutes from './routes/api/taskRoutes.js';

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

// Mount the task router at the /api path since it handles
// both project and task paths
app.use('/api', taskRoutes);

// Mount the project router at the /api/projects path
app.use('/api/projects', projectRoutes);

// Connect to MongoDB
// We use top-level await here to wait for MongoDB
// to connect before the server starts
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
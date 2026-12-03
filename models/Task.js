import mongoose from 'mongoose';

// Define the available task statuses
const taskStatuses = ['To Do', 'In Progress', 'Done'];

// Define task fields
const taskFields = {
    title: {
        type: String,
        required: true,
        trime: true
    },
    description: {
        type: String,
        trim: true,
        default: ''
    },
    status: {
        type: String,
        enum: taskStatuses,
        default: 'To Do'
    },
    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true
    }
};

// Define the schema options
// timestamps: true tells mongoose both createdAt updatedAt
const schemaOptions = {
    timestamps: true
};

// Create the schema
const taskSchema = new mongoose.Schema(taskFields, schemaOptions);

// Create the model
const Task = mongoose.model('Task', taskSchema);

export default Task;
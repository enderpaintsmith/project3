import mongoose from 'mongoose';

// Define the project fields
const projectFields = {
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        trim: true,
        default: ''
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
};

// Define the schema options
const schemaOptions = {
    timestamps: true
};

// Create the schema
const projectSchema = new mongoose.Schema(projectFields, schemaOptions);

const Project = mongoose.model('Project', projectSchema);

export default Project;
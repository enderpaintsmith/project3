import mongoose from 'mongoose';
import Project from '../models/Project.js';
import Task from '../models/Task.js';

// Verify that the authenticated user owns the project
export async function requireProjectOwner(req, res, next) {

    try {

        // Use || operator support both project and nested task routes
        const projectId = req.params.id || req.params.projectId;

        // Check whether the ID is a valid MongoDB ObjectId
        const validId = mongoose.isValidObjectId(projectId);

        if (!validId) {
            return res.status(400).json({
                error: 'Invalid project ID'
            });
        }

        // findById() searches for a document using its _id
        const project = await Project.findById(projectId);

        if (!project) {
            return res.status(404).json({
                error: 'Project not found'
            });
        }

        // Convert the project's owner ObjectId into a string
        const ownerId = project.user.toString();

        // req.user.id comes from our verified JWT
        const authenticatedUserId = req.user.id;

        // Compare the project owner with the authenticated user
        const isOwner = ownerId === authenticatedUserId;

        // 403 means authenticated but not authorized
        if (!isOwner) {
            return res.status(403).json({
                error: 'Access denied'
            });
        }

        // Attach the project to the request for later use
        req.project = project;

        // Continue to the next route handler
        next();

    } catch (error) {

        // Log error for debugging
        console.error(error);

        return res.status(500).json({
            error: 'Project authorization failed'
        });
    }
}


// NEW: Verify that the authenticated user owns the task
export async function requireTaskOwner(req, res, next) {

    try {

        // REVIEW: Retrieve and validate the URL parameter
        const taskId = req.params.taskId;

        const validId = mongoose.isValidObjectId(taskId);

        if (!validId) {
            return res.status(400).json({
                error: 'Invalid task ID'
            });
        }

        // Retrieve the task from MongoDB
        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({
                error: 'Task not found'
            });
        }

        // IMPORTANT: Retrieve the task's parent project
        const projectId = task.project;

        const project = await Project.findById(projectId);

        if (!project) {
            return res.status(404).json({
                error: 'Project not found'
            });
        }

        // REVIEW: Compare ownership
        const ownerId = project.user.toString();

        const authenticatedUserId = req.user.id;

        const isOwner = ownerId === authenticatedUserId;

        if (!isOwner) {
            return res.status(403).json({
                error: 'Access denied'
            });
        }

        // Attach the task and project to the request
        req.task = task;
        req.project = project;

        // Continue to the next route handler
        next();

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            error: 'Task authorization failed'
        });
    }
}
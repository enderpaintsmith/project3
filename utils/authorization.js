import mongoose from 'mongoose';
import Project from '../models/Project.js';

// Verify that the athenticated user owns the project
export async function requireProjectOwner(req, res, next) {

    try {

        // req.params contains dynamic values from the URL
        const projectId = req.params.id;

        // Check whether the ID is a valid MongoDB ObjecId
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

        // 403 means authenticatd but not authorized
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

        //Log error for debugging
        console.error(error);

        return res.status(500).json({
            error: 'Project authorization failed'
        });
    }
}
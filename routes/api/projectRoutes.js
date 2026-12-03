import express from 'express';
import Project from '../../models/Project.js';
import Task from '../../models/Task.js';
import { authMiddleware } from '../../utils/auth.js';
import { requireProjectOwner } from '../../utils/authorization.js';

const router = express.Router();

// Protect every route in this router
router.use(authMiddleware);


// CREATE A PROJECT
// Validation and document creation

router.post('/', async (req, res) => {

    try {

        const { name, description } = req.body || {};

        const validName = typeof name === 'string' &&

            name.trim().length > 0;
        if (!validName) {
            return res.status(400).json({
                error: 'Project name is required'
            });
        }

        // Allow description to be optional
        const validDescription = description === undefined ||
            typeof description === 'string';

        if (!validDescription) {
            return res.status(400).json({
                error: 'Description must be text'
            });
        }

        // Get the owner from the verified JWT,
        // not from the submitted request body.
        // This prevents users from assigning projects to other
        // users and helps prevent horizontal privilege escalation.
        const projectData = {
            name: name,
            description: description,
            user: req.user.id
        };

        const project = await Project.create(projectData);

        return res.status(201).json(project);

    } catch (error) {

        return res.status(500).json({
            error: 'Failed to create project'
        });
    }
});


// GET ALL PROJECTS
// Database queries

router.get('/', async (req, res) => {

    try {

        // Only retrieve the authenticated user's projects
        const searchCriteria = {
            user: req.user.id
        };

        // find() returns an array of matching documents
        const projects = await Project.find(searchCriteria);

        return res.status(200).json(projects);

    } catch (error) {

        return res.status(500).json({
            error: 'Failed to retrieve projects'
        });
    }
});


// GET ONE PROJECT
// Route-specific ownership middleware

router.get('/:id', requireProjectOwner, (req, res) => {

    // The ownership middleware already retrieved the project
    const project = req.project;

    return res.status(200).json(project);
});


// UPDATE A PROJECT
// Input validation and document updates

router.put('/:id', requireProjectOwner, async (req, res) => {

    try {

        const { name, description } = req.body || {};

        const project = req.project;

        // Only update the name if one was submitted
        if (name !== undefined) {

            const validName = typeof name === 'string' &&
                name.trim().length > 0;

            if (!validName) {
                return res.status(400).json({
                    error: 'Valid project name is required'
                });
            }

            project.name = name;
        }

        // Only update the description if one was submitted
        if (description !== undefined) {

            const validDescription = typeof description === 'string';

            if (!validDescription) {
                return res.status(400).json({
                    error: 'Description must be a string'
                });
            }

            project.description = description;
        }

        // save() persists changes to an existing document
        const updatedProject = await project.save();

        return res.status(200).json(updatedProject);

    } catch (error) {

        return res.status(500).json({
            error: 'Failed to update project'
        });
    }
});


// DELETE A PROJECT

router.delete('/:id', requireProjectOwner, async (req, res) => {

    try {

        const project = req.project;

        // Find all tasks associated with this project
        const searchCriteria = {
            project: project._id
        };

        // deleteMany() removes all matching documents (tasks)
        await Task.deleteMany(searchCriteria);

        // deleteOne() removes the current project document
        await project.deleteOne();

        return res.status(200).json({
            message: 'Project deleted successfully'
        });

    } catch (error) {

        return res.status(500).json({
            error: 'Failed to delete project'
        });
    }
});

export default router;
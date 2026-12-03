import express from 'express';
import Task from '../../models/Task.js';
import { authMiddleware } from '../../utils/auth.js';
import { requireProjectOwner, requireTaskOwner } from '../../utils/authorization.js';

const router = express.Router();

// Define the permitted task statuses
const taskStatuses = ['To Do', 'In Progress', 'Done'];


// CREATE A TASK
// Verify authentication and parent project ownership
// Incorporate authMiddleware function to access tasks owned by projects
router.post('/projects/:projectId/tasks', authMiddleware, requireProjectOwner, async (req, res) => {

    try {

        const { title, description, status } = req.body || {};

        // Input validation
        const validTitle = typeof title === 'string' &&
            title.trim().length > 0;

        if (!validTitle) {
            return res.status(400).json({
                error: 'Task title is required'
            });
        }

        const validDescription = description === undefined ||
            typeof description === 'string';

        if (!validDescription) {
            return res.status(400).json({
                error: 'Description must be a string'
            });
        }

        // includes() checks whether a value exists in an array
        const validStatus = status === undefined ||
            taskStatuses.includes(status);

        if (!validStatus) {
            return res.status(400).json({
                error: 'Invalid task status'
            });
        }

        // Use the verified parent project's ID
        const taskData = {
            title: title,
            description: description,
            status: status,
            project: req.project._id
        };

        const task = await Task.create(taskData);

        return res.status(201).json(task);

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            error: 'Failed to create task'
        });
    }
});


// GET ALL TASKS FOR A PROJECT
// Database filtering

router.get('/projects/:projectId/tasks', authMiddleware, requireProjectOwner, async (req, res) => {

    try {

        // Only retrieve tasks belonging to the verified project
        const searchCriteria = {
            project: req.project._id
        };

        const tasks = await Task.find(searchCriteria);

        return res.status(200).json(tasks);

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            error: 'Failed to retrieve tasks'
        });
    }
});


// UPDATE A TASK
// Input validation and document updates

router.put('/tasks/:taskId', authMiddleware, requireTaskOwner, async (req, res) => {

    try {

        const { title, description, status } = req.body || {};

        // Retrieve the task from our ownership middleware
        const task = req.task;

        // Only update the title if one was submitted
        if (title !== undefined) {

            const validTitle = typeof title === 'string' &&
                title.trim().length > 0;

            if (!validTitle) {
                return res.status(400).json({
                    error: 'Valid task title is required'
                });
            }

            task.title = title;
        }

        // Only update the description if one was submitted
        if (description !== undefined) {

            const validDescription = typeof description === 'string';

            if (!validDescription) {
                return res.status(400).json({
                    error: 'Description must be a string'
                });
            }

            task.description = description;
        }

        // Only update the status if one was submitted
        if (status !== undefined) {

            const validStatus = taskStatuses.includes(status);

            if (!validStatus) {
                return res.status(400).json({
                    error: 'Invalid task status'
                });
            }

            task.status = status;
        }

        // Persist changes to MongoDB
        const updatedTask = await task.save();

        return res.status(200).json(updatedTask);

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            error: 'Failed to update task'
        });
    }
});


// DELETE A TASK

router.delete('/tasks/:taskId', authMiddleware, requireTaskOwner, async (req, res) => {

    try {

        const task = req.task;

        await task.deleteOne();

        return res.status(200).json({
            message: 'Task deleted successfully'
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            error: 'Failed to delete task'
        });
    }
});

export default router;
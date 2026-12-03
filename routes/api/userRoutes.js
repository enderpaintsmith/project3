import express from 'express';
import bcrypt from 'bcrypt';

// ../../ moves up two directories to project root
import User from '../../models/User.js';

// Curly brackets import a specific named export
import { signToken } from '../../utils/auth.js';

//Router () creates a modular Express router
const router = express.Router();

//Register a new User

router.post('/register', async (req, res) => {

    try {

        //Destructuring extracts properties from an object
        // || {} provides a fallback if req.body is missing
        const { username, email, password } = req.body || {};

        //typeof checks the data type of a value
        // && requires both conditions to be true
        // trim() removes surrounding whitespace
        const validUsername = typeof username === 'string' &&
            username.trim().length > 0;

        const validEmail = typeof email === 'string' &&
            email.trim().length > 0;

        //bcrypt only processes the first 72 bytes of a password
        // byteLength() measures bytes instead of characters
        const validPassword = typeof password === 'string' &&
            password.length >= 8 &&
            Buffer.byteLength(password, 'utf8') <= 72;

        // Reject the request if any validation condition fails
        if (!validUsername || !validEmail || !validPassword) {

            return res.status(400).json({
                error: 'Valid username, email and password are required'
            });
        }

        // Normalize the email to prevent inconsistent formatting
        // We call multipe methods consecutively (method chaining)
        const normalizedEmail = email.trim().toLowerCase();

        // Define the database serch criteria
        const searchCriteria = {
            email: normalizedEmail
        };

        // findOne() returns one matching document or null
        const existingUser = await User.findOne(searchCriteria);

        // Reject registration if the email already exists
        if (existingUser) {

            return res.status(409).json({
                error: 'Email already registered'
            });
        }

        // Prepare the info for the new user
        const userData = {
            username: username,
            email: normalizedEmail,
            password: password
        };

        // create() creates and saves the document to MongoDB
        // The pre-save hook automatically hashes the password
        const user = await User.create(userData);

        // Select the information we want to return
        // Never return the password or password hash
        const userInfo = {
            id: user._id,
            username: user.username,
            email: user.email
        };

        // Prepare the registration response
        const responseData = {
            message: 'User registered successfully',
            user: userInfo
        };

        // 201 indicates that a resource was successfully created
        return res.status(201).json(responseData);

    } catch (error) {

        //MongoDB error code 11000 indicates a duplicate key
        // This provides additional duplicate email protection
        if (error.code === 11000) {

            return res.status(409).json({
                error: 'Email already registered'
            });
        }
        // 500 indicates an internal server error
        return res.status(500).json({
            error: 'Registration failed'
        });
    }
});

// LOG IN EXISTING USER

router.post('/login', async (req, res) => {

    try {
        // Extract the email and password from the request boy
        const { email, password } = req.body || {};

        // Validate the submitted credentials
        const validEmail = typeof email === 'string' &&
            email.trim().length > 0;

        const validPassword = typeof password === 'string' &&
            password.length > 0 &&
            Buffer.byteLength(password, 'utf8') <= 72;

        if (!validEmail || !validPassword) {

            return res.status(400).json({
                error: 'Email and password are required'
            });
        }

        //Normalize the submitted email
        const normalizedEmail = email.trim().toLowerCase();

        // Define the database search criteria
        const searchCriteria = {
            email: normalizedEmail
        };

        // Find the user by email address
        const user = await User.findOne(searchCriteria);

        // Reject the request if the user doesn't exist
        if (!user) {

            return res.status(401).json({
                error: 'Invalid email or password'
            });
        }

        // compare() checks the sumbitted password against
        // the stored bcrypt hash and returns true or false
        const passwordMatches = await bcrypt.compare(
            password,
            user.password
        );

        // Reject the request if the passwords don't match
        if (!passwordMatches) {

            return res.status(401).json({
                error: 'Invalid email or password'
            });
        }

        // Generate a JWT using our reusable authentication helper
        const token = signToken(user);

                // Prepare the successful login response
        const responseData = {
            message: 'Login successful',
            token: token
        };

        // 200 indicates a successful request
        return res.status(200).json(responseData);

    } catch (error) {

        // Handle unexpected errors during login
        return res.status(500).json({
            error: 'Login failed'
        });
    }
});

export default router;
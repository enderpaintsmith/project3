import jwt from 'jsonwebtoken';

// Generate a JWT for an authenticated user
export function signToken(user) {

    //The payload contains the user's ID for identification
    //JWT payloads are encoded, not encrypted
    // toString() converts the MongoDB ObjectId into a string
    const payload = {
        id: user._id.toString()
    };

    // Configure the token's expiration and signing algorithm
    // Use HS256 with shared secret to sign and verify tokens
    const options= {
        expiresIn: '1h',
        algorithm: 'HS256'
    };
    
    // Retrieve the secret from our environment variables
    const secret = process.env.JWT_SECRET;
    const token = jwt.sign(payload, secret, options);

    return token;
}

// Middleware to protect private routes
export function authMiddleware(req, res, next) {

    // Retrieve the Authorization header from the request
    const authHeader = req.headers.authorization;

    // Check that the Authorization header exists
    // The ! operator reverses a truthy or falsy value
    if (!authHeader) {
        return res.status(401).json({
            error: 'Authentication required'
        });
    }

    // startsWith() checks the beginning of a string
    const validHeader = authHeader.startsWith('Bearer ');

    if (!validHeader) {
        return res.status(401).json({
            error: 'Authentication required'
        });
    }

    // split(' ') separates the header at each space
    // Index [1] retrieves the token after the word Bearer [0]
    const token = authHeader.split(' ')[1];

    const secret = process.env.JWT_SECRET;

    // Only accept tokens signed using HS256
    const options = {
        algorithms: ['HS256']
    };
    
    try {

        // Verify() checks the token's signature and expiration
        const decoded = jwt.verify(token, secret, options);

        // Attach the decoded payload to the request
        // Other middleware and routes can now access req.user
        req.user = decoded;
    } catch (error) {

        // If verification fails, reject the request
        return res.status(401).json({
            error: 'Invalid or expired token'
        });
    }

    // next() passes control to the next middleware or route
    next();
}
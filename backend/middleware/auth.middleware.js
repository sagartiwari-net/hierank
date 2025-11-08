import jwt from 'jsonwebtoken';
import User from '../models/User.model.js';

// 1. User को प्रोटेक्ट करने के लिए Middleware (JWT Token Validation)
export const protect = async (req, res, next) => {
    let token;

    // Check if Authorization header exists and starts with 'Bearer'
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Get token from header (removes 'Bearer ')
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Attach user data (without password) to the request object
            req.user = await User.findById(decoded.id).select('-password');
            
            // Go to the next middleware or controller function
            next();
        } catch (error) {
            console.error(error);
            return res.status(401).json({ message: 'Not authorized, token failed.' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token.' });
    }
};

// 2. Role-Based Access Middleware (RBAC)
// Allowed Roles: एक array लेता है (e.g., ['Admin (IT)', 'Master Admin'])
export const authorize = (allowedRoles) => (req, res, next) => {
    // protect middleware पहले ही req.user को सेट कर चुका होगा

    if (!req.user) {
        return res.status(500).json({ message: 'Role check failed: User not set in request.' });
    }

    // Check if the user's role is included in the allowedRoles array
    if (allowedRoles.includes(req.user.role)) {
        // User is authorized
        next();
    } else {
        // User is not authorized for this action
        return res.status(403).json({ message: `Forbidden. Access denied for role: ${req.user.role}.` });
    }
};
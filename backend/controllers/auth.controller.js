import User from '../models/User.model.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { createAuditLog } from '../services/audit.service.js';

// RBAC Roles को डिफाइन करें (सुरक्षित रूप से)
const ADMIN_ROLES = ['Admin (IT)', 'Master Admin'];

// 1. JWT टोकन जनरेट करने का फंक्शन
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: '7d', // Token 7 दिन में एक्सपायर होगा
    });
};

// 2. User Registration Logic (सिर्फ Admin/Master Admin द्वारा)
export const registerUser = async (req, res) => {
    // इस API को केवल Admin रोल्स द्वारा एक्सेस करने की अनुमति होनी चाहिए (बाद में Middleware में लागू होगा)
    // अभी के लिए हम सीधे User बनाने पर फोकस करते हैं

    const { portal_id, password, role, name, email, phone_number, academic_info } = req.body;

    if (!portal_id || !password || !role || !name || !email) {
        return res.status(400).json({ message: 'Please enter all required fields.' });
    }

    try {
        // 1. Check if user already exists
        const userExists = await User.findOne({ portal_id });
        if (userExists) {
            return res.status(400).json({ message: 'User with this Portal ID already exists.' });
        }

        // 2. Hash the password (10 rounds is standard)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Create the new User
        const user = await User.create({
            portal_id,
            password: hashedPassword, // Hashed password store करें
            role,
            name,
            email,
            phone_number,
            academic_info,
        });

        // 4. Respond with success
        res.status(201).json({
            message: `${role} account created successfully.`,
            user: {
                id: user._id,
                portal_id: user.portal_id,
                role: user.role,
                name: user.name,
                email: user.email
            },
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during registration.' });
    }
};


// 3. User Login Logic
export const loginUser = async (req, res) => {
    const { portal_id, password } = req.body;

    if (!portal_id || !password) {
        return res.status(400).json({ message: 'Please enter Portal ID and password.' });
    }

    try {
        // 1. Find user by portal_id
        const user = await User.findOne({ portal_id });

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        // 2. Check if password matches
        const isMatch = await bcrypt.compare(password, user.password);

        if (user && isMatch) {
            // 3. Generate JWT Token
            const token = generateToken(user._id, user.role);

            const userDataForAudit = {
            id: user._id,
            role: user.role,
            portal_id: user.portal_id 
        };
        await createAuditLog(userDataForAudit, 'LOGIN', 'User', { ip_address: req.ip }); // IP address भी ट्रैक कर सकते हैं

            // 4. Respond with User data and Token
            res.json({
                user: {
                    id: user._id,
                    portal_id: user.portal_id,
                    role: user.role,
                    name: user.name,
                    email: user.email,
                    is_active: user.is_active,
                },
                token,
            });
        } else {
            res.status(401).json({ message: 'Invalid credentials.' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during login.' });
    }
};
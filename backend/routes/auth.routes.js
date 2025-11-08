import express from 'express';
import { loginUser, registerUser } from '../controllers/auth.controller.js';
// Middleware import करें
import { protect, authorize } from '../middleware/auth.middleware.js'; 

const router = express.Router();

// POST /api/auth/login (सभी Users के लिए)
router.post('/login', loginUser);

// POST /api/auth/register (User Creation)
// A. protect: सुनिश्चित करता है कि यूजर लॉग इन है (उसके पास एक वैध टोकन है)
// B. authorize: सुनिश्चित करता है कि लॉग इन यूजर का रोल 'Admin (IT)' या 'Master Admin' है
router.post(
    '/register', 
    protect, 
    authorize(['Admin (IT)', 'Master Admin']), 
    registerUser
); 

export default router;
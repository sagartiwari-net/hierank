import express from 'express';
import { protect, authorize } from '../middleware/auth.middleware.js';
import { 
    createNotice,
    getNoticesForUser
} from '../controllers/notice.controller.js';

const router = express.Router();

// Allowed roles to send notices: Normal Teacher (their class), HOD/Main Teacher (Multi-class), Principal (College-Wide), Chairman, Master Admin
const SENDER_ROLES = ['Normal Teacher', 'HOD/Main Teacher', 'Principal', 'Chairman', 'Master Admin'];

// POST /api/notice
// नया नोटिस बनाने के लिए
router.post(
    '/', 
    protect, 
    authorize(SENDER_ROLES), 
    createNotice
);

// GET /api/notice/my
// यूजर को उसके लिए प्रासंगिक नोटिस देखने के लिए
router.get(
    '/my', 
    protect, 
    getNoticesForUser
);

export default router;
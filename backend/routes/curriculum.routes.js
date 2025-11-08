import express from 'express';
import { protect, authorize } from '../middleware/auth.middleware.js';
import { 
    createTopic,
    updateTopicStatus,
    getCurriculum
} from '../controllers/curriculum.controller.js';

const router = express.Router();

// Allowed roles to manage/create topics: Normal Teacher, HOD, Principal, Master Admin
const CURRICULUM_MANAGER_ROLES = ['Normal Teacher', 'HOD/Main Teacher', 'Principal', 'Master Admin'];

// POST /api/curriculum/topic
// नया टॉपिक बनाने के लिए (Teacher/HOD)
router.post(
    '/topic', 
    protect, 
    authorize(CURRICULUM_MANAGER_ROLES), 
    createTopic
);

// PUT /api/curriculum/topic/:id/status
// टॉपिक का स्टेटस अपडेट करने के लिए (Teacher/HOD)
router.put(
    '/topic/:id/status', 
    protect, 
    authorize(CURRICULUM_MANAGER_ROLES), 
    updateTopicStatus
);

// GET /api/curriculum/:course/:section
// Students/Teachers द्वारा करिकुलम देखने के लिए
router.get(
    '/:course/:section', 
    protect, 
    getCurriculum
);

export default router;
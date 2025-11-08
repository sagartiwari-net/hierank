import express from 'express';
import { protect, authorize } from '../middleware/auth.middleware.js';
import { 
    createAssignment,
    submitAssignment,
    gradeSubmission,
    getAssignmentsForStudent 
} from '../controllers/assignment.controller.js';

const router = express.Router();

const TEACHER_ROLES = ['Normal Teacher', 'HOD/Main Teacher', 'Principal', 'Master Admin'];
const STUDENT_ROLES = ['Student', 'CR', 'Master Admin'];

// POST /api/assignment/create (Teacher द्वारा)
router.post(
    '/create', 
    protect, 
    authorize(TEACHER_ROLES), 
    createAssignment
);

// POST /api/assignment/submit (Student द्वारा)
router.post(
    '/submit', 
    protect, 
    authorize(STUDENT_ROLES), 
    submitAssignment
);

// PUT /api/assignment/grade/:submissionId (Teacher द्वारा मार्किंग)
router.put(
    '/grade/:submissionId', 
    protect, 
    authorize(TEACHER_ROLES), 
    gradeSubmission
);

// GET /api/assignment/list (Student द्वारा अपने असाइनमेंट्स देखने के लिए)
router.get(
    '/list', 
    protect, 
    getAssignmentsForStudent
);

export default router;
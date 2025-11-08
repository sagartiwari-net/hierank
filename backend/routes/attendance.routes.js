import express from 'express';
import { protect, authorize } from '../middleware/auth.middleware.js';
import { 
    markAttendance,
    getStudentAttendanceSummary 
} from '../controllers/attendance.controller.js';

const router = express.Router();

// Allowed roles for marking attendance: Normal Teacher, HOD, Principal, Master Admin
const TEACHER_ROLES = ['Normal Teacher', 'HOD/Main Teacher', 'Principal', 'Master Admin'];

// POST /api/attendance/mark
// Teacher द्वारा उपस्थिति दर्ज करने के लिए
router.post(
    '/mark', 
    protect, 
    authorize(TEACHER_ROLES), 
    markAttendance
);

// GET /api/attendance/summary/:studentId (Student/CR/Teacher द्वारा देखने के लिए)
// अभी हम सिर्फ़ एक एंडपॉइंट बना रहे हैं। बाद में RBAC के आधार पर इसे सुरक्षित करेंगे।
router.get(
    '/summary/:studentId', 
    protect, 
    getStudentAttendanceSummary
);

export default router;
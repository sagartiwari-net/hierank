import express from 'express';
import { protect, authorize } from '../middleware/auth.middleware.js';
import { 
    createTimetableEntry,
    getTimetable,
    createTemporarySwap, // HOD/Main Teacher के लिए
} from '../controllers/timetable.controller.js';

const router = express.Router();

// HOD/Main Teacher के पास Full Timetable Management का एक्सेस है
const MANAGER_ROLES = ['HOD/Main Teacher', 'Principal', 'Chairman', 'Master Admin'];

// POST /api/timetable
// नया स्थायी एंट्री जोड़ने के लिए (HOD/Admin)
router.post(
    '/', 
    protect, 
    authorize(MANAGER_ROLES), 
    createTimetableEntry
);

// POST /api/timetable/swap
// अस्थायी स्वैप या बदलाव (HOD/Admin)
router.post(
    '/swap', 
    protect, 
    authorize(MANAGER_ROLES), 
    createTemporarySwap
);

// GET /api/timetable/:course/:section
// देखने के लिए (Student, CR, Teacher, HOD)
router.get(
    '/:course/:section', 
    protect, 
    getTimetable
);

export default router;
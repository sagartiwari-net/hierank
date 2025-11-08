import Notice from '../models/Notice.model.js';
import { createAuditLog } from '../services/audit.service.js';

export const createNotice = async (req, res) => {
    const user = req.user;
    const { title, content, target_role, target_course, target_section } = req.body;
    
    // Logic: Teacher can only send notices to their assigned course/section/role
    // Principal/Chairman can target 'All'. (RBAC Fine-tuning needed here)
    
    try {
        const newNotice = await Notice.create({
            title, content, target_role, target_course, target_section, sent_by: user._id
        });

        // AUDIT LOG
        await createAuditLog(
            { id: user._id, role: user.role, portal_id: user.portal_id }, 
            'NOTICE_SENT', 
            'Notice', 
            { title, target: `${target_course}/${target_section}` },
            newNotice._id
        );

        res.status(201).json({ message: 'Notice sent successfully.', notice: newNotice });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while creating notice.' });
    }
};

export const getNoticesForUser = async (req, res) => {
    const user = req.user; // Current user

    // Logic: 
    // 1. Notices targeted to 'All' or the user's specific role.
    // 2. Notices targeted to the user's specific course and section.
    
    try {
        const notices = await Notice.find({
            $or: [
                { target_role: 'All' },
                { target_role: user.role },
                { target_course: user.academic_info?.course, target_section: user.academic_info?.section },
            ]
        }).sort({ createdAt: -1 }); // Newest first

        res.status(200).json(notices);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while fetching notices.' });
    }
};
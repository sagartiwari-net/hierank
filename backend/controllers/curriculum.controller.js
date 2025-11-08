import Curriculum from '../models/Curriculum.model.js';
import { createAuditLog } from '../services/audit.service.js';

// **नया टॉपिक बनाना**
export const createTopic = async (req, res) => {
    const { subject, course, section, topic_name, order } = req.body;
    const user = req.user;

    if (!subject || !course || !section || !topic_name) {
        return res.status(400).json({ message: 'Missing required fields.' });
    }
    // Teacher access check: Ensure the teacher is assigned to this course/section (Future Scope)

    try {
        const newTopic = await Curriculum.create({
            subject, course, section, topic_name, order, updated_by: user._id
        });

        // AUDIT LOG
        await createAuditLog(
            { id: user._id, role: user.role, portal_id: user.portal_id }, 
            'CURRICULUM_ADD', 
            'Curriculum', 
            { topic_name, course, section },
            newTopic._id
        );

        res.status(201).json({ message: 'Topic created successfully.', topic: newTopic });
    } catch (error) {
        if (error.code === 11000) { // MongoDB duplicate key error
            return res.status(400).json({ message: 'Topic already exists for this subject/section.' });
        }
        console.error(error);
        res.status(500).json({ message: 'Server error while creating topic.' });
    }
};

// **टॉपिक का स्टेटस अपडेट करना**
export const updateTopicStatus = async (req, res) => {
    const topicId = req.params.id;
    const { status } = req.body;
    const user = req.user;

    if (!status || !['Pending', 'Current', 'Completed'].includes(status)) {
        return res.status(400).json({ message: 'Invalid status provided.' });
    }

    try {
        const topic = await Curriculum.findById(topicId);
        if (!topic) {
            return res.status(404).json({ message: 'Topic not found.' });
        }

        const oldStatus = topic.status;
        topic.status = status;
        topic.updated_by = user._id;
        await topic.save();

        // AUDIT LOG (with snapshot of old data)
        await createAuditLog(
            { id: user._id, role: user.role, portal_id: user.portal_id }, 
            'CURRICULUM_STATUS_UPDATE', 
            'Curriculum', 
            { old_status: oldStatus, new_status: status, topic_name: topic.topic_name },
            topic._id
        );

        res.status(200).json({ message: `Status updated to ${status}.`, topic });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while updating status.' });
    }
};

// **करिकुलम देखना**
export const getCurriculum = async (req, res) => {
    const { course, section } = req.params;
    
    // Note: RBAC will handle who can view which course/section's data 
    // (e.g., Student can only view their course/section)

    try {
        const curriculum = await Curriculum.find({ course, section })
            .populate('subject', 'name code') // Subject details लाएँ
            .sort('order'); // क्रम से सॉर्ट करें

        res.status(200).json(curriculum);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while fetching curriculum.' });
    }
};
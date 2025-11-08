import Assignment from '../models/Assignment.model.js';
import Submission from '../models/Submission.model.js';
import { createAuditLog } from '../services/audit.service.js';

// **नया असाइनमेंट बनाना (Teacher)**
export const createAssignment = async (req, res) => {
    const user = req.user;
    const { title, subject, course, section, due_date, max_marks, file_url } = req.body;
    
    // Validation and Creation Logic here... (Skipping detailed logic for brevity)
    
    try {
        const newAssignment = await Assignment.create({
            title, subject, course, section, due_date, max_marks, file_url, uploaded_by: user._id
        });

        // AUDIT LOG
        await createAuditLog(
            { id: user._id, role: user.role, portal_id: user.portal_id }, 
            'ASSIGNMENT_CREATE', 
            'Assignment', 
            { title, course, section },
            newAssignment._id
        );

        res.status(201).json({ message: 'Assignment created.', assignment: newAssignment });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while creating assignment.' });
    }
};

// **असाइनमेंट सबमिट करना (Student)**
export const submitAssignment = async (req, res) => {
    const user = req.user;
    const { assignmentId, file_url } = req.body;
    
    // Validation, Assignment existence check, and Submission Logic here...
    
    try {
        const newSubmission = await Submission.create({
            assignment: assignmentId, student: user._id, file_url
        });

        // AUDIT LOG
        await createAuditLog(
            { id: user._id, role: user.role, portal_id: user.portal_id }, 
            'ASSIGNMENT_SUBMIT', 
            'Submission', 
            { assignmentId: assignmentId, studentId: user._id },
            newSubmission._id
        );
        
        res.status(201).json({ message: 'Assignment submitted successfully.' });
    } catch (error) {
        if (error.code === 11000) return res.status(400).json({ message: 'You have already submitted this assignment.' });
        console.error(error);
        res.status(500).json({ message: 'Server error during submission.' });
    }
};

// **सबमिशन को ग्रेड करना (Teacher)**
export const gradeSubmission = async (req, res) => {
    const submissionId = req.params.submissionId;
    const { marks_obtained } = req.body;
    const user = req.user;
    
    // Validation, Submission check, and Grading Logic here...
    
    try {
        const submission = await Submission.findById(submissionId).populate('assignment');
        if (!submission) return res.status(404).json({ message: 'Submission not found.' });

        // Ensure marks_obtained <= max_marks of the assignment

        const oldMarks = submission.marks_obtained;
        submission.marks_obtained = marks_obtained;
        submission.graded_by = user._id;
        submission.graded_on = Date.now();
        await submission.save();

        // AUDIT LOG (with snapshot of old data)
        await createAuditLog(
            { id: user._id, role: user.role, portal_id: user.portal_id }, 
            'ASSIGNMENT_GRADE', 
            'Submission', 
            { assignmentTitle: submission.assignment.title, oldMarks, newMarks: marks_obtained },
            submission._id
        );

        res.status(200).json({ message: 'Submission graded successfully.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during grading.' });
    }
};

// **छात्र के लिए असाइनमेंट की सूची (Student/CR)**
export const getAssignmentsForStudent = async (req, res) => {
    // Logic to fetch assignments for the student's course/section, 
    // and check their submission status/marks
    return res.status(501).json({ message: 'Assignment list endpoint is under development.' });
};
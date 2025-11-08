import Attendance from '../models/Attendance.model.js';
import ClassSession from '../models/ClassSession.model.js';
import User from '../models/User.model.js';
import { createAuditLog } from '../services/audit.service.js';

// **क्रूशियल अटेंडेंस मार्किंग लॉजिक**
export const markAttendance = async (req, res) => {
    const { 
        sessionId,       // किस क्लास सेशन की उपस्थिति लगानी है
        studentId,       // किस छात्र को 'P' या 'A' मार्क करना है
        status           // 'P' (Present) या 'A' (Absent)
    } = req.body;

    const teacher = req.user; // protect middleware से आया

    if (!sessionId || !studentId || !status || !['P', 'A'].includes(status)) {
        return res.status(400).json({ message: 'Missing required attendance data or invalid status.' });
    }

    try {
        // 1. Session की जानकारी प्राप्त करें
        const session = await ClassSession.findById(sessionId);
        if (!session) {
            return res.status(404).json({ message: 'Class Session not found.' });
        }

        // 2. सुनिश्चित करें कि टीचर को इस क्लास को पढ़ाने की अनुमति है (Future scope, अभी के लिए skip)
        // [Logic for checking teacher's assigned_classes against session.course/section]

        // 3. छात्र को ढूंढें और सुनिश्चित करें कि वह सही कोर्स/सेक्शन में है
        const student = await User.findOne({ 
            _id: studentId, 
            role: { $in: ['Student', 'CR'] } 
        });
        if (!student || student.academic_info.course !== session.course || student.academic_info.section !== session.section) {
            return res.status(404).json({ message: 'Student not found in this course/section.' });
        }

        // 4. छात्र की स्थिति दर्ज करें या अपडेट करें
        const existingAttendance = await Attendance.findOne({ session: sessionId, student: studentId });

        if (existingAttendance) {
            // अगर पहले से एंट्री है, तो इसे अपडेट करें
            existingAttendance.status = status;
            existingAttendance.marked_by = teacher._id;
            await existingAttendance.save();
        } else {
            // नई एंट्री बनाएँ
            await Attendance.create({
                student: studentId,
                session: sessionId,
                status: status,
                marked_by: teacher._id,
            });
        }
        
        // 5. **क्रूशियल लॉजिक लागू करें (Automatic Absent Marking)**
        if (status === 'P') {
            console.log(`Applying crucial logic for session ${sessionId}...`);

            // उस क्लास सेशन में सभी Students को ढूंढें (जिन्हें अभी तक मार्क नहीं किया गया है)
            const allStudentsInClass = await User.find({
                'academic_info.course': session.course,
                'academic_info.section': session.section,
                role: 'Student'
            }).select('_id');
            
            // वे Students जिन्होंने इस सेशन के लिए Attendance Mark करवा लिया है
            const markedStudentsIds = await Attendance.find({ session: sessionId }).distinct('student');

            // उन छात्रों की IDs निकालें जिन्हें Absent (A) मार्क करना है
            const studentsToAutoMarkAbsent = allStudentsInClass
                .map(s => s._id)
                .filter(id => !markedStudentsIds.some(markedId => markedId.equals(id)));

            if (studentsToAutoMarkAbsent.length > 0) {
                // Bulk operation: बाकी सभी छात्रों को Absent (A) मार्क करें
                const bulkOps = studentsToAutoMarkAbsent.map(id => ({
                    updateOne: {
                        filter: { student: id, session: sessionId },
                        update: { 
                            $set: { 
                                status: 'A', 
                                marked_by: teacher._id 
                            } 
                        },
                        upsert: true // अगर एंट्री नहीं है तो बना देगा
                    }
                }));

                await Attendance.bulkWrite(bulkOps);
                console.log(`Auto-marked ${studentsToAutoMarkAbsent.length} students Absent.`);
            }
        }

        // 6. ***AUDIT LOG: ATTENDANCE MARKING TRACKING***
        await createAuditLog(
            { id: teacher._id, role: teacher.role, portal_id: teacher.portal_id }, 
            'ATTENDANCE_MARK', 
            'Attendance', 
            {
                sessionId,
                studentId,
                status,
                sessionDate: session.session_date,
                subject: session.subject // Subject ID
            }, 
            sessionId
        );

        res.status(200).json({ 
            message: `Attendance marked successfully. Status: ${status}. 
                      ${status === 'P' ? `Crucial Logic applied to mark others Absent.` : ''}` 
        });

    } catch (error) {
        console.error('Attendance Marking Error:', error);
        res.status(500).json({ message: 'Server error during attendance marking.' });
    }
};


// ---------------------------------------------------------------------------------
// Placeholder for Summary Logic (Calculation part)
// ---------------------------------------------------------------------------------

export const getStudentAttendanceSummary = async (req, res) => {
    // यह फ़ंक्शन सब्जेक्ट-वाइज़ और ओवरऑल अटेंडेंस परसेंटेज कैलकुलेट करेगा
    const studentId = req.params.studentId;
    const { startDate, endDate } = req.query; // Custom date range

    // RBAC Check: Ensure the user (req.user) is allowed to view this student's summary
    // Student: Only self
    // CR: Only their class/section
    // Teacher: Only their assigned classes
    
    // Logic:
    // 1. Fetch all ClassSessions for the student's Course/Section within the date range. (Total Classes Held)
    // 2. Fetch all Attendance records for the student against those sessions where status='P'. (Classes Present)
    // 3. Calculate percentage: (Classes Present / Total Classes Held) * 100
    // 4. Use MongoDB Aggregation for Subject-wise breakdown.

    return res.status(501).json({ message: 'Attendance Summary Calculation is under development (Phase 2).' });
};
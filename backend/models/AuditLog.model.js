import mongoose from 'mongoose';

const AuditLogSchema = new mongoose.Schema({
    // 1. किसने किया (Who)
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    user_role: { // User का रोल उस समय क्या था जब उसने यह क्रिया की
        type: String,
        required: true,
    },
    portal_id: { // User का HBCP ID
        type: String,
        required: true,
    },

    // 2. क्या हुआ (What - Action & Target)
    action: { // e.g., 'LOGIN', 'LOGOUT', 'ATTENDANCE_MARK', 'USER_CREATE', 'ASSIGNMENT_DELETE'
        type: String,
        required: true,
    },
    resource_type: { // किस डेटा पर काम किया गया (e.g., 'User', 'Attendance', 'Assignment')
        type: String,
        required: true,
    },
    resource_id: { // प्रभावित हुए resource की ID
        type: mongoose.Schema.Types.ObjectId,
        // यह जरूरी नहीं है, इसलिए ref नहीं डाल रहे
    },

    // 3. डेटा स्नैपशॉट (How - Data Modification Tracking)
    details: { // विस्तृत जानकारी और स्नैपशॉट
        type: Object, 
        required: false,
    },
    // उदाहरण: Attendance Marking के लिए details:
    // {
    //     teacher_id: "...",
    //     student_id: "...",
    //     subject: "Math",
    //     status: "Present/Absent",
    //     date: "YYYY-MM-DD"
    // }

    // 4. कब हुआ (When)
}, {
    timestamps: true // Creates 'createdAt' (action time) and 'updatedAt'
});

const AuditLog = mongoose.model('AuditLog', AuditLogSchema);

export default AuditLog;
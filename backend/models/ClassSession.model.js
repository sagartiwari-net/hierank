import mongoose from 'mongoose';

const classSessionSchema = new mongoose.Schema({
    subject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject',
        required: true,
    },
    course: {
        type: String, // e.g., 'MBA'
        required: true,
    },
    section: {
        type: String, // e.g., 'A'
        required: true,
    },
    session_date: {
        type: Date,
        required: true,
        // यह सुनिश्चित करने के लिए कि एक दिन में एक ही क्लास हो
        index: { unique: true, partialFilterExpression: { course: { $exists: true } } } 
    },
    taken_by: { // किस टीचर ने क्लास ली
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    is_conducted: { // यह सुनिश्चित करने के लिए कि क्लास आधिकारिक तौर पर हुई थी
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true
});

const ClassSession = mongoose.model('ClassSession', classSessionSchema);
export default ClassSession;
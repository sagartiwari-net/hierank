import mongoose from 'mongoose';

const noticeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    content: {
        type: String,
        required: true,
    },
    target_role: { // e.g., 'Student', 'Normal Teacher', 'All'
        type: String,
        enum: ['Student', 'CR', 'Normal Teacher', 'HOD/Main Teacher', 'All'],
        required: true,
    },
    target_course: { // If specific course is targeted
        type: String, 
    },
    target_section: { // If specific section is targeted
        type: String, 
    },
    sent_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    }
}, {
    timestamps: true
});

const Notice = mongoose.model('Notice', noticeSchema);
export default Notice;
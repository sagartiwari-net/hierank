import mongoose from 'mongoose';

const assignmentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
    },
    subject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject',
        required: true,
    },
    course: {
        type: String, 
        required: true,
    },
    section: {
        type: String, 
        required: true,
    },
    due_date: {
        type: Date,
        required: true,
    },
    max_marks: {
        type: Number,
        required: true,
        min: 1,
    },
    uploaded_by: { // Teacher who uploaded the assignment
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    file_url: { // Cloud Storage link for the assignment document (if any)
        type: String,
    }
}, {
    timestamps: true
});

const Assignment = mongoose.model('Assignment', assignmentSchema);
export default Assignment;
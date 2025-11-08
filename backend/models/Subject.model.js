import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    code: { // e.g., 'MBA-401'
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    // भविष्य में इसे Teachers/Courses से जोड़ा जा सकता है
}, {
    timestamps: true
});

const Subject = mongoose.model('Subject', subjectSchema);
export default Subject;
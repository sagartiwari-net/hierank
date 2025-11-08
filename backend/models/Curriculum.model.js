import mongoose from 'mongoose';

const curriculumSchema = new mongoose.Schema({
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
    topic_name: {
        type: String,
        required: true,
        trim: true,
    },
    status: {
        type: String,
        enum: ['Pending', 'Current', 'Completed'],
        default: 'Pending',
        required: true,
    },
    order: { // टॉपिक्स के क्रम को बनाए रखने के लिए
        type: Number,
        default: 0,
    },
    updated_by: { // किस टीचर ने स्टेटस अपडेट किया
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }
}, {
    timestamps: true
});

// सुनिश्चित करें कि एक कोर्स/सेक्शन/विषय के भीतर टॉपिक का नाम अद्वितीय हो
curriculumSchema.index({ subject: 1, course: 1, section: 1, topic_name: 1 }, { unique: true });

const Curriculum = mongoose.model('Curriculum', curriculumSchema);
export default Curriculum;
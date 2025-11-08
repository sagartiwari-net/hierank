import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema({
    assignment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Assignment',
        required: true,
    },
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    submission_date: {
        type: Date,
        default: Date.now,
    },
    file_url: { // Cloud Storage link for the submitted PDF
        type: String,
        required: true,
    },
    marks_obtained: {
        type: Number,
        min: 0,
        // इसे optional रखेंगे, क्योंकि शुरुआत में मार्किंग नहीं हुई होगी
    },
    graded_by: { // Teacher who graded the submission
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    graded_on: {
        type: Date,
    },
}, {
    timestamps: true
});

// सुनिश्चित करें कि एक छात्र एक असाइनमेंट को केवल एक बार सबमिट कर सकता है
submissionSchema.index({ assignment: 1, student: 1 }, { unique: true });

const Submission = mongoose.model('Submission', submissionSchema);
export default Submission;
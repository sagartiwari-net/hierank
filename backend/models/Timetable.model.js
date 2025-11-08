import mongoose from 'mongoose';

const timetableSchema = new mongoose.Schema({
    course: {
        type: String, 
        required: true,
    },
    section: {
        type: String, 
        required: true,
    },
    day_of_week: { // e.g., 'Monday', 'Tuesday'
        type: String,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        required: true,
    },
    start_time: { // e.g., '09:00'
        type: String, 
        required: true,
    },
    end_time: { // e.g., '10:00'
        type: String,
        required: true,
    },
    subject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject',
        required: true,
    },
    teacher: { // स्थायी रूप से सौंपा गया शिक्षक
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    room_number: {
        type: String,
        trim: true,
    }
}, {
    timestamps: true
});

// सुनिश्चित करें कि एक कोर्स/सेक्शन में एक ही दिन और समय पर दो क्लास न हों
timetableSchema.index({ course: 1, section: 1, day_of_week: 1, start_time: 1 }, { unique: true });

const Timetable = mongoose.model('Timetable', timetableSchema);
export default Timetable;
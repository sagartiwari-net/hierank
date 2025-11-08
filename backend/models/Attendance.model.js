import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    session: { // ClassSession मॉडल से लिंक
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ClassSession',
        required: true,
        unique: true, // सुनिश्चित करता है कि एक छात्र को एक सेशन में सिर्फ एक बार मार्क किया जाए
    },
    status: {
        type: String,
        enum: ['P', 'A'], // Present or Absent
        required: true,
    },
    marked_by: { // किस टीचर ने उपस्थिति दर्ज की
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
}, {
    timestamps: true
});

const Attendance = mongoose.model('Attendance', attendanceSchema);
export default Attendance;
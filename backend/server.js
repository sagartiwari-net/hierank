// server.js

// 1. पैकेजेस इंपोर्ट करें
import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import attendanceRoutes from './routes/attendance.routes.js';
import curriculumRoutes from './routes/curriculum.routes.js';
import assignmentRoutes from './routes/assignment.routes.js';
import timetableRoutes from './routes/timetable.routes.js';
import noticeRoutes from './routes/notice.routes.js';
import bootstrapMasterAdmin from './config/bootstrap.js';

// dotenv कॉन्फ़िगरेशन लोड करें
dotenv.config();

// 2. एक्सप्रेस ऐप इनिशियलाइज़ करें
const app = express();
const PORT = process.env.PORT || 5000;

// 3. मिडलवेयर (Middleware) सेट करें
// CORS: फ्रंटएंड को बैकएंड से कनेक्ट करने की अनुमति देता है
app.use(cors());
// JSON बॉडी पार्सिंग: आने वाले JSON रिक्वेस्ट को हैंडल करता है
app.use(express.json());

// 4. मुख्य रूट
app.get('/', (req, res) => {
    res.send('HBCP Backend Server is Running!');
});


app.use('/api/auth', authRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/curriculum', curriculumRoutes);
app.use('/api/assignment', assignmentRoutes);
app.use('/api/timetable', timetableRoutes);
app.use('/api/notice', noticeRoutes);

// 5. डेटाबेस कनेक्शन
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ MongoDB Connected Successfully.');
    } catch (error) {
        console.error(`❌ MongoDB Connection Error: ${error.message}`);
        // अगर डेटाबेस कनेक्ट नहीं होता है, तो सर्वर बंद कर दें
        process.exit(1); 
    }
};

// 6. सर्वर स्टार्ट करें
const startServer = async () => {
    await connectDB(); // 1. पहले DB कनेक्ट करें
    await bootstrapMasterAdmin(); // 2. फिर Master Admin को बूटस्ट्रैप करें
    app.listen(PORT, () => {
        console.log(`🚀 Server listening on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode.`);
    });
};

startServer();

// बाद में हम यहां Routes और Models को जोड़ेंगे
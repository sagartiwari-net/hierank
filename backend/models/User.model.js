import mongoose from 'mongoose';

// HBCP में 8 रोल्स को डिफाइन करें
const ROLES = [
    'Student',
    'CR',
    'Normal Teacher',
    'HOD/Main Teacher',
    'Principal',
    'Chairman',
    'Admin (IT)',
    'Master Admin',
];

const userSchema = new mongoose.Schema({
    portal_id: {
        type: String,
        required: true,
        unique: true, // सुनिश्चित करता है कि यह ID अद्वितीय है
        trim: true,
    },
    password: { // इसे बाद में bcrypt से हैश किया जाएगा
        type: String,
        required: true,
    },
    role: { // RBAC का मुख्य फील्ड
        type: String,
        required: true,
        enum: ROLES, // केवल 8 मान्य (valid) रोल्स की अनुमति
        default: 'Student',
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    phone_number: {
        type: String,
    },
    profile_picture_url: {
        type: String,
    },
    is_active: {
        type: Boolean,
        default: true,
    },
    // यह Academic Information केवल Students, CRs, Teachers, HODs के लिए प्रासंगिक है
    academic_info: {
        course: { type: String, trim: true }, // e.g., 'MBA'
        section: { type: String, trim: true }, // e.g., 'A'
        // Teachers/HODs को सौंपी गई classes
        assigned_classes: [{ 
            course: { type: String, trim: true }, 
            section: { type: String, trim: true } 
        }],
    },
}, {
    timestamps: true // createdAt and updatedAt fields automatic add honge
});

const User = mongoose.model('User', userSchema);

export default User;
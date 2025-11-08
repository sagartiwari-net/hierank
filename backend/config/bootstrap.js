import User from '../models/User.model.js';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();

// Default credentials for the initial Master Admin
// NOTE: production में इसे environment variables से लेना चाहिए
const DEFAULT_MASTER_ADMIN = {
    portal_id: 'HBCP-MA-001',
    name: 'Master Admin',
    email: 'masteradmin@hierank.edu',
    password: process.env.MASTER_ADMIN_PASSWORD || 'ChangeMe123', // .env से पढ़ें
    role: 'Master Admin',
};

// Function to create the initial Master Admin if none exists
const bootstrapMasterAdmin = async () => {
    try {
        const masterAdminExists = await User.findOne({ role: 'Master Admin' });

        if (!masterAdminExists) {
            console.log('⚠️ No Master Admin found. Creating initial Master Admin...');

            // Hash the default password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(DEFAULT_MASTER_ADMIN.password, salt);
            
            // Create the user
            await User.create({
                ...DEFAULT_MASTER_ADMIN,
                password: hashedPassword,
            });

            console.log(`🎉 Master Admin created successfully! 
            Portal ID: ${DEFAULT_MASTER_ADMIN.portal_id}, 
            Initial Password: ${DEFAULT_MASTER_ADMIN.password}`);
            console.log('!!! Please login immediately and change the password.');

        } else {
            // console.log('Master Admin already exists. Bootstrapping skipped.');
        }
    } catch (error) {
        console.error('❌ Error during Master Admin bootstrapping:', error.message);
    }
};

export default bootstrapMasterAdmin;
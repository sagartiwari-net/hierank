import AuditLog from '../models/AuditLog.model.js';

/**
 * Audit Log बनाता है
 * @param {Object} userData - req.user से मिला data (id, role, portal_id)
 * @param {string} action - की गई क्रिया (e.g., ATTENDANCE_MARK)
 * @param {string} resourceType - किस resource पर action हुआ (e.g., Attendance)
 * @param {Object} details - क्रिया से संबंधित विशिष्ट डेटा (e.g., deleted data snapshot)
 * @param {string} [resourceId] - यदि कोई विशिष्ट resource ID प्रभावित हुई है
 */
export const createAuditLog = async (userData, action, resourceType, details = {}, resourceId = null) => {
    try {
        await AuditLog.create({
            user_id: userData.id,
            user_role: userData.role,
            portal_id: userData.portal_id,
            action: action.toUpperCase(),
            resource_type: resourceType,
            resource_id: resourceId,
            details,
        });
    } catch (error) {
        // यदि लॉगिंग विफल हो जाए, तो मुख्य क्रिया को जारी रखें, 
        // लेकिन कंसोल में एरर दिखाएँ
        console.error('❌ FAILED TO CREATE AUDIT LOG:', error.message);
    }
};
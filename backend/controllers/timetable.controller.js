import Timetable from '../models/Timetable.model.js';
import { createAuditLog } from '../services/audit.service.js';

// **नया स्थायी टाइमटेबल एंट्री बनाना**
export const createTimetableEntry = async (req, res) => {
    const user = req.user;
    const { course, section, day_of_week, start_time, end_time, subject, teacher, room_number } = req.body;
    
    // ... validation logic (Skipped for brevity)

    try {
        const newEntry = await Timetable.create({
            course, section, day_of_week, start_time, end_time, subject, teacher, room_number
        });

        // AUDIT LOG
        await createAuditLog(
            { id: user._id, role: user.role, portal_id: user.portal_id }, 
            'TIMETABLE_ADD_PERMANENT', 
            'Timetable', 
            { course, section, day: day_of_week, time: start_time },
            newEntry._id
        );

        res.status(201).json({ message: 'Permanent timetable entry created.', entry: newEntry });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Conflict: An entry already exists for this slot.' });
        }
        console.error(error);
        res.status(500).json({ message: 'Server error while creating timetable.' });
    }
};

// **अस्थायी स्वैप/बदलाव बनाना (Complex Logic)**
export const createTemporarySwap = async (req, res) => {
    // Note: यह लॉजिक डेटाबेस में बदलाव को स्टोर करने के बजाय 
    // एक "ओवरराइड" Log बनाएगा जिसे 'getTimetable' फंक्शन पढ़ेगा।
    const user = req.user;
    const { 
        course, 
        section, 
        date, 
        original_slot_id, // स्थायी एंट्री ID जिसे बदला जा रहा है
        new_subject, 
        new_teacher, 
        new_room // नए डिटेल्स
    } = req.body;

    // ... validation logic (Skipped for brevity)
    
    // हम इस डेटा को Timetable collection में नहीं, बल्कि सीधे Audit Log में स्टोर कर सकते हैं 
    // (या एक अलग Overrides collection में) ताकि 'getTimetable' इसे पढ़ सके।
    
    try {
        // हम इसे Audit Log में 'OVERRIDE' के रूप में रिकॉर्ड कर रहे हैं
        const originalSlot = await Timetable.findById(original_slot_id).lean();

        // AUDIT LOG: Temporary Swap Tracking (Using Audit Log for simplicity)
        await createAuditLog(
            { id: user._id, role: user.role, portal_id: user.portal_id }, 
            'TIMETABLE_SWAP_TEMP', 
            'TimetableOverride', 
            {
                course, 
                section, 
                date,
                original_slot: originalSlot,
                new_details: { new_subject, new_teacher, new_room },
            }
        );

        res.status(200).json({ message: `Temporary timetable swap for ${date} recorded successfully.` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during temporary swap creation.' });
    }
};

// **टाइमटेबल देखना (Aaj ka aur Next 7 Days)**
export const getTimetable = async (req, res) => {
    const { course, section } = req.params;
    
    // 1. Fetch Permanent Timetable for the given course/section
    const permanentTimetable = await Timetable.find({ course, section })
        .populate('subject', 'name code')
        .populate('teacher', 'name portal_id');

    // 2. Fetch all Temporary Overrides (from Audit Log or a dedicated Overrides collection) 
    //    for the next 7 days that affect this course/section.
    // *Implementation Detail: getTimetable function should merge permanent entries 
    //  and apply temporary overrides based on the date.*
    
    return res.status(200).json({
        message: 'Timetable data fetched (excluding temporary swaps for now).',
        permanentTimetable,
        // temporarySwaps: logic will be implemented here
    });
};
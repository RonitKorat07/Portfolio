import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema({
    skill_name: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Frontend', 'Backend', 'Database', 'Other'] // Optional: restrict categories
    },
    level: {
        type: Number,
        default: 80,
        min: 0,
        max: 100
    },
    icon: {
        type: String, // Path to icon or base64
        required: true
    }
}, {
    timestamps: true
});

const Skill = mongoose.model('Skill', skillSchema);
export default Skill;

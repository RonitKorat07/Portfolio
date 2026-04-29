import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    image_url: {
        type: String,
        required: true
    },
    github_url: {
        type: String,
        default: ''
    },
    live_url: {
        type: String,
        default: ''
    },
    tech_stack: {
        type: [String], // Storing as an array for easier querying
        default: []
    }
}, {
    timestamps: true
});

const Project = mongoose.model('Project', projectSchema);
export default Project;

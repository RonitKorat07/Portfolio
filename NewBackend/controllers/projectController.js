import Project from '../models/Project.js';
import { saveBase64Image } from '../utils/imageHandler.js';

export const getProjects = async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });
        res.json({
            success: true,
            data: projects
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) {
            return res.status(404).json({ success: false, message: "Project not found" });
        }
        res.json({
            success: true,
            data: project
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const createProject = async (req, res) => {
    try {
        const { title, description, image_url, live_url, github_url, tech_stack } = req.body;

        let imagePath = null;
        if (image_url && image_url.startsWith('data:image')) {
            imagePath = saveBase64Image(image_url, 'uploads/projects', 'project');
        } else {
            imagePath = image_url;
        }

        const newProject = new Project({
            title,
            description,
            image_url: imagePath,
            github_url,
            live_url,
            tech_stack: Array.isArray(tech_stack) ? tech_stack : (tech_stack ? tech_stack.split(',').map(s => s.trim()) : [])
        });

        await newProject.save();

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: newProject
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const updateProject = async (req, res) => {
    try {
        const { title, description, image_url, live_url, github_url, tech_stack, id, _id } = req.body;
        const targetId = id || _id;

        let imagePath = image_url;
        if (image_url && image_url.startsWith('data:image')) {
            imagePath = saveBase64Image(image_url, 'uploads/projects', 'project');
        }

        const updatedProject = await Project.findByIdAndUpdate(
            targetId,
            {
                title,
                description,
                image_url: imagePath,
                github_url,
                live_url,
                tech_stack: Array.isArray(tech_stack) ? tech_stack : (tech_stack ? tech_stack.split(',').map(s => s.trim()) : [])
            },
            { new: true }
        );

        if (!updatedProject) {
            return res.status(404).json({ success: false, message: "Project not found" });
        }

        res.json({
            success: true,
            message: "Project updated successfully",
            data: updatedProject
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deleteProject = async (req, res) => {
    try {
        const { id, _id } = req.body;
        const targetId = id || _id;
        const deletedProject = await Project.findByIdAndDelete(targetId);

        if (!deletedProject) {
            return res.status(404).json({ success: false, message: "Project not found" });
        }

        res.json({
            success: true,
            message: "Project deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

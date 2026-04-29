import Skill from '../models/Skill.js';
import { saveBase64Image } from '../utils/imageHandler.js';

export const getSkills = async (req, res) => {
    try {
        const skills = await Skill.find().sort({ category: 1 });
        res.json({
            success: true,
            data: skills
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const createSkill = async (req, res) => {
    try {
        const { skill_name, icon, category, level } = req.body;

        let iconPath = null;
        if (icon && icon.startsWith('data:image')) {
            iconPath = saveBase64Image(icon, 'uploads/skills', 'skill');
        } else {
            iconPath = icon;
        }

        const newSkill = new Skill({
            skill_name,
            category,
            level: level || 80,
            icon: iconPath
        });

        await newSkill.save();

        res.status(201).json({
            success: true,
            message: "Skill created successfully",
            data: newSkill
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const updateSkill = async (req, res) => {
    try {
        const { skill_name, icon, category, level, id, _id } = req.body;
        const targetId = id || _id;

        let iconPath = icon;
        if (icon && icon.startsWith('data:image')) {
            iconPath = saveBase64Image(icon, 'uploads/skills', 'skill');
        }

        const updatedSkill = await Skill.findByIdAndUpdate(
            targetId,
            {
                skill_name,
                category,
                level: level || 80,
                icon: iconPath
            },
            { new: true }
        );

        if (!updatedSkill) {
            return res.status(404).json({ success: false, message: "Skill not found" });
        }

        res.json({
            success: true,
            message: "Skill updated successfully",
            data: updatedSkill
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deleteSkill = async (req, res) => {
    try {
        const { id, _id } = req.body;
        const targetId = id || _id;
        const deletedSkill = await Skill.findByIdAndDelete(targetId);

        if (!deletedSkill) {
            return res.status(404).json({ success: false, message: "Skill not found" });
        }

        res.json({
            success: true,
            message: "Skill deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

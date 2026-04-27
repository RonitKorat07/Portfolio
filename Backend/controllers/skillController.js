import { poolPromise, sql } from '../config/db.js';
import { saveBase64Image } from '../utils/imageHandler.js';

export const getSkills = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('qtype', sql.VarChar, 'SELECT')
            .execute('SP_Skills_Operation');

        res.json({
            success: true,
            data: result.recordset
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
        }

        const pool = await poolPromise;
        await pool.request()
            .input('qtype', sql.VarChar, 'INSERT')
            .input('skill_name', sql.NVarChar, skill_name)
            .input('category', sql.NVarChar, category)
            .input('level', sql.Int, level || 80)
            .input('icon', sql.NVarChar, iconPath)
            .execute('SP_Skills_Operation');

        res.status(201).json({
            success: true,
            message: "Skill created successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const updateSkill = async (req, res) => {
    try {
        const { skill_name, icon, category, level, id } = req.body;

        let iconPath = icon;
        if (icon && icon.startsWith('data:image')) {
            iconPath = saveBase64Image(icon, 'uploads/skills', 'skill');
        }

        const pool = await poolPromise;
        await pool.request()
            .input('qtype', sql.VarChar, 'UPDATE')
            .input('id', sql.Int, id)
            .input('skill_name', sql.NVarChar, skill_name)
            .input('category', sql.NVarChar, category)
            .input('level', sql.Int, level || 80)
            .input('icon', sql.NVarChar, iconPath)
            .execute('SP_Skills_Operation');

        res.json({
            success: true,
            message: "Skill updated successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deleteSkill = async (req, res) => {
    try {
        const { id } = req.body;
        const pool = await poolPromise;
        await pool.request()
            .input('qtype', sql.VarChar, 'DELETE')
            .input('id', sql.Int, id)
            .execute('SP_Skills_Operation');

        res.json({
            success: true,
            message: "Skill deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

import { poolPromise, sql } from '../config/db.js';
import { saveBase64Image } from '../utils/imageHandler.js';

export const getProjects = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('qtype', sql.VarChar, 'SELECT')
            .execute('SP_Projects_Operation');

        res.json({
            success: true,
            data: result.recordset
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getProjectById = async (req, res) => {
    try {
        const { id } = req.params;
        const pool = await poolPromise;
        const result = await pool.request()
            .input('qtype', sql.VarChar, 'SELECT')
            .input('id', sql.Int, id)
            .execute('SP_Projects_Operation');

        if (result.recordset.length === 0) {
            return res.status(404).json({ success: false, message: "Project not found" });
        }

        res.json({
            success: true,
            data: result.recordset[0]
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
        }

        const pool = await poolPromise;
        await pool.request()
            .input('qtype', sql.VarChar, 'INSERT')
            .input('title', sql.NVarChar, title)
            .input('description', sql.NVarChar, description)
            .input('image_url', sql.NVarChar, imagePath)
            .input('github_url', sql.NVarChar, github_url)
            .input('live_url', sql.NVarChar, live_url)
            .input('tech_stack', sql.NVarChar, tech_stack || '')
            .execute('SP_Projects_Operation');

        res.status(201).json({
            success: true,
            message: "Project created successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const updateProject = async (req, res) => {
    try {
        const { title, description, image_url, live_url, github_url, tech_stack, id } = req.body;

        let imagePath = image_url;
        if (image_url && image_url.startsWith('data:image')) {
            imagePath = saveBase64Image(image_url, 'uploads/projects', 'project');
        }

        const pool = await poolPromise;
        await pool.request()
            .input('qtype', sql.VarChar, 'UPDATE')
            .input('id', sql.Int, id)
            .input('title', sql.NVarChar, title)
            .input('description', sql.NVarChar, description)
            .input('image_url', sql.NVarChar, imagePath)
            .input('github_url', sql.NVarChar, github_url)
            .input('live_url', sql.NVarChar, live_url)
            .input('tech_stack', sql.NVarChar, tech_stack || '')
            .execute('SP_Projects_Operation');

        res.json({
            success: true,
            message: "Project updated successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deleteProject = async (req, res) => {
    try {
        const { id } = req.body;
        const pool = await poolPromise;
        await pool.request()
            .input('qtype', sql.VarChar, 'DELETE')
            .input('id', sql.Int, id)
            .execute('SP_Projects_Operation');

        res.json({
            success: true,
            message: "Project deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

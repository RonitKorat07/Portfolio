import { poolPromise, sql } from '../config/db.js';

export const getMessages = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('qtype', sql.VarChar, 'SELECT')
            .execute('SP_Contacts_Operation');

        res.json({
            success: true,
            data: result.recordset
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const sendContactMessage = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        const pool = await poolPromise;
        await pool.request()
            .input('qtype', sql.VarChar, 'INSERT')
            .input('name', sql.NVarChar, name)
            .input('email', sql.NVarChar, email)
            .input('message', sql.NVarChar, message)
            .execute('SP_Contacts_Operation');

        res.status(201).json({
            success: true,
            message: "Message sent successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

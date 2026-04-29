import express from 'express';
import adminMiddleware from '../middleware/adminMiddleware.js';

const router = express.Router();

// This endpoint is only accessible if the admin key is correct
router.post('/verify', adminMiddleware, (req, res) => {
    res.json({
        success: true,
        message: "Admin access verified"
    });
});

export default router;

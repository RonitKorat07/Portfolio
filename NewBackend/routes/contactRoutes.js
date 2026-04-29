import express from 'express';
import * as contactController from '../controllers/contactController.js';
import adminMiddleware from '../middleware/adminMiddleware.js';

const router = express.Router();

router.post('/insert', contactController.sendContactMessage);
router.post('/select', adminMiddleware, contactController.getMessages);

export default router;

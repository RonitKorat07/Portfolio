import express from 'express';
import * as skillController from '../controllers/skillController.js';
import adminMiddleware from '../middleware/adminMiddleware.js';

const router = express.Router();

router.post('/select', skillController.getSkills);
router.post('/insert', adminMiddleware, skillController.createSkill);
router.post('/update', adminMiddleware, skillController.updateSkill);
router.post('/delete', adminMiddleware, skillController.deleteSkill);

export default router;

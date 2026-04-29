import express from 'express';
import * as projectController from '../controllers/projectController.js';
import adminMiddleware from '../middleware/adminMiddleware.js';

const router = express.Router();

router.post('/select', projectController.getProjects);
router.post('/select/:id', projectController.getProjectById);
router.post('/insert', adminMiddleware, projectController.createProject);
router.post('/update', adminMiddleware, projectController.updateProject);
router.post('/delete', adminMiddleware, projectController.deleteProject);

export default router;

import express from 'express';
import { getTeacherStats, getTeacherUploads } from '../controllers/teacherController.js';
import { auth, isTeacher } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /api/teacher/stats:
 *   get:
 *     tags: [Teacher]
 *     summary: Get teacher dashboard statistics
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Teacher statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalUploads:
 *                   type: integer
 *                 totalDownloads:
 *                   type: integer
 *       403:
 *         description: Access denied (Teacher only)
 */
router.get('/stats', auth, isTeacher, getTeacherStats);

/**
 * @swagger
 * /api/teacher/uploads:
 *   get:
 *     tags: [Teacher]
 *     summary: Get questions uploaded by the teacher
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of teacher's uploaded questions
 *       403:
 *         description: Access denied (Teacher only)
 */
router.get('/uploads', auth, isTeacher, getTeacherUploads);

export default router;

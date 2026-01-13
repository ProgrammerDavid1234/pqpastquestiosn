import express from 'express';
import { getQuestions, createQuestion, getQuestionById, deleteQuestion, downloadQuestion } from '../controllers/questionsController.js';
import { auth, isTeacher } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /api/questions:
 *   get:
 *     tags: [Questions]
 *     summary: Get all questions
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search term
 *       - in: query
 *         name: year
 *         schema:
 *           type: string
 *         description: Filter by year
 *       - in: query
 *         name: semester
 *         schema:
 *           type: string
 *         description: Filter by semester
 *       - in: query
 *         name: course
 *         schema:
 *           type: string
 *         description: Filter by course
 *     responses:
 *       200:
 *         description: List of questions
 */
router.get('/', getQuestions);

/**
 * @swagger
 * /api/questions:
 *   post:
 *     tags: [Questions]
 *     summary: Upload a new question (Teacher only)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *               course:
 *                 type: string
 *               year:
 *                 type: string
 *               semester:
 *                 type: string
 *     responses:
 *       201:
 *         description: Question uploaded successfully
 *       400:
 *         description: Invalid input or missing file
 *       403:
 *         description: Not authorized (Teacher only)
 */
router.post('/', auth, isTeacher, createQuestion);

/**
 * @swagger
 * /api/questions/{id}:
 *   get:
 *     tags: [Questions]
 *     summary: Get question by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Question ID
 *     responses:
 *       200:
 *         description: Question details
 *       404:
 *         description: Question not found
 */
router.get('/:id', getQuestionById);

/**
 * @swagger
 * /api/questions/{id}:
 *   delete:
 *     tags: [Questions]
 *     summary: Delete a question (Teacher only)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Question ID
 *     responses:
 *       200:
 *         description: Question deleted successfully
 *       403:
 *         description: Not authorized
 *       404:
 *         description: Question not found
 */
router.delete('/:id', auth, isTeacher, deleteQuestion);

/**
 * @swagger
 * /api/questions/{id}/download:
 *   get:
 *     tags: [Questions]
 *     summary: Download question file
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Question ID
 *     responses:
 *       200:
 *         description: Download URL
 *       404:
 *         description: Question not found
 */
router.get('/:id/download', auth, downloadQuestion);

export default router;

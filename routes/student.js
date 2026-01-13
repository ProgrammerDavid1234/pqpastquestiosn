import express from 'express';
import { getBookmarks, addBookmark, removeBookmark, getRecentQuestions } from '../controllers/studentController.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /api/student/bookmarks:
 *   get:
 *     tags: [Student]
 *     summary: Get student's bookmarked questions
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
 *         description: List of bookmarks
 */
router.get('/bookmarks', auth, getBookmarks);

/**
 * @swagger
 * /api/student/bookmarks/{questionId}:
 *   post:
 *     tags: [Student]
 *     summary: Add a question to bookmarks
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       201:
 *         description: Bookmark added successfully
 *       400:
 *         description: Already bookmarked
 *       404:
 *         description: Question not found
 */
router.post('/bookmarks/:questionId', auth, addBookmark);

/**
 * @swagger
 * /api/student/bookmarks/{questionId}:
 *   delete:
 *     tags: [Student]
 *     summary: Remove a question from bookmarks
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Bookmark removed successfully
 *       404:
 *         description: Question not found
 */
router.delete('/bookmarks/:questionId', auth, removeBookmark);

/**
 * @swagger
 * /api/student/recent:
 *   get:
 *     tags: [Student]
 *     summary: Get recently viewed questions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of recently viewed questions
 */
router.get('/recent', auth, getRecentQuestions);

export default router;

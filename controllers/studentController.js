import Question from '../models/Question.js';

export const getBookmarks = async (req, res) => {
    try {
        const { page = 1, limit = 10 } = req.query;
        const questions = await Question.find({ bookmarks: req.user._id })
            .sort({ createdAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .populate('uploadedBy', 'name');

        const count = await Question.countDocuments({ bookmarks: req.user._id });

        res.send({
            questions,
            totalPages: Math.ceil(count / limit),
            currentPage: page
        });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
};

export const addBookmark = async (req, res) => {
    try {
        const question = await Question.findById(req.params.questionId);
        if (!question) {
            return res.status(404).send({ error: 'Question not found' });
        }

        // Check if already bookmarked
        if (question.bookmarks.includes(req.user._id)) {
            return res.status(400).send({ error: 'Question already bookmarked' });
        }

        question.bookmarks.push(req.user._id);
        await question.save();

        res.status(201).send({ message: 'Bookmark added successfully' });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
};

export const removeBookmark = async (req, res) => {
    try {
        const question = await Question.findById(req.params.questionId);
        if (!question) {
            return res.status(404).send({ error: 'Question not found' });
        }

        question.bookmarks = question.bookmarks.filter(
            userId => userId.toString() !== req.user._id.toString()
        );

        await question.save();

        res.send({ message: 'Bookmark removed successfully' });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
};

export const getRecentQuestions = async (req, res) => {
    try {
        const { limit = 5 } = req.query;
        const questions = await Question.find()
            .sort({ updatedAt: -1 })
            .limit(parseInt(limit))
            .populate('uploadedBy', 'name');

        const transformer = (doc) => {
            const q = doc.toObject();
            q.filePath = q.fileUrl;
            return q;
        };
        const transformedQuestions = questions.map(transformer);

        res.send(transformedQuestions);
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
};

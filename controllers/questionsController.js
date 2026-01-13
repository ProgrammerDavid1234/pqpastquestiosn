import Question from '../models/Question.js';
import multer from 'multer';
import { storage } from '../config/cloudinary.js';

const upload = multer({ storage }).single('file');

export const getQuestions = async (req, res) => {
    try {
        const { search, year, semester, course } = req.query;
        const query = {};

        if (search) {
            query.$text = { $search: search };
        }
        if (year) query.year = year;
        if (semester) query.semester = semester;
        if (course) query.course = course;

        const questions = await Question.find(query)
            .sort({ year: -1, semester: -1 })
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

export const createQuestion = (req, res) => {
    upload(req, res, async (err) => {
        if (err) {
            return res.status(400).send({ error: err });
        }

        if (!req.file) {
            return res.status(400).send({ error: 'Please upload a file' });
        }

        try {
            const question = new Question({
                ...req.body,
                fileUrl: req.file.path,
                fileType: req.file.format || 'unknown',
                uploadedBy: req.user._id
            });

            await question.save();
            res.status(201).send(question);
        } catch (error) {
            res.status(400).send({ error: error.message });
        }
    });
};

export const getQuestionById = async (req, res) => {
    try {
        const question = await Question.findById(req.params.id)
            .populate('uploadedBy', 'name')
            .populate('bookmarks', 'name');

        if (!question) {
            return res.status(404).send({ error: 'Question not found' });
        }

        // Increment view count
        question.views += 1;
        await question.save();

        res.send(question);
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
};

export const deleteQuestion = async (req, res) => {
    try {
        const question = await Question.findOneAndDelete({
            _id: req.params.id,
            uploadedBy: req.user._id
        });

        if (!question) {
            return res.status(404).send({ error: 'Question not found' });
        }

        res.send(question);
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
};

export const downloadQuestion = async (req, res) => {
    try {
        const question = await Question.findById(req.params.id);
        if (!question) {
            return res.status(404).send({ error: 'Question not found' });
        }

        // Increment download count
        question.downloadCount += 1;
        await question.save();

        // Generate a signed URL for private/raw files
        const publicId = question.filePublicId; // store this when uploading
        const downloadUrl = cloudinary.utils.private_download_url(
            publicId,
            { resource_type: 'raw', type: 'authenticated', attachment: true }
        );

        res.send({ downloadUrl });

    } catch (error) {
        res.status(500).send({ error: error.message });
    }
};
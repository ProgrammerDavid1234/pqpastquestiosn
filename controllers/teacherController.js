import Question from '../models/Question.js';

export const getTeacherStats = async (req, res) => {
    try {
        const totalUploads = await Question.countDocuments({ uploadedBy: req.user._id });
        const totalDownloads = await Question.aggregate([
            { $match: { uploadedBy: req.user._id } },
            { $group: { _id: null, total: { $sum: "$downloadCount" } } }
        ]);

        res.send({
            totalUploads,
            totalDownloads: totalDownloads[0]?.total || 0,
            // Add more stats as needed
        });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
};

export const getTeacherUploads = async (req, res) => {
    try {
        const { page = 1, limit = 10 } = req.query;
        const questions = await Question.find({ uploadedBy: req.user._id })
            .sort({ createdAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .populate('bookmarks', 'name');

        const count = await Question.countDocuments({ uploadedBy: req.user._id });

        res.send({
            questions,
            totalPages: Math.ceil(count / limit),
            currentPage: page
        });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
};

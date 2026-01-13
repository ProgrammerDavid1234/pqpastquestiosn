import mongoose from 'mongoose';
import Question from './models/Question.js';
import dotenv from 'dotenv';

dotenv.config();

const checkQuestions = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        const questions = await Question.find().sort({ updatedAt: -1 }).limit(5);

        console.log('Recent 5 Questions:');
        questions.forEach(q => {
            console.log('------------------------------------------------');
            console.log(`ID: ${q._id}`);
            console.log(`Title: ${q.title}`);
            console.log(`Course: ${q.course}`);
            console.log(`FileUrl: ${q.fileUrl}`);
            console.log(`UploadedBy: ${q.uploadedBy}`);
        });

        await mongoose.disconnect();
    } catch (error) {
        console.error('Error:', error);
    }
};

checkQuestions();

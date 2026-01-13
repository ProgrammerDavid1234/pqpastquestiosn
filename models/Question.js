import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  title: { type: String },
  course: {
    type: String,
    required: true
  },
  year: { type: Number, required: true },
  semester: { type: String, required: true },
  fileUrl: { type: String, required: true },
  fileType: { type: String, required: true },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  downloadCount: { type: Number, default: 0 },
  views: { type: Number, default: 0 },
  bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  tags: [String]
}, { timestamps: true });

// Text index for search
questionSchema.index({ title: 'text', tags: 'text' });

const Question = mongoose.model('Question', questionSchema);
export default Question;

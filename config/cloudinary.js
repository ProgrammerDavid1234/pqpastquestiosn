import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import dotenv from 'dotenv';

dotenv.config();

// Cloudinary config
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true // ensures HTTPS links
});

// Multer storage for uploading PDFs, DOCX, etc.
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'past_questions',
        resource_type: 'raw', // for PDFs, DOCX
        type: 'upload' // public upload to allow direct access
    }
});

export { cloudinary, storage };

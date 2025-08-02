import { v2 as cloudinary } from "cloudinary";
import multer from "multer";
import dotenv from "dotenv";

dotenv.config(); // Load environment variables from .env file

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});


const storage = multer.memoryStorage();
export const upload = multer({ storage });

/**
 * Uploads a single image file to Cloudinary.
 *
 * @param {object} file - The file object from Multer (e.g., req.file).
 * @param {string} [folder="general"] - The specific folder in Cloudinary to upload the image to.
 * @returns {Promise<string>} The secure URL of the uploaded image.
 * @throws {Error} If the image upload fails.
 */
export async function imageUploadUtil(file, folder = "general") {
    try {
        
        const base64Image = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;

       
        const result = await cloudinary.uploader.upload(base64Image, {
            resource_type: "image",
            folder,
        });

    
        return result.secure_url;
    } catch (error) {
      
        console.error("Cloudinary single image upload error:", error);
        throw new Error("Single image upload failed: " + error.message);
    }
}
